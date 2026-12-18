import { run } from "node:test";
import { spec } from "node:test/reporters";

const controller = new AbortController();
const suite = run({
	globPatterns: ["tests/**/*.test.ts"],
	signal: controller.signal,
	timeout: 180000,
});
suite.on("test:fail", () => {
	process.exitCode = 1;
	if (process.env.CI) controller.abort();
});
suite.compose(spec).pipe(process.stdout);
