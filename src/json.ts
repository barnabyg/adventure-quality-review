import { readFileSync } from "node:fs";
export function readJson(source: string | 0): unknown {
	const content = readFileSync(source, "utf8");
	try {
		return JSON.parse(content);
	} catch (cause) {
		throw new Error(
			`Invalid JSON in ${source === 0 ? "standard input" : source}`,
			{ cause },
		);
	}
}
