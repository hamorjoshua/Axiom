# Axiom · First experiments

[Read the design brief](DESIGN.md)

## Vocabulary

These are proposed jobs across the pool, including roles beyond the six samples. A dash marks an open slot. The table distinguishes effects that merely remove something from those that spend it to get something else.

| Noun | Enters | Leaves | While present | Quantity matters | Spent on |
| --- | --- | --- | --- | --- | --- |
| Orbit | Launch | — | Ring adjacency | Forward distance | — |
| Tug | Launch | Retirement | Carries bounty | Clock lead | — |
| Fragment | Wave or release | Clamp | Drifts | Wave remaining | Scoop |
| Port | Start sector | — | Unloads and refuels | Loops completed | — |
| Drift | Clock crossing | Resolve | Future position | Time to threshold | — |
| Clamp | Spare Clamp | Unload resets | Capacity | Free slots | Pick up |
| Fuel | Scoop or port | Burn | Visible threat | Five maximum | Maneuver |
| Time | Action | — | Initiative | Clock difference | Hours to retirement |
| Bounty | Unload | — | Lead | Race to 20 | — |

Distinguish clock time from hours left. They describe one variable. The test is whether pilots value short actions differently on opposite sides of a drift.

## Six ways to mix factions

| Pair | Plan to try |
| --- | --- |
| Racers + Riggers | Catch distant cargo on a fast trip home. |
| Racers + Navigators | Push a fragment onto a flyby path. |
| Racers + Mechanics | Refuel cheaply to outrun a laden rival. |
| Riggers + Navigators | Drag a fragment to the right side of drift. |
| Riggers + Mechanics | Stack distant loads with extra clamps. |
| Navigators + Mechanics | Release mass precisely where the next drift carries it away. |

## Questions before writing the engine

Can a tug harvest several fragments at port without a trip? Can two successive drift marks collapse the gap between waves? Can the player see the entire chain a move might concede?

## Test the defining restriction

Alternate pilots regardless of the clocks. Retain time costs, drift thresholds and retirement. Compare fast chains, fragments contested before drift and the proportion of slow moves taken while behind in time.

Check that both seats can win from tied clocks. Count turns spent waiting through rival chains and wins decided by moving a long way just before retirement. Test payment on completion only if immediate movement dominates.

## Trial protocol

**First deal** — Write down setup, ties, costs, exhaustion and all legal targets. Start with about twenty simple pieces, drawing from all four factions. Give the human and rival the same legal moves and observation rules. Keep unknown facts out of legal highlights and search inputs.

**Rivals** — Compare random play, immediate gain and two increasing search budgets. Sample hidden information consistent with the public history. Run an equal-budget match with the rival’s habit switched off. Measure latency separately on a phone.

**Matched trials** — For each version, pair all six faction combinations against each other and themselves. Start with ten independent seeds per pairing and swap seats for each seed. That gives 21 pairings × 10 seeds × 2 seats = 420 games per version. Replay identical deals across one-rule changes. Keep a fresh seed block for the final check.

**Decision quality** — Record the options offered, the chosen use, the best immediate alternative, lead changes, repeated actions, time to finish and recoveries from a deficit halfway through. Count each piece’s uses and nonuse. Record fuel use only where fuel exists. Compare longer searches within this game, including uncertainty across deals.

**Failure signals** — Investigate a pair outside 40–60% overall, a single use above 80%, or fuel use at 60% or more. Look for a piece in over half the winning sets, compare its base inclusion rate and rerun without it. Treat these as prompts to inspect matches. Report ties separately.

**Review** — Read at least one whole match and record where the decisions stopped changing. Log one change, reason, before and after, and whether it stayed. Keep failed changes. On a plain phone screen ask the player what was fun, what dragged and which missing fact would have changed a hard choice.

## Design log

| Version | Change | Reason | Evidence | Next |
| --- | --- | --- | --- | --- |
| 0 | Propose the rule “The pilot with less elapsed time always moves next. A single burn may give away three moves.” | Test whether the same piece changes value with the rival’s options. | Desk review only. No game trials yet. | How many actions can Quill fit in before you can dock? |
