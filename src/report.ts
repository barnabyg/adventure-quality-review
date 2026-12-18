import { readFileSync } from "node:fs";
import { z } from "zod";

export const text = z.string().trim().min(1);
const list = z.array(text);
export const identity = { title: text, revision: text };
const fact = {
	source: text,
	kind: z.enum(["place", "actor", "decision", "state", "knowledge", "reward"]),
	detail: text,
};
const schema = z.strictObject({
	version: z.literal(1),
	...identity,
	promise: text,
	route: text,
	start: text,
	capabilities: list,
	gaps: list.optional(),
	evidence: z
		.array(
			z.union([
				z.strictObject(fact),
				z.strictObject({ ...fact, amount: z.number(), unit: text }),
			]),
		)
		.min(1),
});
export type Evidence = z.infer<typeof schema>;

const editorial = z.strictObject({
	...identity,
	notes: z.array(
		z.strictObject({
			id: text,
			requires: list,
			sources: list.min(1),
			text,
		}),
	),
});

export function checkIdentity(
	data: Evidence,
	companion: Pick<Evidence, "title" | "revision">,
	kind: string,
) {
	if (companion.title !== data.title || companion.revision !== data.revision)
		throw new Error(`Check ${kind} title and revision.`);
}
export function missingSources(
	data: Evidence,
	sources: string[],
	kind?: Evidence["evidence"][number]["kind"],
) {
	return sources.filter(
		(source) =>
			!data.evidence.some(
				(f) => f.source === source && (!kind || f.kind === kind),
			),
	);
}
export function prepareReport(input: unknown) {
	const { version } = z.object({ version: z.number() }).parse(input);
	if (version !== 1)
		throw new Error(
			`Unsupported evidence version ${version}. Re-export as version 1 or update the reviewer.`,
		);

	const data = schema.parse(input);
	const lines = [
		`# ${data.title} · ${data.revision}`,
		data.promise,
		data.start,
		data.route,
		`Capabilities · ${data.capabilities.join(", ") || "none declared"}`,
		...(data.gaps ?? []).map((gap) => `Unknown · ${gap}`),
		"## Supplied evidence",
	];
	for (const item of data.evidence) {
		const quantity = "amount" in item ? ` (${item.amount} ${item.unit})` : "";
		lines.push(`- ${item.source} · ${item.kind} · ${item.detail}${quantity}`);
	}
	return { data, base: lines.join("\n\n") };
}
export function report(input: unknown, annotations?: unknown) {
	const { data, base } = prepareReport(input);
	if (annotations === undefined) return base;
	const lines = [base];
	const review = editorial.parse(annotations);
	checkIdentity(data, review, "review");
	lines.push("## Editorial assessment in priority order");
	for (const note of review.notes) {
		const missing = [
			...note.requires.filter((c) => !data.capabilities.includes(c)),
			...missingSources(data, note.sources),
		];
		lines.push(
			`### ${note.id} · ${missing.length ? `Unknown · supply ${missing.join(", ")} and reassess.` : note.text}`,
			`Sources requested · ${note.sources.join(", ")}`,
		);
	}
	return lines.join("\n\n");
}

if (import.meta.main) {
	const [file, notes] = process.argv.slice(2);
	if (!file) throw new Error("Supply evidence.json and optionally notes.json");
	const read = (path: string): unknown =>
		JSON.parse(readFileSync(path, "utf8"));
	console.log(report(read(file), notes ? read(notes) : undefined));
}
