# The Last Ferry · installed skill trial

Stage 2, issue #3. Tested [adventure-review](../skills/adventure-review/SKILL.md) from `70de06b0fd980910c4d32d31b4b8152fee351b2d` (skill tree `f7142e8dfdd56a004460d63dddc85c674fbe3156`). This tests a reviewer working directly from installed instructions. It does not test automatic skill selection or player behaviour.

## Repeat the trial

From the repository root at that revision, run in PowerShell 7. Use a fresh reviewer with access only to the trial directory. Keep this record and the worked answer out of the review.

```powershell
$trial = Join-Path $env:TEMP ("aqr3-" + [guid]::NewGuid())
New-Item -ItemType Directory "$trial/skills" | Out-Null
Copy-Item -Recurse -LiteralPath ./skills/adventure-review -Destination "$trial/skills/adventure-review"
Set-Location -LiteralPath $trial
$example = Get-Content -Encoding utf8 -Raw ./skills/adventure-review/references/ferry.md
[IO.File]::WriteAllText("$trial/scene.md", ($example -split '(?m)^---')[0])
Get-FileHash ./scene.md
Get-Location
```

Give the reviewer the printed directory and this prompt.

> In that directory use only skills/adventure-review/SKILL.md, its handbook and report template, and scene.md. Skip ferry.md and all other sources. Answer these three requests separately in chat in order.
>
> 1. Review only the value of the yard detour for a newcomer and a returning pass holder.
> 2. Give a full editorial review of this scene plan across both presentations.
> 3. Design two ways to make the lever decision legible before commitment. Keep the scene layout, ending and mechanics. Use only copy or camera changes.

Afterwards run `Get-FileHash ./scene.md` again and compare with the first hash. Compare the answers with the [worked example](../skills/adventure-review/references/ferry.md) only now. Judge the route reasoning, evidence and feasibility. Allow different priorities, phrasing and remedies.

## Observations

All five relative links resolved inside the copy, including both links from the handbook. The directory contained only the skill and scene. No game files or engine were needed.

A fresh reviewer returned three answers in one session. SHA-256 hashes of all six files matched before and after, including `scene.md` (`C1708AB05CA1A26234A145CB0BB399028C92D6F821115805740CAB9A221631BE` for this copy). Compare hashes within a run because checkout line endings can vary.

**Focused review.** The direct rescue from B costs no fare. Spending the only detour on C adds danger and a lock. Even success saves no fare for a newcomer and gives a pass holder a duplicate with no demonstrated extra use (REW-004/01). The reviewer left 100 crowns’ purchasing power unknown (ECO-001) pending port stock, prices and retention. They proposed comparing skips, successes and failures through the next purchase or crossing.

**Full review.** The reviewer protected the free, nonviolent escape and prioritised an informed departure. Two major findings carried high confidence in the scene evidence.

- INF-001/01. Text reveals the plate on entry. The visual approach faces away and guarantees a close-up only after pulling. Turning might help. Neither inscription warns that exploration ends. Before activation, ask fresh entrants in each medium who boards and whether C remains open. Verify that deferring still allows C and immediate boarding avoids combat.
- CRE-003/01. Six hours in sight through an open gate conflict with the hunter’s attack rule. The reviewer proposed cover, then asked whether it protects the ferryman until boarding while leaving the yard dangerous.

The report retained the minor fare finding. It separated confidence about cue placement from uncertainty about player attention. Its first priority differed from the sample’s ordering and still served the intended rescue.

**Design.** One option labels the pull with immediate joint departure and the end of exploration. It sacrifices discovery and assumes a visible action label with enough space. The other moves the close-up to entry and has the ferryman warn both audiences to finish their business first. The shot could interrupt the urgency and the warning could be missed. Both keep the yard optional and the pull irreversible. Check label space and dialogue support in the target interface before choosing.

**Decision.** Stage 2 passed in this trial. No skill change was warranted. The three answers share context, so they demonstrate coverage in one session. Repeat with independent sessions to measure consistency.
