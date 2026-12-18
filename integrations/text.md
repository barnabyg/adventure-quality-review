# Text export · Cinder Mint

Reproduce the [pilot](../pilots/text.md) and [calibrated rerun](../pilots/text-rerun.md) at game baseline [1ede503](https://github.com/barnabyg/dungeonOne/tree/1ede503693f8154bc30621c105286626ee49a91c) with the adapter in [7b432fe1080ea0180d3d2514eb02383c91331ea6](https://github.com/barnabyg/dungeonOne/tree/7b432fe1080ea0180d3d2514eb02383c91331ea6). Use that adapter checkout as a sibling named dungeonOne. In this review repository with Node 24.13 and PowerShell 7 run

```powershell
npm.cmd ci
$game = '../dungeonOne'
New-Item -ItemType Directory -Force "$game/.scratch" | Out-Null
node "$game/scripts/cinder-mint-review.mjs" | Set-Content -Encoding utf8NoBOM "$game/.scratch/mint.json"
node src/report.ts "$game/.scratch/mint.json" "$game/docs/acceptance/cinder-mint-review.json"
```

The exporter reads authored material, instructions and test source only. The report prints the LF-normalized module digest (25073690…), native object IDs and line references. Omit the final argument for independent review. Compare the result with the assessments below before reading the notes. Retest missing evidence by removing the browser test entry from the scratch copy. Only INF-001/01 should lose its assessment.

## Comparison of the rendered report

- **Local choice.** Level 5 Ada, seed 24, Scarce, order in hand and docket read. The credential admits a witness from Records Landing. Cutting the seal activates the guards. The spider depends on a separate basket trigger. With the basket left alone either surviving route can make the same strike. Defeat ends the attempt. The guards’ duty and stake explain their restraint (CRE-003). The safe option matters (AGY-001). Taking both prizes after victory adds 65 gp and art valued at 250 gp (REW-004). As in the pilot, spending power stays unknown (ECO-001). Price and retention need independent evidence.
- **Information.** INF-001/01 remains a hypothesis. The renderer pairs an instruction with a button test. Neither demonstrates what a particular model does with a question about the cord. Record the selected action before judging intent.
- **Changed knowledge.** At Penn, hearing the six reveals disagreement before either settlement closes testimony. Immediate submitters might already know Kit’s wishes from the refuge. Compare the [hearing variant](../validation/text.md) with and without that prior knowledge. The public release after either appeal result and the fugitives’ escape preserve NAR-001.
- **Priority.** The first pilot isolated the seal. The calibrated review puts ENG-001/01 first because hearing the six could change the meaning of both endings. The export supports that distinction. It supplies no new evidence of actual player reactions or combat odds. No material disagreement on comparable evidence.

Keep the generated evidence and notes in the game checkout. The report reproduces an editorial reading, with no live play or player records.
