# Optional evidence exchange

Use [the prose prompt](benchmarks/inputs/ferry.md) and [template](skills/adventure-review/references/report.md) directly without tooling. For structured review try [the same plan](examples/ferry.json) from the repository root with Node 24.13 and PowerShell 7.

```powershell
npm.cmd ci && npm.cmd run report -- examples/ferry.json examples/ferry-review.json
```

Omit the last file to inspect evidence alone. Write [notes](examples/ferry-review.json) separately after reviewing the facts. A person judges interpretations and trade-offs. The renderer checks dependencies and prints the review.

As in [the prose assessment](skills/adventure-review/references/ferry.md), both readings challenge six hours of exposure despite pursuit (A and B), distinguish early text from uncertain visual timing (Presentation), protect the free rescue while questioning a duplicate pass (B and C), and leave the purchasing power of 100 crowns open (C). Remove camera from capabilities in a copy. INF-001/01 becomes Unknown while the hunter concern remains. Set version to 2 for a re-export instruction.

## Version 1

Keep extraction in the game repository. Read native sources without modifying them. Write a separate UTF-8 JSON object per comparison. Follow [the strict schema](src/report.ts). Clear private material before sharing. Treat both files as trusted Markdown inputs.

| Fields | Pilot need |
| --- | --- |
| Numeric version 1, title, revision, promise (include audience) | [Cinder Mint](pilots/text-rerun.md) judges rescue against intended stakes at a specific build. Identify the export format separately. |
| start, route | Compare immediate settlement with hearing the six first. Include inventory and prior knowledge like the [Vault's](pilots/visual-rerun.md) earlier enemy introductions. |
| Nonempty evidence array, each entry with source (native path and section), kind and detail | Use place for the bridge, actor for defenders, state for the slab, decision for submission, knowledge for testimony available before it and reward for supplies. Identify authored, derived and observed material in detail. Cite independently removable facts separately. |
| Optional numeric amount and unit together | Distinguish metres from marks. |
| capabilities array of available labels, optional gaps array | Placement rules leave the actual view unverified. Missing stock leaves spending unknown. Name what would settle each gap. |

Other scalar values are nonempty strings. Match title and revision on notes. Each priority-ordered note has a stable id, capabilities in requires, one or more exact sources and assessment text including a retest. Missing dependencies withdraw the assessment. Review notes afresh on changed content, route or starting state. Matching references cannot establish equivalent meaning.

## Extending the review

Add independent TypeScript files under src and tests/**/*.test.ts. For movement and cues (#12), purchasing (#13) or paired runs (#14), validate separate typed companion inputs tied to the same revision and sources. Use explicit edges, offers or run records. Never parse detail prose. Print report(input) alongside analysis to preserve gaps and provenance. Label computations, assumptions, interpretations and retests. Test the finished output against separate controls.

Run `npm.cmd run verify` after installation. Biome checks code and JSON formatting and lint, strict TypeScript and Biome check for static errors, Node runs tests in parallel with CI fail-fast, npm checks dependencies and vulnerabilities, and Secretlint scans for credentials. npm manages the generated lockfile. No build or package step applies to private scripts executed directly by Node.
