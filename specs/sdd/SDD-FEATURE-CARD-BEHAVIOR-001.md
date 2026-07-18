# SDD-FEATURE-CARD-BEHAVIOR-001: Starter Card Behavior Design

## Status
IMPLEMENTED

## Requirement
FEATURE-CARD-BEHAVIOR-001

## 1. Purpose
Make the playable starter cards behave differently enough for a server verification pass, instead of every card looking like the same moving token.

## 2. User Flow
A player enters a battle, chooses Knight, Archer, Guard, or Bolt, and observes different server-authoritative outcomes in movement, attack range, formation presentation, and direct spell damage.

## 3. Business Rules
The server owns all elixir spending, tower damage, active units, attack ranges, archetypes, and win/loss state.

## 4. System Components
- `BattleModels.cs` carries card and unit archetype metadata.
- `SoloBattleEngine.cs` applies melee, ranged, formation, and spell behavior.
- `OnlineBattleEngine.cs` mirrors the same card definitions for online/friendly battle snapshots.
- `main.tsx` passes archetype metadata into the renderer state.
- `battleRenderer.ts` tints units, changes projectile feedback, and adds formation markers.

## 5. API Contract
Battle snapshots now include optional `archetype`, `attackRange`, and `unitCount` fields on cards and units. Older clients can ignore these additive fields.

## 6. SQLite Data Design
No schema change. Serialized battle snapshots can tolerate the additive record fields.

## 7. Redis Cache Key Design
No Redis change.

## 8. SignalR Contract
No SignalR change.

## 9. State Flow
Deploy requests go to the API, the domain engine validates placement and elixir, and the resulting snapshot drives React and Phaser presentation.

## 10. Error Handling
Invalid cards, lanes, placement, insufficient elixir, and ended battle behavior remain unchanged.

## 11. Security and Anti-Cheat
No client-side damage authority is added. Local assets remain ignored and no protocol material is used.

## 12. Transactions, Concurrency, and Idempotency
No transaction change.

## 13. Monitoring and Logs
Existing API, web validation, build, and e2e gates remain the verification surface.

## 14. Unit Test Cases
Domain tests assert card archetypes, attack ranges, formation count, and Bolt direct damage behavior.

## 15. Integration Test Cases
Existing API integration tests cover snapshot persistence and battle route compatibility with additive fields.

## 16. Behavior Test Cases
Existing e2e verifies battle startup, deploy, renderer canvas, online battle, friendly battle, and fallback-safe flows.

## 17. Rollback and Migration
Revert card metadata fields and restore previous deploy/advance rules. No database migration required.

## Review Evidence
Recorded in `specs/review-reports/AGENT-REVIEW-FEATURE-CARD-BEHAVIOR-001.md`.
