# Requirement Traceability Matrix

Desktop guidance files are authoritative for this project:

- `00_STUDIO_BOOTSTRAP.md`
- `00_PROJECT_BLUEPRINT.md`
- `00_AGENT_REVIEW_MATRIX.md`
- `README.md`

| Requirement ID | Requirement | BDD | SDD | Unit Test | Implementation | Integration Test | Behavior Test | Release | Status |
|---|---|---|---|---|---|---|---|---|---|
| FEATURE-SESSION-001 | Guest session | specs/features/guest-session.feature | specs/sdd/SDD-FEATURE-SESSION-001.md | specs/test-plans/UNIT-FEATURE-SESSION-001.md | src/Game.* | tests/Game.Api.IntegrationTests | tests/e2e | specs/review-reports/AGENT-REVIEW-FEATURE-SESSION-001.md | VERIFIED |
| FEATURE-FRIEND-001 | Friend code and friend requests | specs/features/friend-code.feature | specs/sdd/SDD-FEATURE-FRIEND-001.md | specs/test-plans/UNIT-FEATURE-FRIEND-001.md | src/Game.* | tests/Game.Api.IntegrationTests | tests/e2e | specs/review-reports/AGENT-REVIEW-FEATURE-FRIEND-001.md | VERIFIED |
| FEATURE-BATTLE-001 | Solo battle sandbox | specs/features/battle-sandbox.feature | specs/sdd/SDD-FEATURE-BATTLE-001.md | specs/test-plans/UNIT-FEATURE-BATTLE-001.md | src/Game.* | tests/Game.Api.IntegrationTests | tests/e2e | specs/review-reports/AGENT-REVIEW-FEATURE-BATTLE-001.md | VERIFIED |
| FEATURE-ONLINE-001 | Online battle | specs/features/online-battle.feature | specs/sdd/SDD-FEATURE-ONLINE-001.md | specs/test-plans/UNIT-FEATURE-ONLINE-001.md | src/Game.* | tests/Game.Api.IntegrationTests | tests/e2e | specs/review-reports/AGENT-REVIEW-FEATURE-ONLINE-001.md | VERIFIED |
| FEATURE-FRIENDLY-BATTLE-001 | Friendly battle | specs/features/friendly-battle.feature | specs/sdd/SDD-FEATURE-FRIENDLY-BATTLE-001.md | specs/test-plans/UNIT-FEATURE-FRIENDLY-BATTLE-001.md | src/Game.* | tests/Game.Api.IntegrationTests | tests/e2e | specs/review-reports/AGENT-REVIEW-FEATURE-FRIENDLY-BATTLE-001.md | VERIFIED |
| FEATURE-VISUAL-ROYALE-001 | Royale-like lobby and battle presentation | specs/requirements/FEATURE-VISUAL-ROYALE-001.md | specs/sdd/SDD-FEATURE-VISUAL-ROYALE-001.md | specs/test-plans/UNIT-FEATURE-VISUAL-ROYALE-001.md | src/Game.Web/src/main.tsx, src/Game.Web/src/styles/app.css, scripts/import-local-assets.ps1, scripts/start-dev.ps1 | existing API tests | tests/e2e/guest-session.spec.ts | specs/review-reports/AGENT-REVIEW-FEATURE-VISUAL-ROYALE-001.md | VERIFIED |
| FEATURE-PHASER-BATTLE-RENDERER-001 | Phaser battle renderer | specs/requirements/FEATURE-PHASER-BATTLE-RENDERER-001.md | specs/sdd/SDD-FEATURE-PHASER-BATTLE-RENDERER-001.md | specs/test-plans/UNIT-FEATURE-PHASER-BATTLE-RENDERER-001.md | src/Game.Web/src/game/battleRenderer.ts, src/Game.Web/src/main.tsx, src/Game.Web/src/styles/app.css | existing API tests | tests/e2e/guest-session.spec.ts | specs/review-reports/AGENT-REVIEW-FEATURE-PHASER-BATTLE-RENDERER-001.md | VERIFIED |
| FEATURE-BATTLE-ASSET-AUDIO-001 | Optional battle assets and renderer SFX | specs/requirements/FEATURE-BATTLE-ASSET-AUDIO-001.md | specs/sdd/SDD-FEATURE-BATTLE-ASSET-AUDIO-001.md | specs/test-plans/UNIT-FEATURE-BATTLE-ASSET-AUDIO-001.md | src/Game.Web/src/game/assetResolver.ts, src/Game.Web/src/game/battleRenderer.ts, scripts/import-local-assets.ps1 | existing API tests | tests/e2e/guest-session.spec.ts | specs/review-reports/AGENT-REVIEW-FEATURE-BATTLE-ASSET-AUDIO-001.md | VERIFIED |
| FEATURE-CARD-BEHAVIOR-001 | Distinct starter card gameplay | specs/requirements/FEATURE-CARD-BEHAVIOR-001.md | specs/sdd/SDD-FEATURE-CARD-BEHAVIOR-001.md | specs/test-plans/UNIT-FEATURE-CARD-BEHAVIOR-001.md | src/Game.Domain, src/Game.Web/src/main.tsx, src/Game.Web/src/game/battleRenderer.ts | tests/Game.Api.IntegrationTests | tests/e2e/guest-session.spec.ts | specs/review-reports/AGENT-REVIEW-FEATURE-CARD-BEHAVIOR-001.md | VERIFIED |

## Asset Boundary

`Clash-Royale-assets/`, `Clash-Royale-SFX-master/`, and `res/` are local reference folders only. They may be used for art, audio, and character reference/runtime import, but protocol, packet, login, crypto, and reverse-protocol data must not be used.






