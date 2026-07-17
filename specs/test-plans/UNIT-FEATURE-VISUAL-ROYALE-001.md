# UNIT-FEATURE-VISUAL-ROYALE-001: Static And Build Test Plan

## Status
IMPLEMENTED

## Test Cases
- Web validation confirms the core React files, asset resolver, battle preview, and CSS guardrails exist.
- Vite build confirms JSX, TypeScript transpilation, imports, and CSS are production-buildable.
- Git ignore rules keep `Clash-Royale-assets/`, `Clash-Royale-SFX-master/`, `res/`, and imported runtime assets out of Git.

## Execution
Run from `C:\Users\User\Desktop\CR`:

```powershell
npm.cmd run test:web
npm.cmd run test:web:build
git ls-files src/Game.Web/public/assets/imported assets/imported Clash-Royale-assets Clash-Royale-SFX-master res
```

## Evidence
- `npm.cmd run test:web`: passed after moving development to Desktop.
- `npm.cmd run test:web:build`: passed after moving development to Desktop.
- Protected asset tracking check pending final gate.
