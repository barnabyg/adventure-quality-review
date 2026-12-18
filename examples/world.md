# The Bell Tower

From the repository root with Node 24.12 or later, run in PowerShell

```powershell
npm.cmd ci && node src/world.ts examples/world.json
```

The original [plan](world.json) is its own source. Links list all allowed movement in one direction by role in each snapshot. Each empty list bars both roles. The keeper stays put. Visibility to the hostile actor and attack policy apply throughout. Omit either if unverified. The warning uses ordered event numbers, with no time units. Omit perceptible if the approach view has not been checked.

## Revision exercise

Copy the plan to examples/world-b.json. Update source and revision. Set the Loft → Refuge before list to empty and replace its reason with “Permanent iron grille resists the raptor.” Move shown to 1 without changing commitment or access. Run `node src/world.ts examples/world-b.json`.

Expect both concerns to clear. Confirm the climb to the nest still works and the direct rescue still requires catching the lift. Remove perceptible and repeat to see the timing assessment become unknown. Reachability assumes a complete map. A missing link on a partial map could give false reassurance.
