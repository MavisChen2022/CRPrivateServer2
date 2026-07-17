# FEATURE-VISUAL-ROYALE-001: Royale-Like Lobby And Battle Presentation

## Status
IMPLEMENTED

## Owner
GamePM

## Reviewers
Dev, Asset, QA

## Acceptance Criteria
- The home screen shows a visible arena preview and a four-card starter deck.
- Solo and online battle arenas show river, bridges, towers, hand, elixir bar, and deployed units.
- Deployed units expose a visual state of walking or attacking.
- Local imported art and SFX are optional and ignored by Git.
- Protected art, audio, protocol, packet, login, crypto, or reverse-protocol data is not committed or used.
- Reduced-motion users can still deploy cards and read state changes.

## Scenarios
Scenario: Home lobby presents a royale battle surface.
Given a guest opens the app
Then the home screen shows player profile, arena preview, and four starter cards.

Scenario: Solo battle presents readable arena state.
Given a guest starts a battle
Then the arena shows river, bridges, towers, elixir, hand, and battle status.

Scenario: Unit feedback is visible after deployment.
Given a guest deploys a starter card
Then a unit appears with a walking or attacking visual state.

## Test Evidence
- `npm.cmd run test:web`: passed in C:\Users\User\Desktop\CR.
- `npm.cmd run test:web:build`: passed in C:\Users\User\Desktop\CR.
- Full `npm.cmd test` gate passed from `C:\Users\User\Desktop\CR`.

