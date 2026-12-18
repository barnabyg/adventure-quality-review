import assert from "node:assert/strict";
import { test } from "node:test";
import { report } from "../src/report.ts";

test("a future export prompts a fresh export before interpreting any fields", () => {
	assert.throws(
		() => report({ version: 2 }),
		/Unsupported evidence version 2.*export.*version 1/,
	);
});

import ferry from "../examples/ferry.json" with { type: "json" };
import notes from "../examples/ferry-review.json" with { type: "json" };

test("missing camera evidence withdraws the timing concern while preserving the rescue review", () => {
	const partial = report({ ...ferry, capabilities: ["map", "fares"] }, notes);
	assert.match(partial, /INF-001\/01 · Unknown.*camera/);
	assert.doesNotMatch(partial, /Move the plate/);
	assert.match(partial, /CRE-003\/01 · Concern/);
});

test("the full review identifies the port retest and the other findings with citations", () => {
	const result = report(ferry, notes);
	assert.match(result, /ECO-001 · Unknown.*100 crowns.*port/);
	assert.match(
		result,
		/INF-001\/01 · Concern.*Text gives the function.*too late.*Move the plate\s*.*[\s\S]*ferry.md § Presentation/,
	);
	assert.match(
		result,
		/CRE-003\/01 · Concern.*Six hours.*hunter.*[\s\S]*ferry.md § A/,
	);
	assert.match(
		result,
		/REW-004\/01 · Concern.*no access.*pass[\s\S]*ferry.md § C/,
	);
	assert.match(result, /Protect the direct free escape/);
});

test("removing exposure withdraws pursuit alone", () => {
	const result = report(
		{ ...ferry, evidence: ferry.evidence.filter((f) => f.kind !== "state") },
		notes,
	);
	assert.doesNotMatch(result, /Six hours/);
	assert.match(result, /CRE-003.01 · Unknown/);
	assert.match(result, /INF-001.01 · Concern/);
	assert.match(result, /REW-004.01 · Concern/);
});
