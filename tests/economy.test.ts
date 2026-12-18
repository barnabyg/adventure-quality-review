import assert from "node:assert/strict";
import test from "node:test";
import { economyReport } from "../src/economy.ts";
import facts from "../examples/economy.json" with { type: "json" };
import trade from "../examples/economy-trade.json" with { type: "json" };

test("spending early can cost the required crossing", () => {
	const review = economyReport(facts, trade);
	assert.match(
		review,
		/Saver.*Bought pump.*Bought berth.*Paid ferry.*0 marks/s,
	);
	assert.match(
		review,
		/Frequent spender.*Bought bandages.*Bought pump.*Bought berth.*Blocking.*short 10 marks/s,
	);
});
test("the veteran retains fare while trading conditions limit what the windfall can buy", () => {
	assert.match(
		economyReport(facts, trade),
		/Veteran.*Already owned.*Paid ferry · balance 30 marks/s,
	);
	for (const [change, result] of [
		[{ stock: undefined }, /Unknown · stock.*Unknown · ferry/s],
		[{ reachable: false }, /Unreachable/],
		[{ stock: false }, /Sold out/],
		[{ eligible: false }, /Ineligible/],
	] as const) {
		const offers = trade.offers.map((o) =>
			o.item === "pump" ? { ...o, ...change } : o,
		);
		assert.match(economyReport(facts, { ...trade, offers }), result);
	}
});
test("only exhaustive evidence supports a lockout", () => {
	const fee = { name: "ferry", price: 20 };
	const uncertain = economyReport(facts, { ...trade, fee });
	assert.match(uncertain, /Broke.*Unknown · recovery/s);
	assert.doesNotMatch(uncertain, /Blocking/);
	const revised = economyReport(facts, {
		...trade,
		fee: { ...fee, recovery: { name: "wash decks", income: 20 } },
	});
	assert.match(revised, /Broke.*wash decks.*Paid ferry · balance 0 marks/s);
	assert.doesNotMatch(revised, /Blocking/);
});
test("unsupported comparisons preserve provenance and withhold calculations", () => {
	for (const review of [
		economyReport(facts),
		economyReport({ ...facts, capabilities: [] }, trade),
		economyReport(facts, { ...trade, sources: ["missing market"] }),
	]) {
		assert.match(review, /Tide levy § market.*ECO-001.*Unknown/s);
		assert.doesNotMatch(review, /Blocking/);
	}
	assert.throws(
		() => economyReport(facts, { ...trade, revision: "0" }),
		/revision/,
	);
	assert.match(
		economyReport(facts, {
			title: facts.title,
			revision: facts.revision,
			scope: "outside",
			reason: "No scarce resources",
		}),
		/Outside scope · No scarce resources/,
	);
});
