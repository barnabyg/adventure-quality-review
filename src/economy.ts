import { readFileSync } from "node:fs";
import { z } from "zod";
import { type Evidence, report } from "./report.ts";

const text = z.string().trim().min(1);
const money = z.int().nonnegative();
const identity = { title: text, revision: text };
const trade = z.strictObject({
	...identity,
	scope: z.literal("trade"),
	sources: z.array(text).min(1),
	unit: text,
	assumptions: text,
	runs: z
		.array(
			z.strictObject({
				name: text,
				cash: money,
				owned: z.array(text),
				buy: z.array(text),
			}),
		)
		.min(1),
	offers: z.array(
		z.strictObject({
			id: text,
			when: text,
			item: text,
			price: money,
			unique: z.boolean(),
			stock: z.boolean().optional(),
			reachable: z.boolean().optional(),
			eligible: z.boolean().optional(),
		}),
	),
	fee: z
		.strictObject({
			name: text,
			price: money,
			recovery: z.strictObject({ name: text, income: money }).nullish(),
		})
		.optional(),
});
type Market = z.infer<typeof trade>;

function compare({ unit, offers, fee }: Market, run: Market["runs"][number]) {
	let cash = run.cash;
	const owned = new Set(run.owned);
	const lines = [
		`### ${run.name} · ${cash} ${unit}`,
		`Starting gear · ${run.owned.join(", ") || "none"}. Attempt offers · ${run.buy.join(", ") || "none"}.`,
	];
	for (const offer of offers) {
		const { item, price, when, id } = offer;
		let result = "Unaffordable";
		const missing = (["reachable", "eligible", "stock"] as const).filter(
			(key) => offer[key] === undefined,
		);
		if (offer.unique && owned.has(item)) result = "Already owned";
		else if (offer.reachable === false) result = "Unreachable";
		else if (offer.eligible === false) result = "Ineligible";
		else if (offer.stock === false) result = "Sold out";
		else if (cash >= price && missing.length) {
			result = `Unknown · ${missing.join(", ")}`;
			if (run.buy.includes(id)) {
				lines.push(
					`- ${when} · ${id} · ${item} (${price} ${unit}) · ${result}. Check this offer and replay.`,
				);
				lines.push(
					`Unknown · ${fee?.name ?? "later purchases"} and remaining balance depend on the purchase.`,
				);
				return lines.join("\n\n");
			}
		} else if (cash >= price) {
			if (run.buy.includes(id)) {
				cash -= price;
				owned.add(item);
				result = `Bought ${item}`;
			} else result = "Affordable · skipped";
		}
		lines.push(
			`- ${when} · ${id} · ${item} (${price} ${unit}) · ${result} · balance ${cash} ${unit}`,
		);
	}
	if (fee) {
		lines.push(`Required ${fee.name} · ${fee.price} ${unit}`);
		if (cash < fee.price && fee.recovery) {
			lines.push(
				`Recovery · ${fee.recovery.name} earns ${fee.recovery.income} ${unit} once.`,
			);
			cash = money.parse(cash + fee.recovery.income);
		}
		lines.push(
			cash >= fee.price
				? `Paid ${fee.name} · balance ${cash - fee.price} ${unit}`
				: fee.recovery === undefined
					? "Unknown · recovery. Check alternate access and remaining income before alleging lockout."
					: `Blocking · short ${fee.price - cash} ${unit} with all recovery exhausted.`,
		);
	}
	return lines.join("\n\n");
}

export function purchasingPower(input: Evidence, companion?: unknown) {
	const heading = "## ECO-001 / PRO-001";
	if (companion === undefined)
		return `${heading} · Unknown · supply economic evidence.`;
	const data = z
		.discriminatedUnion("scope", [
			trade,
			z.strictObject({
				...identity,
				scope: z.literal("outside"),
				reason: text,
			}),
		])
		.parse(companion);
	if (data.title !== input.title || data.revision !== input.revision)
		throw new Error("Check economy title and revision.");
	if (data.scope === "outside")
		return `${heading} · Outside scope · ${data.reason}`;
	const missing = data.sources.filter(
		(source) => !input.evidence.some((fact) => fact.source === source),
	);
	if (!input.capabilities.includes("economy"))
		missing.push("economy capability");
	if (missing.length)
		return `${heading} · Unknown · supply ${missing.join(", ")}`;
	const ids = new Set(data.offers.map((o) => o.id));
	if (
		ids.size !== data.offers.length ||
		data.runs.some((run) => run.buy.some((id) => !ids.has(id)))
	)
		throw new Error("Supply unique offers and reference them by ID.");
	return [
		`${heading} · Calculated purchasing power`,
		`Sources · ${data.sources.join(", ")}`,
		`Assumptions · ${data.assumptions}`,
		...data.runs.map((run) => compare(data, run)),
		"Editorial retest · Replay a disputed purchase and its bypass from the same purse. Check later access, retained gear and remaining income.",
	].join("\n\n");
}
export function economyReport(input: unknown, companion?: unknown) {
	return [report(input), purchasingPower(input as Evidence, companion)].join(
		"\n\n",
	);
}
if (import.meta.main) {
	const [file, companion] = process.argv.slice(2);
	if (!file) throw new Error("Supply evidence.json and optionally trade.json");
	const read = (path: string): unknown =>
		JSON.parse(readFileSync(path, "utf8"));
	console.log(
		economyReport(read(file), companion ? read(companion) : undefined),
	);
}
