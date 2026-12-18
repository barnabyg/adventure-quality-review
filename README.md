# Adventure Quality Review

A design handbook and Codex skill for reviewing adventures in tabletop games, text adventures and visual RPGs. Start with a pitch, a map, a playable build or a transcript. No engine integration required.

**[Read the handbook](skills/adventure-review/references/handbook.md)** · [Try a worked review](skills/adventure-review/references/ferry.md) · [Use the report template](skills/adventure-review/references/report.md)

[Compare both games and repeat the review](validation/README.md) · [Try the installed skill](validation/skill.md) · [Run a structured report](evidence.md)

## A five-minute review

Pick a dangerous detour. What can a player see before committing? What happens if they walk away? Suppose they already own the prize. Does the detour still have a purpose? The answers often reveal a missing clue, an accidental shortcut or a deliberate opportunity for a clever player.

The handbook gives twelve ways to examine an adventure. Use the ones that matter to the intended experience. A quiet mystery can succeed without combat, jokes or repeat play.

Use [Fit narrative depth to the journey](skills/adventure-review/references/narrative-depth.md) to size a story, compare short and thorough routes and decide which discoveries to keep optional. The worked example reduces eight revelations to four.

## Try a paper review

Read [Night Shift](examples/night-shift.md) through the player material. Use the handbook to trace two routes before opening the designer notes. What does each worker teach you about the danger? Check your assumptions against the notes, recommend one change and write a retest. Then compare with the [manual review and first-edition assessment](examples/night-shift-review.md).

Use the [paper benchmarks](benchmarks/README.md) to assess a finished report against separate expectations.

[Compare the text and visual RPG pilots](pilots/README.md) to see what a player can know before committing to a choice.

## Use with Codex

The [skill directory](skills/adventure-review) includes the complete handbook. From the root of a clone, install a local copy with PowerShell 7. This stops if a copy already exists.

```powershell
$root = $env:CODEX_HOME ?? "$HOME/.codex"
$target = Join-Path $root 'skills/adventure-review'
if (Test-Path -LiteralPath $target) { throw "Review the existing installation at $target before replacing it." }
New-Item -ItemType Directory -Force -Path (Split-Path $target) | Out-Null
Copy-Item -Recurse -LiteralPath ./skills/adventure-review -Destination $target
```

Start a new Codex session in the game project and point it at the material you want reviewed.

> Use $adventure-review on the attached map and scene notes. Trace the rescue and escape routes. Report the two most consequential problems and how to check each fix on the map.

> Use $adventure-review to design a reason for the ferryman to stay during the flood. Keep the ending and the budget fixed.

## Go beyond the paper review

The optional tools check [movement and cue timing](examples/world.md), compare [matched risks](examples/risk.md) and trace [purchasing power](examples/economy.md). Game projects own their adapters. See the [text export](integrations/text.md) and [visual export](integrations/visual.md) for reproduction steps.

Compare a proposed hearing interruption in [Cinder Mint](validation/text.md) with a bridge ward in [The Hollow Vault](validation/visual.md). Both reviews use existing evidence and a controlled rewrite. They show which choices survive the change. Actual player reactions remain unknown.
