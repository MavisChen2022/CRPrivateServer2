# FEATURE-CARD-BEHAVIOR-001: Distinct Starter Card Gameplay

## Status
IMPLEMENTED

## Owner
GamePM

## Reviewers
Dev, Asset, QA

## Acceptance Criteria
- Starter deck exposes card behavior metadata for melee, ranged, formation, and spell cards.
- Knight deploys as a melee unit with short attack range.
- Archer deploys as a ranged unit with longer attack range.
- Guard deploys as a formation unit with multi-unit presentation metadata.
- Bolt behaves as an immediate spell that damages the opposing tower without creating a moving unit.
- Solo, online, and friendly battle screens consume the same authoritative snapshot fields.
- Phaser renderer presents card archetypes differently while keeping the server authoritative.
- Existing imported art/audio remains optional and local-only.
- Protocol, packet, login, crypto, and reverse-protocol content remains out of scope.

## Scenarios
Scenario: Knight is deployed.
Given the player deploys Training Knight
Then the server spends elixir and creates a melee unit with short range.

Scenario: Archer is deployed.
Given the player deploys Training Archer
Then the server creates a ranged unit that can attack from farther away than Knight.

Scenario: Guard is deployed.
Given the player deploys Training Guard
Then the server creates a formation unit with a unit count of three for renderer presentation.

Scenario: Bolt is deployed.
Given the player deploys Training Bolt
Then the server immediately damages the enemy tower and does not create a unit.

## Test Evidence
- `dotnet test CRPrivateServer.sln`: passed.
- `npm.cmd run test:web:build`: passed.
