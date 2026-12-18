# Tide levy

From the repository root in PowerShell 7 with Node 24.13, run

```powershell
npm.cmd ci && node src/economy.ts examples/economy.json examples/economy-trade.json
```

Compare the [design facts](economy.json) with the [declared market and policies](economy-trade.json). This original worked exercise assumes fixed prices and deterministic availability. No player preference, survival benefit or resale price is inferred.

## Reading the result

A new salvager can buy both a pump and a permanent berth with the windfall and still sail home. Buying bandages first leaves a 10 mark gap. The returning pump owner keeps 30 marks after sailing. With no cash the ferry is impossible even after skipping every purchase. The last two failures apply only to the given states and exhaustive market. Consider a deck job for stranded players. Preserve the reason to save by keeping that job slower than paying directly.

Try these counterfactuals in separate copies of the companion with updated assumptions. For an actual revision update the matching facts and revision too.

- Remove the pump's stock field. Unknown purchase outcomes stop the affected projections. Set reachable to false to represent a dock that opens after departure, eligible to false for a licence restriction or stock to false for a sold-out stall. The windfall cannot buy that pump on this route.
- Drop the berth price to 30. The frequent spender can now sail with zero left.
- Omit recovery to leave access uncertain for players short of the fare. Set recovery to `{"name":"wash decks","income":20}` and even the broke player gets home. Verify the job is available without gear or upfront payment.

## Companion contract

Use the same title and revision as the evidence. Declare the economy capability and cite exact evidence sources. Use one unit in nonnegative whole denominations. Run each starting purse and owned inventory independently through the offers in array order. Each unique offer ID in buy means attempt once if possible. A unique item cannot be bought twice. Gear persists. Stock, eligibility and reachability are independent booleans, omitted when unknown. Give each offer a time label and model each visit separately if conditions change. Prices, timing and policy are supplied assumptions.

The optional final fee is mandatory for completion if present. Only declare recovery as null after ruling out every alternative and further earnings. A recovery object specifies the entire remaining income, collected once if short. Omit recovery if that search is incomplete. For a design without an applicable economy use title, revision, scope `outside` and a reason alone. Omit the companion entirely for unknown coverage.
