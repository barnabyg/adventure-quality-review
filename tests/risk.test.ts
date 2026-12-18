import assert from "node:assert/strict";
import test from "node:test";
import { riskReport } from "../src/risk.ts";

const facts = {
	version: 1,
	title: "Watch",
	revision: "2",
	promise: "Shortcut",
	route: "Walk past or raid",
	start: "Before watch",
	capabilities: ["module"],
	evidence: [
		{ kind: "decision", source: "pier", detail: "Cut rope to raid" },
		{
			kind: "reward",
			source: "cache",
			detail: "Coins",
			amount: 6,
			unit: "marks",
		},
	],
};
const plan = {
	cases: [
		{ raidDefeat: true, returnDefeat: true },
		{ raidDefeat: false, returnDefeat: false },
		{ raidDefeat: false, returnDefeat: true },
		{ raidDefeat: false, returnDefeat: false },
	],
	title: "Watch",
	revision: "2",
	sources: ["pier"],
	rewards: ["cache"],
	settle: "camp",
	mode: "passage",
	policy: "Follow river. No extra encounters.",
	knowledge: "read manifest",
};
test("raid failures consume supplies and lose the haul before camp", () => {
	const result = riskReport(facts, plan);
	assert.match(result, /Walk past .*survive 4\/4 .*access 4\/4/);
	assert.match(
		result,
		/Raid .*survive 3\/4 .*failed 1 .*spent 4 .*access 3\/4 .*learned 3\/4 .*retained 3\/4/,
	);
	assert.match(result, /Coins .*6 marks/);
	assert.match(result, /Unknown .*economic evidence/);
});
test("key changes access, becomes redundant or protects the return", () => {
	const keys = riskReport(facts, {
		...plan,
		mode: "keys",
		ownedAlreadyKnows: false,
		bypass: "Fish through grille",
	});
	assert.match(
		keys,
		/Locked[\s\S]*?Walk past .*access 0\/4[\s\S]*?Raid .*access 3\/4/,
	);
	assert.match(keys, /Open[\s\S]*?Walk past .*access 4\/4/);
	assert.match(keys, /Owned[\s\S]*?Raid .*retained 0\/4/);
	assert.match(
		keys,
		/Return[\s\S]*?Walk past .*survive 2\/4 .*downstream 4 exposed, 2 failed[\s\S]*?Fish through grille .*survive 4\/4 .*spent 0 .*retained 4\/4/,
	);
});
test("missing loot evidence withholds predictions and stale plans fail", () => {
	assert.match(
		riskReport(facts, { ...plan, rewards: ["missing"] }),
		/Unknown .*supply missing/,
	);
	assert.throws(
		() => riskReport(facts, { ...plan, revision: "old" }),
		/revision/,
	);
});

test("compare bypass and retained coins against the same stock", () => {
	const result = riskReport(
		{
			...facts,
			title: " Watch ",
			revision: " 2 ",
			evidence: facts.evidence.map((f) => ({
				...f,
				source: ` ${f.source} `,
			})),
			capabilities: ["module", " economy "],
		},
		plan,
		{
			title: "Watch",
			revision: "2",
			scope: "trade",
			unit: "marks",
			sources: ["cache"],
			assumptions: "Camp trades only after survival.",
			runs: [
				{ name: "Walk", cash: 0, owned: [], buy: ["aid"] },
				{ name: "Victory", cash: 6, owned: [], buy: ["aid"] },
			],
			offers: [
				{
					id: "aid",
					when: "camp",
					item: "Bandage",
					price: 5,
					unique: false,
					stock: true,
					reachable: true,
					eligible: true,
				},
			],
		},
	);
	assert.match(result, /Simulated risk/);
	assert.match(
		result,
		/Walk · 0 marks[\s\S]*Unaffordable[\s\S]*Victory · 6 marks[\s\S]*Bought Bandage · balance 1 marks/,
	);
});

import watch from "../examples/risk.json" with { type: "json" };
import keys from "../examples/risk-keys.json" with { type: "json" };
test("a courier who read the owned key learns nothing from another copy", () => {
	const result =
		riskReport(watch, keys).split("### Owned")[1]?.split("### Return")[0] ?? "";
	assert.match(result, /Hook through grille .*learned 0.4/);
});

test("matched cases can move raid and pursuit defeats independently", () => {
	const result = riskReport(watch, {
		...keys,
		cases: [
			{ raidDefeat: false, returnDefeat: false },
			{ raidDefeat: true, returnDefeat: true },
		],
	});
	assert.match(result, /Raid .*survive 1.2 .*failed 1 .seeds 1./);
	assert.match(result, /Walk past .*downstream 2 exposed, 1 failed/);
});
