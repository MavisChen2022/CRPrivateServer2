import Phaser from "phaser";
import { rendererSfx, resolveImportedAsset, unitAssetKey } from "./assetResolver";

export type RenderUnit = {
  unitId: string;
  cardId: string;
  name: string;
  lane: "left" | "center" | "right";
  position: number;
  side?: "Blue" | "Red";
  archetype?: string;
  attackRange?: number;
  unitCount?: number;
};

export type BattleRenderSnapshot = {
  id: string;
  opponentTowerHp: number;
  playerTowerHp: number;
  units: RenderUnit[];
};

export type BattleRendererOptions = {
  reducedMotion: boolean;
  mode: "solo" | "online";
};

type UnitView = {
  container: Phaser.GameObjects.Container;
  body: Phaser.GameObjects.GameObject;
  label: Phaser.GameObjects.Text;
  formation?: Phaser.GameObjects.GameObject[];
  lastPosition: number;
};

const width = 360;
const height = 520;
const laneX = { left: 96, center: 180, right: 264 } satisfies Record<RenderUnit["lane"], number>;
const archetypeTint = {
  melee: 0xffef8a,
  ranged: 0x8ce8ff,
  formation: 0xd9f7c5,
  spell: 0xb65cff
} satisfies Record<string, number>;

const textureKeyByCard = {
  "training-knight": "trainingKnightUnit",
  "training-archer": "trainingArcherUnit",
  "training-guard": "trainingGuardUnit",
  "training-bolt": "trainingBoltUnit"
} satisfies Record<string, string>;

export function createBattleRenderer(parent: HTMLElement, initialSnapshot: BattleRenderSnapshot, options: BattleRendererOptions) {
  const scene = new BattleScene(initialSnapshot, options);
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent,
    width,
    height,
    transparent: true,
    scene
  });

  return {
    update(snapshot: BattleRenderSnapshot) {
      scene.updateSnapshot(snapshot);
    },
    destroy() {
      game.destroy(true);
    }
  };
}

class BattleScene extends Phaser.Scene {
  private snapshot: BattleRenderSnapshot;
  private readonly options: BattleRendererOptions;
  private readonly unitViews = new Map<string, UnitView>();
  private opponentHp = 0;
  private playerHp = 0;
  private lastAttackSfxAt = 0;
  private lastHitSfxAt = 0;

  constructor(snapshot: BattleRenderSnapshot, options: BattleRendererOptions) {
    super("BattleRenderer");
    this.snapshot = snapshot;
    this.options = options;
  }

  preload() {
    for (const unit of this.snapshot.units) {
      this.loadUnitTexture(unit.cardId);
    }
  }

  create() {
    this.drawFieldAccents();
    this.opponentHp = this.snapshot.opponentTowerHp;
    this.playerHp = this.snapshot.playerTowerHp;
    this.syncUnits(this.snapshot, true);
  }

  updateSnapshot(snapshot: BattleRenderSnapshot) {
    this.snapshot = snapshot;
    for (const unit of snapshot.units) {
      this.loadUnitTexture(unit.cardId);
    }

    this.load.once(Phaser.Loader.Events.COMPLETE, () => {
      this.syncUnits(snapshot, false);
      this.syncTowerHitFeedback(snapshot);
    });

    if (this.load.isLoading()) {
      return;
    }

    this.load.start();
  }

  private drawFieldAccents() {
    this.add.rectangle(width / 2, height * 0.5, width, 8, 0x9be9ff, 0.28);
    this.add.rectangle(width * 0.3, height * 0.5, 52, 38, 0xc58b48, 0.92).setStrokeStyle(2, 0x6b451f, 0.95);
    this.add.rectangle(width * 0.7, height * 0.5, 52, 38, 0xc58b48, 0.92).setStrokeStyle(2, 0x6b451f, 0.95);
    this.add.circle(width / 2, height * 0.78, 28, 0x4c96ff, 0.18);
    this.add.circle(width / 2, height * 0.22, 28, 0xff6d6d, 0.16);
  }

  private loadUnitTexture(cardId: string) {
    const textureKey = textureKeyByCard[cardId];
    if (!textureKey || this.textures.exists(textureKey)) {
      return;
    }

    if (unitAssetKey(cardId)) {
      this.load.image(textureKey, resolveImportedAsset(unitAssetKey(cardId)!));
    }
  }

  private syncUnits(snapshot: BattleRenderSnapshot, immediate: boolean) {
    const liveUnitIds = new Set(snapshot.units.map((unit) => unit.unitId));
    for (const [unitId, view] of this.unitViews.entries()) {
      if (!liveUnitIds.has(unitId)) {
        this.fadeOutUnit(view);
        this.unitViews.delete(unitId);
      }
    }

    for (const unit of snapshot.units) {
      const view = this.unitViews.get(unit.unitId) ?? this.createUnit(unit);
      const x = laneX[unit.lane];
      const y = this.unitY(unit);
      const isAttack = this.isAttacking(unit);
      const moved = Math.abs(unit.position - view.lastPosition) > 0.1;

      view.lastPosition = unit.position;
      view.label.setText(shortUnitName(unit.name));
      view.container.setDepth(isAttack ? 9 : 7);

      if (immediate || this.options.reducedMotion) {
        view.container.setPosition(x, y);
      } else {
        this.tweens.add({ targets: view.container, x, y, duration: 260, ease: "Linear" });
      }

      if (isAttack) {
        this.attackFlash(view.container, unit);
      } else if (moved && !this.options.reducedMotion) {
        this.walkBounce(view.container);
      }
    }
  }

