# Paired detour review

From the review checkout after npm ci, with Node 24.12+ and PowerShell 7, run either example. The second requires the sibling dungeonOne checkout with its Cinder Mint exporter installed.

```powershell
node src/risk.ts examples/risk.json examples/risk-keys.json
node ../dungeonOne/scripts/cinder-mint-review.mjs | node src/risk.ts - examples/risk-mint.json
```

Supply a v1 evidence file (or standard input with `-`), a matching plan and optionally a [trade assessment](economy.md) as the last argument. Supply separate purse and purchase runs for bypass and successful retention. Check those assumptions against the reward and failure rules yourself. Neither an appraisal nor a simulated retained bundle establishes spending power.

The plan binds a reviewer interpretation to a title, revision, decision sources and reward references. Check the sources before applying it. Passage assumes the onward objective needs no loot. Keys assumes a single unique key and a safe collection trick. Set `ownedAlreadyKnows` in key plans to indicate whether the courier has read the existing key. Only first discoveries count. Each entry in the nonempty `cases` array declares hypothetical defeat on a raid (`raidDefeat`) and on an exposed crossing (`returnDefeat`, only applied in Return). Change these booleans or add cases to test another pattern. These examples run four deliberately chosen cases per route, matched by case index independently of game RNG. The assumed defeats are sensitivity probes. No combat engine or observed players contributed these rates. Access counts reaching the onward objective before return. A blocked courier turns back safely. An exposed courier can reach the archive and still lose the return. Supply totals include failures.

## Reading the results

- Flood watch · For a locked gate the raid opens access on three attempts against zero by walking. With an open gate or key in hand, walking already gets four through. On the return variant the raid loses one courier up front but saves two from pursuit, a net gain of one. The hook preserves the key and avoids combat. Protect that solution and signpost the pursuit warning.
- Cinder Mint · The docket supports passage. The cases warn of guards but conceal the haul. A witness seeking proof has no demonstrated access incentive to fight. Even assuming the prizes survive to the press in three cases, their later utility remains unknown. An informed collector could still choose danger for its own sake. Check whether players recognise the seal trigger before acting. Replay from matched saves through the press, recording actual injuries and supplies, then follow both paths through escape and the first available sale before adjusting treasure.