# UNIT-FEATURE-PHASER-BATTLE-RENDERER-001: Static And Build Test Plan

## Status
IMPLEMENTED

## Test Cases
- `scripts/validate-web.mjs` requires `src/Game.Web/src/game/battleRenderer.ts`.
- Validator checks renderer imports Phaser, creates renderer lifecycle methods, uses optional imported assets, attack flash, tower hit feedback, and reduced-motion.
- Vite build proves renderer dynamic import, Phaser chunk split, TypeScript transpilation, and CSS mount styles.

## Execution
Run from `C:\Users\User\Desktop\CR`:

```powershell
npm.cmd run test:web
npm.cmd run test:web:build
```

## Evidence
Both commands passed after adding the Phaser battle renderer.
