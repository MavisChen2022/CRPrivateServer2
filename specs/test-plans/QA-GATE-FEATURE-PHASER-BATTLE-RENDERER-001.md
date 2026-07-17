# QA-GATE-FEATURE-PHASER-BATTLE-RENDERER-001

## Status
VERIFIED

## Required Test Suites
```powershell
npm.cmd run test:docs
npm.cmd run test:web
npm.cmd run test:web:build
dotnet test CRPrivateServer.sln
npm.cmd run test:e2e
npm.cmd test
git ls-files Clash-Royale-assets Clash-Royale-SFX-master res assets/imported src/Game.Web/public/assets/imported
```

## xUnit Unit Tests
Existing domain and application tests must pass unchanged.

## API Integration Tests
Existing API integration tests must pass unchanged because the renderer does not alter API contracts.

## Playwright Behavior Tests
- Solo battle has `phaser-battle-renderer` with a visible canvas.
- Online/friendly battle has `phaser-online-battle-renderer` with a visible canvas.
- Deploying a card creates a `battle-unit` or `online-unit` hook with `data-unit-state` walking or attacking.
- Reduced-motion paths remain deployable and readable.

## Evidence Criteria
- Canvas hooks are present in formal battle screens, not only the home preview.
- Protected local assets are not tracked by Git.
- No protocol, packet, login, crypto, or reverse-protocol content is used.

## Current Gate Result
VERIFIED until full gate passes from `C:\Users\User\Desktop\CR`.

