# The Hollow Vault · exported comparison

Use the [game adapter](https://github.com/barnabyg/fierceRPG/tree/e0aa6e22b5e97f70b474c8988b5657764d7384cd/Scripts) in a sibling fierceRPG checkout at `e0aa6e22b5e97f70b474c8988b5657764d7384cd`. That commit adds review files to the pilot revision `a2297581`. From this repository with Node 24.13, Python 3.12 and PowerShell 7.4 or later, run

```powershell
npm.cmd ci
$reviewer = $PWD.Path
Push-Location ../fierceRPG
try {
    git rev-parse HEAD
    python Scripts/TestAdventureReview.py $reviewer
    $export = New-TemporaryFile
    python Scripts/AdventureReview.py > $export.FullName && node "$reviewer/src/report.ts" $export.FullName Scripts/OpeningReview.json
} finally { Pop-Location }
```

The game owns the curated mapping, source checks, test and editorial notes. Its Portable checks workflow runs Scripts/Portable.ps1 for formatting, lint and types. Run the cross-project test above separately. This repository checks the shared renderer through `npm.cmd run verify`. No game launch or save access. A changed cited file requires a fresh assessment.

## Cleared results

Compared the rendered report with the [opening](../pilots/visual.md) and [calibrated return](../pilots/visual-rerun.md). The notes encode a human reading, so agreement checks what survives exchange. It supplies no independent play evidence.

- **CRE-003/01 first.** The stair gives a lone hound. After the armoury and chapel, the overlook gives a sentinel and wisp. The introduction rule explains practice, leaving shared purpose uncertain. Ask what each protects before changing the crossing. These are separate fresh visits. Neither shows a visible spawn.
- **CRE-003.** Injury, promised help and a closed slab support a short wait. The 32.8 m estimate measures horizontal starting separation. A pursuit reset after opening cannot explain what a player believes keeps the camp safe. Repeat the retreat.
- **INF-001/01 remains unknown.** The current sign, door range and counter do not establish visibility or recognition. The older straight walk preceded the lesson. The report keeps the predicted risk under INF-001 and withholds the visibility judgement pending camera and perception evidence. Compare direct and leftward approaches before spending.
- **AGY-001, REW-004 and ECO-001 retained.** With sword and free flask, tonic first leaves two doses and zero marks, armour leaves one dose and two marks, saving leaves one dose and eight marks. Resale cannot fund the suit after iron. These are deductions before combat. The export omits later returns and combat value.

The calibrated crossing takes priority over the original signage test. No reversal of supported opening findings. Only original summary and reproduction instructions are shared here.
