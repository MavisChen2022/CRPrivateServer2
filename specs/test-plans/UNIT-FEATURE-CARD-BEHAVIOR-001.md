# UNIT-FEATURE-CARD-BEHAVIOR-001

## Status
IMPLEMENTED

## Scope
Server-authoritative starter card behavior for solo and online battle engines.

## Unit Test Cases
- Solo start exposes distinct card metadata for Knight, Archer, Guard, and Bolt.
- Solo Knight deploy spends elixir and creates a melee unit with short range.
- Solo Guard deploy creates a formation unit with three presentation members.
- Solo Bolt immediately damages the CPU tower and does not add a unit.
- Solo Bolt can end the battle immediately when the tower reaches zero.
- Online start exposes the same distinct card metadata.
- Online Knight deploy creates a melee unit with short range.
- Online Guard deploy creates a formation unit with three presentation members.
- Online Bolt keeps its immediate tower damage behavior.

## Evidence
- `dotnet test CRPrivateServer.sln`: passed.
- `npm.cmd run test:web:build`: passed.
