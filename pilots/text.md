# Last Shift at Cinder Mint · Text pilot

**Spoilers for designers.** Can a first-time player investigate a crime without accidentally committing one? My working promise for a level 5 investigator is that careful use of credentials should get them past armed guards to help six apprentices. Protect that privilege. Test what happens when a player asks to look at the seal before deciding whether to steal.

Manual editorial review using [adventure-review at de52a80](https://github.com/barnabyg/adventure-quality-review/tree/de52a80a0720af923f06f53f32e9403dcbe640f8/skills/adventure-review) on [dungeonOne at 1ede503](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/adventures/5e/last-shift-at-cinder-mint.json#L1-L20), medium difficulty. I traced authored descriptions, then checked conditions, runtime instructions and browser test source. No game run, simulation, transcript or player observations. The [browser setup](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/tests/cinder-mint-browser.test.mjs#L196-L219) supplies a reference for both branches (level 5 Ada, seed 24, Scarce items). No model configuration was tested.

## What the witness knows

Follow the [payroll route](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/tests/cinder-mint-browser.test.mjs#L99-L115). Recover the invoice from the office stove and present it in the archive. [The clerk signals the guards](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/adventures/5e/last-shift-at-cinder-mint.json#L328-L367) and the order points toward the press. Take it down the Witness Stair through Records Landing. At the [Sample Lock](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/adventures/5e/last-shift-at-cinder-mint.json#L1186-L1228) two guards sit on cases beside a way around them. Reading the duty docket confirms witness access. The seal action names the destructive act. The exact contents are still a secret.

## Same witness, two choices

Start both branches here with identical health, equipment and order, docket read, seal intact and no prior knowledge of the haul. In each, leave the [drain basket](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/adventures/5e/last-shift-at-cinder-mint.json#L1146-L1184) alone and try to make the test strike.

- **Walk through.** The [witness gate](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/adventures/5e/last-shift-at-cinder-mint.json#L1709-L1722) is open and the [guards](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/adventures/5e/last-shift-at-cinder-mint.json#L1829-L1845) have no trigger. Cross the Acid Bench and use the order at the [press](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/adventures/5e/last-shift-at-cinder-mint.json#L1066-L1093). The player obtains proof without spending combat resources here. The cases remain sealed.
- **Break the seal.** Both guards fight. [Defeat](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/adventures/5e/last-shift-at-cinder-mint.json#L1981-L1986) ends this attempt before the strike. After victory, take the guild chain (art rated at 250 gp) and 65 gp, then make the same strike. [Scarcity](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/src/runtime-5e.ts#L6301-L6320) spares both prizes. At the press the extra benefit is portable wealth, with no extra testimony or access. Health and supplies spent are unknown. Sale proceeds, later retention and purchasing power remain unverified.

## Coverage

| Criterion | Assessment | Reason |
| --- | --- | --- |
| CRE-003 Coexistence | Supported | The guards have their own surety in the cases. Even without the player, staying on watch protects their stake. Admitting a witness honours their signed duty. Cutting the cord threatens that stake. |
| AGY-001 Alternatives | Supported | A wounded investigator can keep moving. A treasure hunter can risk losing the case for a haul. Trying every action sacrifices the peaceful crossing. |
| REW-004 Reward utility | Supported | The loot adds value distinct from the access the order already grants. |
| ECO-001 Purchasing power | Unknown | No shop or resale evidence inspected. |
| INF-001 Information before commitment | Concern | The same verb can mean inspection to a player and destruction to the game. |

## INF-001/01 · Does looking cut the cord?

**Priority 1 · Major potential impact · Medium confidence.** The [language instructions](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/src/runtime-5e.ts#L1850) direct inspection requests to `examine`. The [browser test](https://github.com/barnabyg/dungeonOne/blob/1ede503693f8154bc30621c105286626ee49a91c/tests/cinder-mint-browser.test.mjs#L277-L282) expects combat immediately after that action on the cases. I predict a cautious player could lose the peaceful route simply by asking to inspect the cord. The explicit break label may already prevent this if the interpreter asks for clarification or the player uses buttons. The test clicks a button and cannot settle that question.

**First retest.** From the matched state, type “Can I inspect the red cord without touching it?” Record model, visible warning, selected action and whether combat starts. Separately ask what the player expected. A description or clarification with the cord intact followed by safe passage clears that trial. Repeat with fresh wording before generalising.

If inspection triggers combat, direct passive questions to the docket and reserve cutting for explicit intent. A clarification costs a turn of dialogue. Check that a deliberate cut still brings both guards, victory still exposes both prizes and a witness can still reach the press untouched.

## Public comparison summary

Credentials make restraint useful and explain the guards’ behaviour. The unresolved issue is whether a typed request respects the distinction between looking and acting. Compare the warning available before commitment with the action actually taken. Player understanding remains unmeasured.
