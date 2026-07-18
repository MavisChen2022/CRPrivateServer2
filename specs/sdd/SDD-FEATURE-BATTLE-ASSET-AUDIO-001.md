# SDD-FEATURE-BATTLE-ASSET-AUDIO-001: Optional Asset And Audio Design

## Status
IMPLEMENTED

## Requirement
FEATURE-BATTLE-ASSET-AUDIO-001

## 1. Purpose
Make battle presentation more resilient and responsive by treating each image/audio file as optional and by adding renderer attack/hit audio events.

## 2. User Flow
A player deploys a card, the renderer animates movement and attacks, and optional local SFX plays when the browser allows it. Missing files fall back silently.

## 3. Business Rules
Audio and image availability must never affect server-authoritative gameplay.

## 4. System Components
- `assetResolver.ts` exposes `attackSfx`, `hitSfx`, `rendererSfx`, and per-asset detection.
- `import-local-assets.ps1` imports optional attack/hit SFX from local allowed audio folders.
- `battleRenderer.ts` throttles attack/hit SFX and catches playback failures.
- `validate-web.mjs` guards the manifest and renderer SFX hooks.

## 5. API Contract
No API changes.

## 6. SQLite Data Design
No schema change.

## 7. Redis Cache Key Design
No Redis change.

## 8. SignalR Contract
No SignalR change.

## 9. State Flow
Server snapshots trigger presentation-only effects. Renderer SFX is attempted only during attack flash and tower hit feedback.

## 10. Error Handling
Missing audio, browser autoplay blocks, or missing images are caught and ignored. Fallback visuals stay visible.

## 11. Security and Anti-Cheat
No protected assets are committed. No protocol or network reverse-engineering files are used.

## 12. Transactions, Concurrency, and Idempotency
No transaction change.

## 13. Monitoring and Logs
Playwright captures browser errors. Optional audio playback catches expected failures to avoid noisy test breaks.

## 14. Unit Test Cases
Static web validation checks manifest keys, `rendererSfx`, and renderer playback fallback.

## 15. Integration Test Cases
Existing API tests continue unchanged.

## 16. Behavior Test Cases
Existing e2e confirms deployment, renderer canvas, reduced-motion, online/friendly reuse, and fallback-safe battle flows.

## 17. Rollback and Migration
Revert manifest SFX keys, import script additions, and renderer playback helper. No data migration.

## Review Evidence
Recorded in `specs/review-reports/AGENT-REVIEW-FEATURE-BATTLE-ASSET-AUDIO-001.md`.
