# Cinder Mint · Does a hint of dissent change the hearing?

**Facilitator only · pre-play plan for [#15](https://github.com/barnabyg/adventure-quality-review/issues/15).** Zero participants. No sessions, player notes or observed outcomes. All predictions unresolved. Freeze this revision before recruitment. Keep the issue open until fresh play and the comparison below are reported.

Recruit first-time Cinder Mint players who enjoy text investigations. Obtain consent for anonymous summaries and next-day follow-up. Use separate people for the browser and paper exercises. Keep the [original review](../pilots/text.md), [calibrated review](../pilots/text-rerun.md), predictions and unused cards out of sight.

## Predictions before play

- **ENG-001/01** · In the browser, players who submit immediately will less often recall the conflicting wishes unaided the next day than those who hear the six. Compare within solution and prior Kit contact. Self-selection limits the inference. On paper, adding one interruption should increase optional listening and later unaided recall of both wishes. Count each outcome separately. More clicks alone would leave the narrative benefit unproven.
- **NAR-001** · Protect the two distinct rescues. In both paper arms players should still be able to settle without listening and later distinguish public vindication from escape while wanted for their assigned ending. Check immediate settlement remains possible on each browser route too. A player who thinks listening is mandatory or mistakes escape for exoneration is counterevidence. Check for lost pleasure in discovering the split.

For each comparison report counts over those eligible and those actually observed. A predicted direction supports that prediction in this sample, the reverse contradicts it. Treat ties, missing comparisons and mixed signals as unresolved. Report exceptions even when the direction holds. A single run can expose a failure but cannot establish general enjoyment.

## Paper hearing v1 · controlled change

Use these original, abbreviated cards. Within each ready solution randomly assign equal numbers to A and B before play. Give each person a single version. Keep order, typography, timing and delivery identical. No earlier conversation with Kit. Show the opening, one readiness line, the assigned desk text and the choices together.

**Opening**

> Six apprentices stand accused of making false coins. You read all six names in the arrest book. Now you stand at the clerk’s desk with the prisoners behind you.

**Readiness** · choose one

- Proof — You have evidence that the six acted under orders. You can submit it now.
- Boat — You have prepared a barge and can request a transfer now.

**Desk**

- A — Penn lifts the stamp.
- B — Penn lifts the stamp. A hand rises behind you. “Wait. We don’t all agree.”

**Choices**

> Hear the six first, proceed with the arrangement you prepared, or walk away.

Record the choice before asking “What do you expect to happen?” Give no hints. If they listen, show the following once and offer proceed or leave. If they leave, end the exercise and retain that outcome.

> Five want the boat. Kit wants her name cleared so she can go home, but she will stay with the group.

On proceeding, show only the matching conclusion, even if they skipped listening.

- Proof — Penn cancels the warrant. Kit reads all six names to the crowd.
- Boat — You pull the pin at the wharf. All six sail away. The warrant still stands. Kit’s mother gets her apron back.

Compare B with A separately for proof and boat, including skips and withdrawals. Record whether direct settlement was offered, attempted and completed. Keep the hint only if recall improves without obscuring agency or flattening the ending. If a route lacks direct attempts, test that path separately with fresh instructed readers after the free-choice sample. Exclude those checks from voluntary choice rates. Paper cannot verify the interface, pacing or a shipped fix.

## Browser launch and full route check

Use a desktop browser and PowerShell 7 in the **dungeonOne repository root** at `1ede503693f8154bc30621c105286626ee49a91c`, with Node 24.21.0 and npm 11.6.4. Follow the [launcher prerequisites](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/README.md#playing). Use buttons with OPENAI_API_KEY unset to hold narration constant. Typed play and AI descriptions require that key and belong in a separate sample. Run once per participant with a fresh copy of the [level 5 fixture](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/tests/cinder-mint-browser.test.mjs#L196-L219).

```powershell
& {
  $folder = New-Item -ItemType Directory -Path ".scratch/aqr15-$([guid]::NewGuid())" -ErrorAction Stop
  $library = Join-Path $folder.FullName 'characters.json'
  Copy-Item -LiteralPath './tests/fixtures/libraries/level-5-ada.json' -Destination $library -ErrorAction Stop
  .\run.bat --seed 24 --characters "$library"
}
```

1. Set items found to Scarce in Settings and wait for the save. Open Ada (Fighter 5, 44 HP) and start Last Shift at Cinder Mint, medium. Give only the game's objective. Let the player navigate. Use the following [route guide](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/tests/cinder-mint-browser.test.mjs#L99-L153) privately to recognise the state. Record detours, assistance, failures and any earlier meeting with Kit.
2. **Proof** · Via Pay Window, Weigh House and Engraver’s Bench, inspect the office stove and take the invoice. Use it at the archive register to get the certified order. Follow Witness Stair and Records Landing. Passing the sealed cases peacefully should allow passage via Acid Bench to the Proofing Press. Use the order there and inspect the summons in the Die Room. Evidence submission should be available at the Assay Chamber.
3. **Boat** · From Delivery Yard inspect the diagram at Coal Scales and take the shift card. Through Cart Shed, Watch Mess and Chain Walk reach Winding House. Take the crank, inspect the brake and use the crank in its socket. Descend via Bullion Lift and Lift Foot to Stokers’ Refuge. Track whether Kit speaks. Via Furnace Walk, Casting Pit and Cooling Beds reach Ash Lock. Use the return selector and retrieve the key from the hooks. Transfer should be available at the Assay Chamber.
4. At Penn’s desk record visible options, intended first action and expectation before the click. Observe whether the player hears the six and which solution they commit to. Keep both-ready states separate. After submission the other settlement should disappear. On transfer take the docket.
5. Unlock the Proof Vault if needed. Retrieve Third Bell from the foreman’s drawer. For transfer inspect the wharf release and use the docket then the shift card there. Leave via Ash Wharf and confirm. Check for *Six names restored* after proof or *The empty return* after escape. Record any different outcome before investigating. Stop the launcher with Ctrl+C.

Compare immediate and listen-first play through each ending. Where a path goes untried, record the gap and run a separate directed check with a fresh start. Never count a walkthrough as spontaneous play. This baseline does not include the paper edit or test typed inspection (INF-001/01).

## Privacy-safe reporting

During play keep visible options, actions, advance expectations and unsolicited remarks in separate columns. Do not explain the decision. Next day, before any targeted questions, ask “Tell me what happened.” Record unaided story details separately from in-session comments. Then ask what stood out, what felt enjoyable or dull, clever or unfair, what they would replay and why. Finally ask what each side wanted, what changed for the six and which actions felt required. Mark prompted answers even when correct.

Copy the following for each route and comparison. Keep raw notes and contact details private. Publish only consented aggregates and paraphrases. Withhold identifying combinations and small groups where needed.

| Field | Browser baseline | Paper A | Paper B |
| --- | --- | --- | --- |
| Actual audience, build/card revision, starting state, route, prior contact | — | — | — |
| Assigned / reached desk / finished / returned next day | — | — | — |
| Expectations before outcome and actions, including skips and exits | — | — | — |
| Unsolicited remarks and unaided next-day recall separately | — | — | — |
| Prompted reactions, fairness, enjoyment and replay interest | — | — | — |
| ENG-001/01 · listened / eligible and recalled split / followed up | — | — | — |
| NAR-001 · direct completions / attempts and accurate ending recall / followed up | — | — | — |

For each ID append the comparison, supporting evidence, counterexamples, verdict (supported, contradicted or unresolved), sample limits, remaining uncertainty and next test. Report attrition and prior exposure before recommending a revision. Leave missing evidence unknown.
