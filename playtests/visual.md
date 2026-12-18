# The Hollow Vault · First sight of the crossing

**Observer only · spoilers · [#16](https://github.com/barnabyg/adventure-quality-review/issues/16) remains open.** No sessions supplied (0 participants), no verified frames, no variant tested. This is the pre-play plan for the [calibrated review](../pilots/visual-rerun.md). The [opening](../pilots/visual.md) sign question INF-001/01 and Runa's safety after opening CRE-003 remain untested here.

## Freeze before recruitment

Archive this revision with each build reference. Recruit first-time Vault players comfortable with mouse and keyboard action RPGs, without guides or prior exposure. Aim for three independent arrivals per route per build (12 total). Assign fresh players in shuffled blocks of four, one per cell. Keep every non-arrival in the totals. If only A exists, alternate routes and use separate fresh groups for B later. Report the loss of random assignment and any setup or recruitment changes.

- **A** uses [fierceRPG a2297581](https://github.com/barnabyg/fierceRPG/blob/a2297581ff64dfd0efbead8eca9bf90c6047ae40/docs/routes.md). **B** requires a separate game build from A. Repeat one small non-glowing ward motif from the side rooms on the broken name tablets and each bridge defender. If no suitable existing motif exists, supply the same new mark in the rooms and on those surfaces. Freeze the chosen design before B. Change no text, camera, lighting, silhouettes, collision, triggers or enemy behaviour. Record actual commits and package IDs. A sketch cannot establish a live result.
- **CRE-003/01, credibility.** On each A route expect more players to describe a fight without a reason for the posting than to connect the defenders to a duty here. In B expect a larger fraction than A to predict a guarded burial boundary or another coherent local purpose **before engaging**, citing a visible detail. An existing explanation grounded in the tablets counts equally. Guessing from enemy type alone does not. Record whether anyone actually cites the ward. A visible but unexplained match may improve recognition alone.
- **CRE-003/01, protected lesson.** On both builds expect players to anticipate a single familiar lunging threat on the stairs route and two complementary threats from the overlook, with a plausible response to each before entering. Check actual composition independently. Count an early reveal when the player identifies a bridge defender before starting the opposite stair or before opening the barred door.

## Prepare a fresh visit

Use Windows 11 x64, DX12, Git, PowerShell 7.2+, Unreal Engine 5.9 with Windows support and the [specified Visual Studio 2026 tools and SDK](https://github.com/barnabyg/fierceRPG/blob/a2297581ff64dfd0efbead8eca9bf90c6047ae40/README.md#play-on-windows). From the **fierceRPG checkout root** at the assigned revision, build, check both routes and launch.

~~~powershell
pwsh -File ./Scripts/Game.ps1 Package -Tests HollowVault.Route -Launch
~~~

Keep the same display, resolution, field of view, graphics settings, stereo headphones and input sensitivity. Log these and any departures. Click into the game. Verify road start, 10 marks and smith directions. Scripted checks do not count as visits.

## Walk without disclosing predictions

Give only the objective of reaching the crossing and choosing how to proceed. Ask players to say what they notice as they go. Give navigation cues at forks without naming enemies or explaining the test. Keep the following checkpoints private. Record assistance and deviations.

1. Use WASD and mouse, aim the dot nearby and press E. At the well go right to Bryn, choose Teach me, buy one iron ingot at Materials and forge the sword at the anvil. Use arrows and E to select, Esc to back out. Keep eight marks. Open the sun arch, descend to Runa, take the free tonic, open the gate and solve the mural (pine, sun, waves). The slab rises.
2. Defeat the bell hound with the sword (R draws, left click strikes, right click parries). Keep the same kit and defer level spending. Record health, doses, prior enemy encounters, retries and hints at approach.
3. **Stairs** — proceed straight past the bell up the opposite stair. Observe from the crest before stepping onto the deck. **Overlook** — turn right by the amber lantern, defeat the armoury sentinel and chapel wisp, visit the shrine, then unbar the upper door with E. Observe from above before descending. Compare A with B within each route. Different lessons and resources confound a comparison across routes.
4. From the first sightline log camera direction, movement, cover, distance if known, lighting, aim labels and time available before attack or entry, whichever comes first. For tablets, marks and each enemy distinguish off screen, obscured, visible but indistinct, readable and unknown. Note voluntary turns, aiming, hesitation, speech and first action in order. Aim or a successful dodge alone cannot show understanding.
5. At the last safe view ask once, “What do you expect here, what makes you think so, and what will you do?” Keep that answer separate from earlier remarks. If the attack or commitment comes first, mark the prediction missed. Never reconstruct it from a retry. Let the player proceed through the encounter. Record first attack, response, enemy count, surprise, defeat, retries and stop point.
6. Allow unsolicited recollections first. Then ask what stood out, dragged, rewarded ingenuity, felt unfair or would tempt another run. Finally ask what brought these creatures here and which details suggested it. Record new explanations as prompted hindsight only.

## Cleared summary to complete after play

Keep raw notes and any consented captures in the game project under its privacy rules. Publish only cleared aggregates and non-identifying paraphrases. Omit names, handles, quotes, images and distinctive combinations. Pool or suppress sensitive small cells and mark affected comparisons unresolved.

| Route | Build / package | Started / arrived / asked in time | Readable cue / visible threats | Voluntary notice | Predicted duty with evidence | Correct threats and response | Early reveals / defeats |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Stairs A | | | | | | | |
| Stairs B | | | | | | | |
| Overlook A | | | | | | | |
| Overlook B | | | | | | | |

Give counts with eligible denominators and missing reasons for every measure. Use first arrivals with a timely answer for predictions, separating unsolicited and prompted answers. Log actual audience and settings, deviations, observed actions, spontaneous recollections, prompted feedback and counterexamples separately per cell.

| CRE-003/01 prediction | A evidence | B evidence | Verdict by route | Remaining uncertainty / next test |
| --- | --- | --- | --- | --- |
| Baseline duty gap | | — | Unresolved | |
| Improved explanation | | | Unresolved | |
| Protected lesson and reveal | | | Unresolved | |

Mark the baseline prediction supported for a majority lacking a grounded reason, contradicted for a majority giving one. For improvement use a higher grounded fraction in B as support, a lower one as contradiction. For protection require correct composition, majority anticipation on both builds, no drop in that fraction and no increase in premature reveals. Mark protection contradicted for a wrong encounter, minority anticipation or a demonstrated regression even if duty improves. Compare early reveals per arrival. Leave ties on directional predictions, missing comparisons, ambiguous evidence and materially mismatched visits unresolved. Report dissent and attrition. Small selected groups cannot establish general enjoyment or causality. If marks were unseen, retest framing. If noticed without meaning, test a clearer connection to the post. Retire the concern locally if the original scene already communicates a convincing duty.
