# SDD-FEATURE-VISUAL-ROYALE-001: Royale-Like Presentation

## Status
IMPLEMENTED

## Requirement
FEATURE-VISUAL-ROYALE-001

## 1. Purpose
Improve the browser client from a dashboard-like prototype into a readable royale battle presentation while keeping the server authoritative.

## 2. User Flow
A guest enters the home lobby, sees a non-empty arena preview and starter deck, starts a battle, deploys a card, and sees elixir, towers, bridges, river, and unit state feedback.

## 3. Business Rules
Battle rules remain on the ASP.NET/C# server. The client may animate snapshots but must not decide damage, win/loss, elixir validity, or deployment legality.

## 4. System Components
- React renders lobby, HUD, hand, and battle layout.
- CSS renders fallback royale arena geometry, card frames, elixir bar, and unit state animations.
- Imported local assets are resolved from `/assets/imported/...` only.
- Asset import scripts read only local art/audio/person visual paths.

## 5. API Contract
No API contract change in this slice. Existing solo and online battle snapshots drive the presentation.

## 6. SQLite Data Design
No schema change.

## 7. Redis Cache Key Design
No Redis change.

## 8. SignalR Contract
No SignalR change.

## 9. State Flow
React receives battle snapshots from existing HTTP endpoints. Unit `position` plus side/direction maps to a presentation-only walking or attacking state.

## 10. Error Handling
Missing images hide broken image elements and use CSS fallback. Missing audio catches playback errors and falls back to silence.

## 11. Security and Anti-Cheat
No gameplay authority moves to the browser. Protected imported assets remain ignored by Git.

## 12. Transactions, Concurrency, and Idempotency
No transaction change.

## 13. Monitoring and Logs
Browser console errors remain surfaced by Playwright tests.

## 14. Unit Test Cases
Static web validation checks required render hooks, asset fallback hooks, and reduced-motion guardrails.

## 15. Integration Test Cases
Existing API integration tests continue to verify battle authority and persistence.

## 16. Behavior Test Cases
Playwright checks lobby deck, arena geometry, elixir bar, hand, tower markers, unit visibility, and unit visual state.

## 17. Rollback and Migration
Rollback by reverting React/CSS/script changes. No data migration required.

## Review Evidence
GamePM, Dev, Asset, and QA review recorded in `specs/review-reports/AGENT-REVIEW-FEATURE-VISUAL-ROYALE-001.md`.
