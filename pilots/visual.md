# The Hollow Vault — what can you buy before the descent?

**Designer review · opening spoilers.** [Adventure review](../skills/adventure-review/SKILL.md) at `de52a80`, applied to [fierceRPG](https://github.com/barnabyg/fierceRPG/blob/a2297581ff64dfd0efbead8eca9bf90c6047ae40/README.md) at `a2297581`. For a first-time action RPG player bound for Runa and the Namesake, the opening promises a guided first sword and room to prepare independently. My test of that promise is whether someone following the objective can recognise a choice of suppliers before spending their spare marks.

**First decision.** Test the view back towards provisions when the sword is finished. Protect the freedom to shop first without spending the iron money. This is a level-plan review. No new build run, simulation or player observations.

## What a newcomer can know

Start each pass on the road with 10 marks, an empty pack, untouched stock and no guide. Follow the directions to the smith by the well. Use the same policy on both paths — buy the first attractive defensive aid, finish the lesson, collect the camp flask and stop before combat. The purchases below are plausible examples, not automatic consequences of camera direction.

- **Look left at the well.** The [shop approach](https://github.com/barnabyg/fierceRPG/blob/a2297581ff64dfd0efbead8eca9bf90c6047ae40/docs/shop.md) offers a green board between lights. Close to within 2 m and aim at the door to enter. Inside, talking to Halvar and aiming lower at his bronze pan are separate actions. The [buy list](https://github.com/barnabyg/fierceRPG/blob/a2297581ff64dfd0efbead8eca9bf90c6047ae40/docs/inventory.md) shows price and purse before confirmation. An 8-mark tonic is affordable. The sign alone gives no reason to anticipate the price of armour or the free flask ahead.
- **Follow the smith objective to the right.** The [forge approach](https://github.com/barnabyg/fierceRPG/blob/a2297581ff64dfd0efbead8eca9bf90c6047ae40/docs/smithy.md) gives both an anvil emblem and audible hammering. After forging, the next objective points underground. A player who checks the nearby leather bench and materials counter can price a suit before buying the hides. Seeing that option tells them little about the shop behind the turn.

**Evidence limit.** The [earlier packaged walk](https://github.com/barnabyg/fierceRPG/blob/a2297581ff64dfd0efbead8eca9bf90c6047ae40/docs/hollowmere-review.md) at `b2dcfc0` reports that advancing between fire and well carried the sign off the left edge. That walk predates the lesson. The [later market checks](https://github.com/barnabyg/fierceRPG/blob/a2297581ff64dfd0efbead8eca9bf90c6047ae40/docs/market/README.md) document scripted movement and transactions. Neither establishes the current view on leaving the anvil or what a newcomer notices. These are published descriptions, with no independent frame inspection.

## What the rules change

**Authored facts** from the [camp plan](https://github.com/barnabyg/fierceRPG/blob/a2297581ff64dfd0efbead8eca9bf90c6047ae40/docs/camp.md), smithy and inventory guides above. Iron costs 2 marks and the shop protects that sum. Two hides at 3 each make one suit. Worn armour cuts each unblocked hit by 2 to a minimum of 1. Camp supplies one tonic independently of the shop.

**Derived outcomes** at the same camp table, assuming no sales or doses used. Both players have the sword and can continue.

| Preparation | Marks left | Tonic doses | Protection |
| --- | ---: | ---: | --- |
| Shop first, keep the purchase | 0 | 2 | No suit |
| Skip shop, craft and equip | 2 | 1 | Worn suit |
| Skip both optional purchases | 8 | 1 | No suit |

**REW-004 and ECO-001 · Supported.** The paid reward adds one dose even after the free pickup. Selling it back recovers only 4, leaving 4 after iron, short of a suit without further income. Saving keeps enough to return for either purchase. How many hits armour will soften and whether the second dose will matter remain unknown.

**AGY-001 · Supported.** Recovery, prevention and keeping cash lead to distinct states. Preserve the iron reserve and free flask so exploring the wrong counter first cannot cost the lesson and skipping trade still leaves healing.

## Priority 1 · INF-001/01 · The smith route may hide the other supplier

**Concern · minor severity · medium confidence.** The older sightline loss and current rightward objective suggest a player could spend six marks on hides without realising there was a second supplier. Once spent, the remaining two cannot buy the tonic. This is a prediction about informed choice. The village remains accessible and gradual discovery may be intentional. Someone who spots the shop on arrival and deliberately passes it has made a valid choice.

**Retest before changing art.** In a fresh Windows build at the cited revision, record the road, well, end of the forge lesson and last frame before the first optional purchase. Compare straight objective following with a leftward scan at the well. Record framing, readable lettering, distance to the door prompt and any voluntary visits. At a pause before payment ask what other options they know about. Separate spontaneous remarks from prompted answers. Retire the concern if direct walkers can locate provisions before spending even when they choose armour. Keep it unverified if only the scripted path succeeds.

If the board drops out of view and direct walkers miss the option, angle a second face of the existing sign towards the forge. This costs visual space near the anvil landmark. Repeat both approaches and check that the smith is still easy to find and a tonic-first buyer still leaves with a sword. Keep the camp discovery a surprise.

## CRE-003 · Can Runa survive beside the cistern?

**Supported for the wait at the fire.** On either route [Runa’s account](https://github.com/barnabyg/fierceRPG/blob/a2297581ff64dfd0efbead8eca9bf90c6047ae40/Source/HollowVault/VaultSpeaker.cpp#L32) gives a reason to stay. With an injured arm she can interpret the mural but cannot turn its stones, and Bryn has promised help. Without intervention the [stone seal](https://github.com/barnabyg/fierceRPG/blob/a2297581ff64dfd0efbead8eca9bf90c6047ae40/docs/puzzle.md) remains down beyond the wooden gate. A hound coming from the bell would have to pass that slab, the mural and the gate to reach her. The fire and tonic make a short wait plausible. Her original injury, the hound’s history and supplies for a prolonged stay remain unknown.

**After opening.** The slab stays raised even on retry. The [cistern hound](https://github.com/barnabyg/fierceRPG/blob/a2297581ff64dfd0efbead8eca9bf90c6047ae40/Source/HollowVault/VaultRoutes.cpp#L331) starts about 32.8 m horizontally from [Runa](https://github.com/barnabyg/fierceRPG/blob/a2297581ff64dfd0efbead8eca9bf90c6047ae40/Source/HollowVault/VaultGameMode.cpp#L317), calculated from their placements. Its [pursuit rule](https://github.com/barnabyg/fierceRPG/blob/a2297581ff64dfd0efbead8eca9bf90c6047ae40/Source/HollowVault/VaultHound.cpp#L122) checks sight to the hero within 5.05 m of its post and orders a return when the hero moves beyond 6.30 m. This supports a territorial reading even with the passage open. A player who sees only the raised slab might instead expect a chase all the way to camp.

**Test the explanation.** Leave the wooden gate open, raise the seal, draw the living hound into pursuit and retreat past the mural to the fire. Record where it breaks off and whether the turn is visible. Ask afterwards what keeps Runa safe. If retreat looks like an abrupt reset, try claw marks around the guarded ground. Keep the hound dangerous on re-entry. No extra barrier is warranted on present evidence.

## Cleared comparison summary

Original summary for cross-game use from public sources only. The shared check is what the player can know before paying and what remains at the next common stop. Here a visible landmark, an aimed interaction and a price list are three different opportunities to learn. A working transaction proves little about the first two. Current camera visibility and unprompted recognition still require live evidence.