  private createUnit(unit: RenderUnit) {
    const x = laneX[unit.lane];
    const y = this.unitY(unit);
    const container = this.add.container(x, y);
    const shadow = this.add.ellipse(0, 20, 48, 14, 0x000000, 0.3);
    const textureKey = textureKeyByCard[unit.cardId];
    const body = textureKey && this.textures.exists(textureKey)
      ? this.add.image(0, -8, textureKey).setDisplaySize(unit.archetype === "formation" ? 64 : 72, unit.archetype === "formation" ? 64 : 72)
      : this.add.circle(0, -8, 24, unit.side === "Red" ? 0xffd1d1 : 0xd9efff, 1).setStrokeStyle(4, unit.side === "Red" ? 0xb8434b : 0x2f7ec8);
    const label = this.add.text(0, 34, shortUnitName(unit.name), {
      color: "#10243b",
      backgroundColor: "rgba(255,255,255,0.86)",
      fontFamily: "Arial",
      fontSize: "10px",
      fontStyle: "bold",
      padding: { x: 5, y: 2 }
    }).setOrigin(0.5);

    const formation = this.createFormationMarkers(unit);
    container.add([shadow, ...formation, body, label]);
    const view = { container, body, label, formation, lastPosition: unit.position } satisfies UnitView;
    this.unitViews.set(unit.unitId, view);

    if (!this.options.reducedMotion) {
      container.setScale(0.72);
      this.tweens.add({ targets: container, scale: 1, duration: 180, ease: "Back.Out" });
    }

    return view;
  }


  private createFormationMarkers(unit: RenderUnit) {
    if ((unit.unitCount ?? 1) <= 1) {
      return [];
    }

    const color = unit.side === "Red" ? 0xffb7b7 : 0xbce7ff;
    const stroke = unit.side === "Red" ? 0xb8434b : 0x2f7ec8;
    return [
      this.add.circle(-18, 8, 11, color, 0.94).setStrokeStyle(2, stroke),
      this.add.circle(18, 8, 11, color, 0.94).setStrokeStyle(2, stroke),
      this.add.circle(0, -24, 9, color, 0.84).setStrokeStyle(2, stroke)
    ];
  }
  private syncTowerHitFeedback(snapshot: BattleRenderSnapshot) {
    if (snapshot.opponentTowerHp < this.opponentHp) {
      this.towerHit(width / 2, 72, this.opponentHp - snapshot.opponentTowerHp);
    }

    if (snapshot.playerTowerHp < this.playerHp) {
      this.towerHit(width / 2, height - 72, this.playerHp - snapshot.playerTowerHp);
    }

    this.opponentHp = snapshot.opponentTowerHp;
    this.playerHp = snapshot.playerTowerHp;
  }

  private attackFlash(container: Phaser.GameObjects.Container, unit: RenderUnit) {
    if (this.options.reducedMotion) {
      return;
    }

    const direction = unit.side === "Red" ? 1 : -1;
    this.playRendererSfx("attack");
    const flash = this.add.circle(container.x, container.y + direction * 34, 20, 0xffdf55, 0.78).setDepth(10);
    this.tweens.add({ targets: flash, alpha: 0, scale: 1.8, duration: 260, onComplete: () => flash.destroy() });
    const projectile = this.add.circle(container.x, container.y, unit.archetype === "ranged" ? 5 : 7, archetypeTint[unit.archetype ?? "melee"] ?? 0xffef8a, 0.95).setDepth(10);
    this.tweens.add({
      targets: projectile,
      y: direction < 0 ? 82 : height - 82,
      alpha: 0.25,
      duration: 320,
      onComplete: () => projectile.destroy()
    });
  }

  private walkBounce(container: Phaser.GameObjects.Container) {
    this.tweens.add({ targets: container, scaleY: 1.08, duration: 120, yoyo: true });
  }

  private towerHit(x: number, y: number, damage: number) {
    this.playRendererSfx("hit");
    const marker = this.add.text(x, y, `-${damage}`, {
      color: "#fff4a3",
      fontFamily: "Arial",
      fontSize: "20px",
      fontStyle: "bold",
      stroke: "#5a1f0e",
      strokeThickness: 4
    }).setOrigin(0.5).setDepth(20);

    if (this.options.reducedMotion) {
      marker.setAlpha(0.8);
      this.time.delayedCall(220, () => marker.destroy());
      return;
    }

    this.tweens.add({ targets: marker, y: y - 30, alpha: 0, duration: 620, onComplete: () => marker.destroy() });
  }


  private playRendererSfx(kind: "attack" | "hit") {
    const now = Date.now();
    const lastAt = kind === "attack" ? this.lastAttackSfxAt : this.lastHitSfxAt;
    if (now - lastAt < 450) {
      return;
    }

    if (kind === "attack") {
      this.lastAttackSfxAt = now;
    } else {
      this.lastHitSfxAt = now;
    }

    const audio = new Audio(rendererSfx(kind));
    audio.volume = kind === "attack" ? 0.18 : 0.24;
    void audio.play().catch(() => {
      // Optional local renderer SFX can be absent or blocked by the browser.
    });
  }
  private fadeOutUnit(view: UnitView) {
    if (this.options.reducedMotion) {
      view.container.destroy();
      return;
    }

    this.tweens.add({ targets: view.container, alpha: 0, scale: 0.7, duration: 220, onComplete: () => view.container.destroy() });
  }

  private unitY(unit: RenderUnit) {
    return Math.max(48, Math.min(height - 48, (unit.position / 1000) * height));
  }

  private isAttacking(unit: RenderUnit) {
    if (unit.side === "Red") {
      return unit.position >= 830;
    }

    return unit.position <= 170;
  }
}

function shortUnitName(name: string) {
  return name.replace("Training ", "");
}



