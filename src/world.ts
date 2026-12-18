import { readJson } from "./json.ts";
import { z } from "zod";
import { report } from "./report.ts";

const text = z.string().trim().min(1);
const access = z.array(z.enum(["hostile", "player"]));
const step = z.int().nonnegative();
const scenario = z.strictObject({
	title: text,
	revision: text,
	promise: text,
	start: text,
	route: text,
	source: text,
	actor: text,
	origin: text,
	target: text,
	destination: text,
	playerStart: text,
	pursuit: z.literal("attacks on sight").optional(),
	visible: z.boolean().optional(),
	change: text,
	links: z.array(
		z.strictObject({
			from: text,
			to: text,
			before: access,
			after: access,
			reason: text.optional(),
		}),
	),
	cue: z.strictObject({
		message: text,
		shown: step,
		commit: step,
		perceptible: z.boolean().optional(),
	}),
});
type Plan = z.infer<typeof scenario>;

function trace(
	p: Plan,
	phase: "before" | "after",
	role: "hostile" | "player",
	goal: string,
) {
	const start = role === "player" ? p.playerStart : p.origin;
	const paths = new Map([[start, [start]]]);
	for (const [place, path] of paths) {
		if (place === goal) return path.join(" → ");
		for (const link of p.links) {
			if (
				link.from === place &&
				link[phase].includes(role) &&
				!paths.has(link.to)
			)
				paths.set(link.to, [...path, link.to]);
		}
	}
}

export function worldReport(input: unknown) {
	const p = scenario.parse(input);
	const source = p.source;
	const { message, shown, commit, perceptible } = p.cue;
	const base = report({
		version: 1,
		title: p.title,
		revision: p.revision,
		promise: p.promise,
		start: p.start,
		route: p.route,
		capabilities: ["directed access", "cue sequence"],
		evidence: [
			{
				kind: "actor",
				source,
				detail: `${p.actor} · ${p.pursuit ?? "Unknown policy"} · ${p.target} visible · ${p.visible ?? "Unknown"}`,
			},
			{
				kind: "decision",
				source,
				detail: `“${message}” at step ${shown}, commit at ${commit}, perceptible · ${perceptible ?? "Unknown"}`,
			},
			{ kind: "state", source, detail: p.change },
			...p.links.map((l) => ({
				kind: "place",
				source,
				detail: `${l.from} → ${l.to} · [${l.before}] → [${l.after}] ${l.reason ?? ""}`,
			})),
		],
	});
	const lines = [
		base,
		"## Computed access",
		"Assumes complete directed links and fixed starting positions in each snapshot. Travel time and combat are untested.",
	];
	const exposed: string[] = [];
	for (const phase of ["before", "after"] as const) {
		const label = phase === "before" ? "Before" : "After";
		const path = trace(p, phase, "hostile", p.destination);
		if (path) exposed.push(label);
		lines.push(
			`${label} · ${p.actor} ${path ? `via ${path} reaches` : "cannot reach"} ${p.target} at ${p.destination}`,
		);
		for (const goal of [p.destination, p.origin]) {
			const route = trace(p, phase, "player", goal);
			lines.push(
				`${label} · Player ${route ? `via ${route}` : `cannot reach ${goal}`}`,
			);
		}
	}
	lines.push(
		`## Editorial predictions · ${source}`,
		!exposed.length
			? "CRE-003/01 · Supported · No pursuit route in either snapshot. Keep the barrier effective."
			: !p.visible || !p.pursuit
				? "CRE-003/01 · Unknown · Check detection and pursuit incentives along the open route."
				: `CRE-003/01 · Concern · ${exposed.join(" and ")} · Open pursuit may make the danger seem hollow. Check for a truce or close the route earlier at the cost of chase options.`,
		"Retest both states from the same starts. Keep the risky approach open while protecting the target.",
	);
	const timing =
		shown >= commit
			? "Concern · Warning arrives too late"
			: perceptible === undefined
				? "Unknown · Check approach visibility"
				: perceptible
					? "Supported · Opportunity to notice before commitment"
					: "Concern · Warning cannot be perceived";
	lines.push(
		`INF-001/01 · ${timing}. A missed warning may strand a player unless another cue exists. Make the consequence clear on approach even if that gives away a surprise.`,
		"Retest the approach. Check for a perceptible warning before commitment and compare route access before and after the action. Actual noticing is unverified.",
	);
	return lines.join("\n\n");
}
if (import.meta.main) {
	const file = process.argv[2];
	if (!file) throw new Error("Supply a world scenario JSON file");
	console.log(worldReport(readJson(file)));
}
