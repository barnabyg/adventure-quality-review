import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import watch from "../examples/risk.json" with { type: "json" };

function cli(...args: string[]) {
	return spawnSync(process.execPath, args, {
		encoding: "utf8",
		input: JSON.stringify(watch),
		timeout: 60000,
	});
}
test("CLI JSON errors name the malformed companion", () => {
	const result = cli(
		"src/report.ts",
		"examples/ferry.json",
		"examples/night-shift.md",
	);
	assert.notEqual(result.status, 0);
	assert.match(result.stderr, /Invalid JSON in examples\/night-shift.md/);
});
test("risk reads piped evidence alongside a plan file", () => {
	const result = cli("src/risk.ts", "-", "examples/risk-keys.json");
	assert.equal(result.status, 0, result.stderr);
	assert.match(result.stdout, /Hook through grille .*learned 0\/4/);
});
