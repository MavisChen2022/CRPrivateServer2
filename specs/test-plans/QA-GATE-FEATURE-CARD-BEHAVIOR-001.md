# QA-GATE-FEATURE-CARD-BEHAVIOR-001

## Status
IMPLEMENTED

## Required Gates
- Domain and API tests must pass.
- Web TypeScript production build must pass.
- Full repository test command must pass before GitHub upload.
- Protected asset folders and imported runtime assets must remain untracked.

## Manual Gameplay Verification Target
After the dev servers start, verify these flows in the browser:
- Start Training Battle.
- Deploy Knight and confirm it advances as a melee unit.
- Deploy Archer and confirm it attacks from farther away.
- Deploy Guard and confirm it appears as a small formation.
- Deploy Bolt and confirm tower HP drops immediately without adding a moving unit.
- Start Online Battle and confirm deploy controls still work.
- Start Friendly Battle and confirm the shared renderer still mounts.

## Evidence So Far
- `dotnet test CRPrivateServer.sln`: passed.
- `npm.cmd run test:web:build`: passed.

## Final Gate
- `npm.cmd test`: passed.
- Protected asset tracking check: passed with empty output.