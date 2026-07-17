# SDD-FEATURE-PHASER-BATTLE-RENDERER-001: Renderer Design

## Status
IMPLEMENTED

## Requirement
FEATURE-PHASER-BATTLE-RENDERER-001

## 1. Purpose
Move formal battle presentation toward a game renderer by mounting Phaser in solo and online arenas while keeping React responsible for HUD and commands.

## 2. User Flow
The player enters a battle, sees the normal HUD and hand, deploys a card, and Phaser updates unit sprites, attack flashes, projectile feedback, and tower hit numbers from server snapshots.

## 3. Business Rules
All gameplay authority stays on the server. Phaser receives snapshots and only presents them.

## 4. System Components
- `battleRenderer.ts` creates, updates, and destroys a Phaser game.
- `BattleRendererCanvas` mounts the renderer in React.
- `soloRenderSnapshot` and `onlineRenderSnapshot` adapt existing snapshots.
- CSS keeps fallback arena geometry and positions the Phaser canvas.

## 5. API Contract
No API changes. Existing battle and online battle snapshots are adapted in the client.

## 6. SQLite Data Design
No schema change.

## 7. Redis Cache Key Design
No Redis change.

## 8. SignalR Contract
No SignalR change.

## 9. State Flow
HTTP polling and command responses update React state. React passes normalized render snapshots to Phaser. Phaser creates, moves, attacks, and removes sprites according to snapshot deltas.

## 10. Error Handling
Missing textures use generated token fallbacks. Missing audio is silent. Renderer mount failure does not remove React HUD or controls.

## 11. Security and Anti-Cheat
No front-end authority. Protocol, packet, login, crypto, and reverse-protocol content is out of scope.

## 12. Transactions, Concurrency, and Idempotency
No transaction change.

## 13. Monitoring and Logs
Playwright captures page and console errors. Renderer hooks expose canvas and unit state for behavior tests.

## 14. Unit Test Cases
Static web validation requires `battleRenderer.ts`, renderer hooks, snapshot adapters, and reduced-motion handling.

## 15. Integration Test Cases
Existing API tests continue to validate battle state authority and persistence.

## 16. Behavior Test Cases
Playwright verifies Phaser canvas in solo/online/friendly battle paths and unit state hooks after deploy.

## 17. Rollback and Migration
Remove `BattleRendererCanvas` mounts and `battleRenderer.ts`; CSS fallback arena remains usable. No data migration.

## Review Evidence
Recorded in `specs/review-reports/AGENT-REVIEW-FEATURE-PHASER-BATTLE-RENDERER-001.md`.
