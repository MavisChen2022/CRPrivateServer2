# UNIT-FEATURE-BATTLE-ASSET-AUDIO-001: Static And Build Test Plan

## Status
IMPLEMENTED

## Test Cases
- `assetResolver.ts` includes `sfx/attack.ogg`, `sfx/hit.ogg`, and `rendererSfx`.
- `battleRenderer.ts` includes `playRendererSfx` and catches playback failures.
- `import-local-assets.ps1` imports attack/hit SFX into ignored runtime folders when present.
- Vite build confirms browser code compiles.

## Execution
```powershell
npm.cmd run test:web
npm.cmd run test:web:build
```

## Evidence
Both commands passed after adding optional renderer SFX.
