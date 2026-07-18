param(
    [string] $AssetRoot,
    [string] $SfxRoot,
    [string] $ResRoot
)

$ErrorActionPreference = "Stop"
$repoRoot = Split-Path -Parent $PSScriptRoot
$targetRoot = Join-Path $repoRoot "src\Game.Web\public\assets\imported"

if ([string]::IsNullOrWhiteSpace($AssetRoot)) {
    $AssetRoot = Join-Path $repoRoot "Clash-Royale-assets"
}

if ([string]::IsNullOrWhiteSpace($SfxRoot)) {
    $SfxRoot = Join-Path $repoRoot "Clash-Royale-SFX-master"
}

if ([string]::IsNullOrWhiteSpace($ResRoot)) {
    $ResRoot = Join-Path $repoRoot "res"
}

function Resolve-FirstExistingPath {
    param([string[]] $Candidates)

    foreach ($candidate in $Candidates) {
        if (Test-Path -LiteralPath $candidate) {
            return $candidate
        }
    }

    return $Candidates[0]
}

$copies = @(
    @{
        Source = Resolve-FirstExistingPath @(
            (Join-Path $AssetRoot "sc3d\arena.png"),
            (Join-Path $AssetRoot "sc3d\arena_1.png"),
            (Join-Path $AssetRoot "image\arena\arena.png"),
            (Join-Path $ResRoot "drawable\arena.png"),
            (Join-Path $ResRoot "drawable-nodpi\arena.png"),
            (Join-Path $AssetRoot "sc3d\arena_params_s2.png")
        )
        Target = "scenes\arena.png"
    },
    @{
        Source = Join-Path $AssetRoot "image\chr\knight.png"
        Target = "cards\training-knight.png"
    },
    @{
        Source = Join-Path $AssetRoot "image\chr\archers.png"
        Target = "cards\training-archer.png"
    },
    @{
        Source = Join-Path $AssetRoot "image\chr\guards_dl.png"
        Target = "cards\training-guard.png"
    },
    @{
        Source = Join-Path $AssetRoot "image\chr\zap_dl.png"
        Target = "cards\training-bolt.png"
    },
    @{
        Source = Join-Path $AssetRoot "image\chr\knight.png"
        Target = "units\training-knight.png"
    },
    @{
        Source = Join-Path $AssetRoot "image\chr\archers.png"
        Target = "units\training-archer.png"
    },
    @{
        Source = Join-Path $AssetRoot "image\chr\guards_dl.png"
        Target = "units\training-guard.png"
    },
    @{
        Source = Join-Path $AssetRoot "image\chr\zap_dl.png"
        Target = "units\training-bolt.png"
    },
    @{
        Source = Join-Path $AssetRoot "image\chr\princess_dl.png"
        Target = "ui\top-tower.png"
    },
    @{
        Source = Join-Path $AssetRoot "image\chr\royal_recruits_dl.png"
        Target = "ui\bottom-tower.png"
    },
    @{
        Source = Join-Path $SfxRoot "Cards\Archers\clash_archer_deploy_01.ogg"
        Target = "sfx\deploy.ogg"
    },
    @{
        Source = Join-Path $SfxRoot "Cards\0_Special\spellcast01.ogg"
        Target = "sfx\spell.ogg"
    },
    @{
        Source = Resolve-FirstExistingPath @(
            (Join-Path $SfxRoot "Cards\Archers\archer_attack_07.ogg"),
            (Join-Path $AssetRoot "sfx\archer_attack_07.ogg")
        )
        Target = "sfx\attack.ogg"
    },
    @{
        Source = Resolve-FirstExistingPath @(
            (Join-Path $SfxRoot "Cards\Archers\arrow_hit_13.ogg"),
            (Join-Path $AssetRoot "sfx\arrow_hit_13.ogg")
        )
        Target = "sfx\hit.ogg"
    },
    @{
        Source = Join-Path $SfxRoot "Arenas\General\2min_loop_battle_01.ogg"
        Target = "sfx\battle-loop.ogg"
    }
)

foreach ($copy in $copies) {
    if (-not (Test-Path -LiteralPath $copy.Source)) {
        Write-Warning "Missing local asset, fallback will be used: $($copy.Source)"
        continue
    }

    $destination = Join-Path $targetRoot $copy.Target
    $destinationDirectory = Split-Path -Parent $destination
    New-Item -ItemType Directory -Path $destinationDirectory -Force | Out-Null
    Copy-Item -LiteralPath $copy.Source -Destination $destination -Force
}

Write-Host "Imported available local Clash Royale assets into $targetRoot"

