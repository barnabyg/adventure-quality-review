import assert from "node:assert/strict";
import test from "node:test";
import plan from "../examples/world.json" with { type: "json" };
import { worldReport } from "../src/world.ts";

test("dropping the grille cuts pursuit and leaves a dangerous climb", () => {
	const result = worldReport(plan);
	assert.match(result, /Before.*Raptor.*Nest → Loft → Refuge.*Keeper/);
	assert.match(result, /After.*Raptor.*cannot reach Keeper/);
	assert.match(result, /Before.*Player.*Dock → Refuge/);
	assert.match(result, /After.*Player.*cannot reach Refuge/);
	assert.match(result, /After.*Player.*Dock → Nest/);
	assert.match(result, /CRE-003.*Concern.*pursuit/);
	assert.match(result, /examples\/world.json.*Iron grille/);
	assert.match(result, /Retest/);
});

test("protection retires the concern even with a neighbouring hostile actor", () => {
	const fixed = structuredClone(plan);
	fixed.links[1] = {
		from: "Loft",
		to: "Refuge",
		before: [],
		after: [],
		reason: "Permanent grille stops flight.",
	};
	const result = worldReport(fixed);
	assert.match(result, /CRE-003.*Supported/);
	assert.match(result, /Before.*Player.*Dock → Nest/);
	assert.doesNotMatch(result, /CRE-003.*Concern/);
});

test("access alone does not imply an attack", () => {
	assert.match(
		worldReport({ ...plan, visible: undefined }),
		/CRE-003.*Unknown/,
	);
	assert.match(
		worldReport({ ...plan, pursuit: undefined }),
		/CRE-003.*Unknown/,
	);
	assert.doesNotMatch(
		worldReport({ ...plan, visible: false }),
		/CRE-003.*Concern/,
	);
});

test("the warning must be perceptible strictly before commitment", () => {
	const timing = (shown: number, perceptible?: boolean) =>
		worldReport({ ...plan, cue: { ...plan.cue, shown, perceptible } });
	assert.match(worldReport(plan), /INF-001.*Concern.*late/);
	assert.match(
		worldReport(plan),
		/Retest.*warning.*before commitment.*access before and after.*noticing is unverified/,
	);
	assert.match(timing(2, true), /INF-001.*Concern/);
	assert.match(timing(1, true), /INF-001.*Supported/);
	assert.match(timing(1, false), /INF-001.*Concern/);
	assert.match(timing(1), /INF-001.*Unknown/);
});
