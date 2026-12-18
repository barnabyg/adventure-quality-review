# Cinder Mint · What does a raised hand reveal?

**[#15](https://github.com/barnabyg/adventure-quality-review/issues/15) · Desk comparison complete.** Keep testimony optional. Retain B as the better card for signalling dissent before commitment. Leave the game unchanged. B gives away the surprise that the six disagree, yet a direct submission still misses who wants what.

## What the evidence can settle

The [owner](../pilots/calibration.md) found the adventure acceptable but low on excitement, cohesion and lasting impressions. The route and build were unspecified. The [original pilot](../pilots/text.md) explained how a witness could pass the guards but stopped short of the rescue. The [calibrated review](../pilots/text-rerun.md) used that feedback to predict that immediate submission might leave a memory of paperwork, while hearing the six might make the competing wishes memorable. The owner never identified Penn’s desk as the cause. This comparison checks the information available there. It contains no observations of play.

## One change at Penn’s desk

I compared the [original v1 hearing cards at bd97b70](https://github.com/barnabyg/adventure-quality-review/blob/bd97b707575269223286f8390c977c9e2130d0ce/playtests/text.md#paper-hearing-v1--controlled-change). Both open with six names in the arrest book and the prisoners behind the investigator. Hold one solution ready, with no prior clue about the split.

- **A** — Penn lifts the stamp.
- **B** — Penn lifts the stamp. A hand rises behind you. “Wait. We don’t all agree.”

Both offer “Hear the six first, proceed with the arrangement you prepared, or walk away.” Walking away ends either card without a rescue. Listening adds the same account in both versions. Five want the boat. Kit wants her name cleared so she can go home, but will stay with the group. Proceeding takes the matching conclusion below.

| Ready solution and action | A before commitment | B before commitment | Outcome in both cards |
| --- | --- | --- | --- |
| Proof · skip | No stated division | Disagreement only | Penn cancels the warrant. Kit reads all six names to the crowd. |
| Proof · listen | Kit wants clearance, five want the boat | Same wishes, signalled earlier | Kit gets her public vindication. The five lose their preferred way out. |
| Boat · skip | No stated division | Disagreement only | All six sail away still wanted. Kit’s mother gets her apron back. |
| Boat · listen | Five want the boat, Kit will join them despite the cost | Same wishes, signalled earlier | The five get their choice. Kit escapes with them under warrant. |

## Check against the authored routes

The cards compress [dungeonOne at 1ede503](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/adventures/5e/last-shift-at-cinder-mint.json#L94-L122). Neither is a browser transcript. At [Penn’s hearing](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/adventures/5e/last-shift-at-cinder-mint.json#L893-L990), `six-voices` names the divide through Kit’s appeal and five raised hands. Kit squeezes a boy’s hand. The card makes her willingness to leave explicit, something the game states separately at the refuge.

- **Proof.** The [certified order at the press](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/adventures/5e/last-shift-at-cinder-mint.json#L1066-L1093) prepares proof. With `proof-ready`, choose `enter-proof` directly or after `six-voices`. Both persuasion outcomes set `six-cleared`. Bale intervenes on failure. On escape, *Six names restored* echoes the arrest book as Kit reads the names aloud beside Mara.
- **Boat.** After [rigging the barge](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/adventures/5e/last-shift-at-cinder-mint.json#L1300-L1337), `barge-ready` permits `transfer-six` directly or after `six-voices`. Both persuasion outcomes supply the docket. Even a countermarked transfer still requires [pulling the pin](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/adventures/5e/last-shift-at-cinder-mint.json#L783-L796) to set `six-escaped`. In *The empty return*, Mara holds the apron and six wanted notices go up. [Leaving before release](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/adventures/5e/last-shift-at-cinder-mint.json#L1953-L1979) misses that rescue.

**Counterexample.** At [Stokers’ Refuge](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/adventures/5e/last-shift-at-cinder-mint.json#L1528-L1547), inspecting the grille alone contrasts five voices asking about the boat with Kit asking about payroll. Her separate reply explains the lifelong cost of leaving and her refusal to abandon the others. With both clues, even a direct submission can reflect an informed sacrifice. B then repeats the division. Even without either clue, the returned apron and wanted notices give a direct escape more substance than paperwork.

## Decisions and repeatable check

- **ENG-001/01 · Narrow the concern.** The gap in explicit wishes persists on both B skips without prior clues. B makes dissent explicit without naming either side. “Wait” could also sound like a required stop. Whether it changes listening, perceived freedom, excitement, enjoyment of discovery or unaided later recall remains unverified.
- **NAR-001 · Supported in the text.** Preserve both direct choices when ready and the separate payoffs. Listening sets no prerequisite. Even with both solutions ready, either submission sets `case-settled`, closing the other option and testimony. The distinction between going home cleared and getting away wanted survives every completed rescue above. Comprehension remains unknown.

To repeat after a revision, pin the cards and module again. For each row read only the opening, readiness line, desk and chosen branch. Mark separately when disagreement, each preference and the legal outcome first become explicit. Repeat the skips with the grille alone and then Kit’s reply as well. Check the hearing conditions and both persuasion outcomes through the ending flags. Reject a revision that requires listening, treats a docket as escape or clears the warrant on the boat route. Retire the information gap wherever both wishes are already explicit before submission.
