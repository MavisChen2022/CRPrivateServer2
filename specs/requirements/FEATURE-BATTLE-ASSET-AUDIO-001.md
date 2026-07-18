# FEATURE-BATTLE-ASSET-AUDIO-001: Optional Battle Assets And Renderer SFX

## Status
IMPLEMENTED

## Owner
GamePM

## Reviewers
Dev, Asset, QA

## Acceptance Criteria
- Imported assets are resolved per asset instead of requiring the arena image to be valid.
- Renderer-specific attack and hit SFX are exposed through the asset manifest.
- Local import copies optional `attack.ogg` and `hit.ogg` from allowed art/audio folders when present.
- Phaser renderer plays attack and hit SFX opportunistically with browser-safe fallback.
- Missing SFX or images never block battle rendering, deploy, ticks, or tests.
- Protected local folders and imported runtime assets remain ignored and untracked.
- Protocol, packet, login, crypto, and reverse-protocol content remains out of scope.

## Scenarios
Scenario: Renderer has optional attack feedback.
Given a unit reaches attack range
Then the renderer shows attack feedback and attempts optional attack SFX without failing if the file is absent.

Scenario: Tower hit has optional hit feedback.
Given tower HP decreases from a server snapshot
Then the renderer shows hit feedback and attempts optional hit SFX without changing game authority.

Scenario: Assets remain local-only.
Given local assets are imported
Then runtime assets stay in ignored folders and Git tracks only code and documentation.

## Test Evidence
- `npm.cmd run test:web`: passed.
- `npm.cmd run test:web:build`: passed.
- `npm.cmd run test:e2e`: 40/40 passed.
- Full `npm.cmd test` passed from `C:\Users\User\Desktop\CR`; protected asset tracking check returned empty output.

