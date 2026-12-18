import { readFileSync } from "node:fs";
import { z } from "zod";
import { economyReport } from "./economy.ts";
import type { Evidence } from "./report.ts";

const text = z.string().trim().min(1);
const common = {
	title: text,
	revision: text,
	sources: z.array(text).min(1),
	rewards: z.array(text).min(1),
	policy: text,
	knowledge: text,
	settle: text,
};
const scenario = z.discriminatedUnion("mode", [
	z.strictObject({ ...common, mode: z.literal("passage") }),
	z.strictObject({ ...common, mode: z.literal("keys"), bypass: text }),
]);

const variants = {
	Locked:
		"The key opens the only gate. Count failed access even if the traveller gets home.",
	Open: "The gate stands open. The key adds no access.",
	Owned: "A duplicate adds no access or inventory benefit.",
	Return: "The gate stands open but the key also shuts out pursuers on return.",
	Passage:
		"Passage is free. Taking the haul can cost access without opening another route.",
};
type Variant = keyof typeof variants;
const seeds = [0, 1, 2, 3];

function compare(
	variant: Variant,
	tactic: "walk" | "raid" | "bypass",
	label: string,
) {
	let spent = 0,
		retained = 0,
		access = 0,
		learned = 0,
		exposed = 0,
		downstream = 0;
	const failures: number[] = [];
	for (const seed of seeds) {
		if (tactic === "raid") {
			spent++;
			if (seed === 0) {
				failures.push(seed);
				continue;
			}
		}
		const collected = tactic !== "walk";
		if (collected) learned++;
		if (variant !== "Locked" || collected) access++;
		if (variant === "Return" && !collected) {
			exposed++;
			if (seed % 2 === 0) {
				downstream++;
				failures.push(seed);
				continue;
			}
		}
		if (collected && variant !== "Owned") retained++;
	}
	const n = seeds.length;
	return `- ${label} · survive ${n - failures.length}/${n} · failed ${failures.length} (seeds ${failures.join(", ") || "none"}) · spent ${spent} supplies · access ${access}/${n} · learned ${learned}/${n} · retained ${retained}/${n} · downstream ${exposed} exposed, ${downstream} failed`;
}

export function riskReport(
	input: unknown,
	companion: unknown,
	trade?: unknown,
) {
	const base = economyReport(input, trade);
	const data = input as Evidence;
	const plan = scenario.parse(companion);
	if (plan.title !== data.title || plan.revision !== data.revision)
		throw new Error("Check risk title and revision.");
	const missing = plan.sources.filter(
		(source) => !data.evidence.some((f) => f.source === source),
	);
	for (const source of plan.rewards)
		if (!data.evidence.some((f) => f.source === source && f.kind === "reward"))
			missing.push(source);
	if (missing.length)
		return `${base}\n\nUnknown · supply ${missing.join(", ")}`;
	const lines = [
		base,
		"## Simulated risk · hypothetical stress cases only",
		`Sources · ${plan.sources.join(", ")}. Retained counts runs keeping the whole new haul from ${plan.rewards.join(", ")}. No resale assumed.`,
		`Matched start above plus one abstract supply each. Policy · ${plan.policy} Stop at ${plan.settle} or first defeat. Learned counts discovering ${plan.knowledge} on collection.`,
		"Replay seeds 0–3 on each route. Raid spends one supply even on defeat (seed 0). Walking skips the haul. Unprotected return in the Return variant fails on 0 and 2. Defeat loses the haul. Survival means avoiding defeat. Counts include every attempt and imply no game probabilities.",
		"Unknown · actual combat, relationships, later costs, bargaining, stealth and retreat.",
	];
	const cases: Variant[] =
		plan.mode === "keys" ? ["Locked", "Open", "Owned", "Return"] : ["Passage"];
	for (const variant of cases) {
		lines.push(
			`### ${variant}`,
			compare(variant, "walk", "Walk past"),
			compare(variant, "raid", "Raid"),
		);
		if (plan.mode === "keys")
			lines.push(compare(variant, "bypass", plan.bypass));
		lines.push(`Editorial · ${variants[variant]}`);
	}
	lines.push(
		plan.mode === "keys"
			? "Editorial retest · Preserve the safe collection trick. Check that players can infer it and the key’s return use before committing."
			: "Editorial retest · Preserve free passage. Check what players can infer before touching the cache, then measure actual losses and retained purchases on both routes.",
	);
	return lines.join("\n\n");
}

if (import.meta.main) {
	const [file, plan, trade] = process.argv.slice(2);
	if (!file || !plan)
		throw new Error("Supply evidence.json risk.json [trade.json]");
	const read = (path: string): unknown =>
		JSON.parse(readFileSync(path === "-" ? 0 : path, "utf8"));
	console.log(
		riskReport(read(file), read(plan), trade ? read(trade) : undefined),
	);
}
