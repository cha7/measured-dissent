# Run the method without an orchestrator

Start with three conversations and a private decision log. One person can route the messages. The owner defines authority and reconciles the reports; this is not a fourth model call. Three roles do not mean three calls: the Lead acts twice.

| Step | Send | Save before proceeding |
|---|---|---|
| 1. Brief | [Lead](roles/LEAD.md), BRIEF, request and boundaries | Agreed criteria and baseline |
| 2. Implement | [Minion](roles/MINION.md), IMPLEMENT, agreed brief and authorized material | Candidate A and check receipts |
| 3. Review | Lead, REVIEW, frozen evidence packet | Lead report A |
| 4. Audit | [Auditor](roles/AUDITOR.md) in a fresh session, identical frozen packet | Auditor report A |
| 5. Decide | Owner compares both reports using the [decision record](PROTOCOL.md) | Cause, action, reason and recheck |

For a first exercise, supply a candidate from the [benchmark](BENCHMARK.md) instead of asking the Minion to implement it. Keep the answer key and the example below away from both reviewers. In real work, provide the Minion's factual receipts, not an argument for acceptance.

## Worked example: same cause, different severity

This fictional exchange explains Candidate A in the benchmark. It is not a measured agent run.

**Owner:** “Retrying a successful reservation must return success without taking stock twice. Requests are sequential. Change only reservation handling. One correction round is available. No release.”

**Lead brief, excerpt:** “C2: start with two units. Reserve two with key K, then repeat K. Expect success twice and zero units left. Preserve C1 (ordinary reservation) and C3 (insufficient stock with a new key).”

**Minion handback:** “A checks available stock before looking up a prior success. I checked a retry with stock remaining by inspection. I did not run the zero-stock case.”

**Frozen reports, excerpt:**

| Role | C2 rating | Basis | Claim |
|---|---|---|---|
| Lead | Advisory | Inspected | The availability check runs before key lookup; retry at zero stock might be rejected. |
| Auditor | Material | Inspected | First request reduces stock to zero. On retry, zero is less than two, so failure returns before key lookup. The caller sees a failed reservation despite a prior success. |

**Owner reconciliation:** both describe the same condition. Record one cause, first identified by Review, with an Audit escalation. The stronger explanation changed the decision from proceed to correct. Count one rating mismatch, one newly serious rating and **zero new Audit discoveries**. Had the Lead only said “needs more testing” without naming the mechanism, the Auditor would instead get discovery credit.

**Correction to Minion:** “Start from A. Preserve C1 and C3. Make C2 return the original success even after stock is exhausted. Recheck K and try a different key at zero stock. Return a new candidate and actual results.”

**Recheck:** Candidate B checks prior success first. By inspection K succeeds twice; a new key fails at zero. That is inspection evidence, not a test run. Freeze B, review and audit B separately. Never pair Review A with Audit B. If the owner required execution, obtain a receipt before declaring that requirement satisfied.

## Decision rules for a human or a runner

| What the comparison shows | Next move |
|---|---|
| Different preferences, no consequential gap | Record the tradeoff and proceed within authority. |
| Missing evidence only | Obtain the specific check; do not ask for another implementation by default. |
| Material counterexample | Send the cause and recheck to the Minion if authorized and budgeted. |
| Disputed factual claim | Run the smallest safe distinguishing check. Preserve refutations. |
| Hard boundary, exhausted budget or repeated unchanged failure | Stop and present the exact decision needed. No implicit extension. |

For an automated runner, use a task key, round, candidate identifier and criteria version as the join key. Store role reports separately, append corrections rather than overwriting, and keep owner notes out of blind packets. Reject duplicate or missing criterion rows from paired scoring; preserve the incomplete report for recovery. If the candidate changes, invalidate the pending comparison. On interrupted delivery, check for a saved result before retrying. Never infer execution permission from a score.

## Measure what the extra pass bought

For each pair, count criteria flagged by either role, unequal ratings and Auditor-only serious ratings separately. Then compare causes manually. Same severity can conceal different causes; different severity can describe one cause. Only credit a new discovery after checking the claim.

Record what changed (code, evidence, decision or nothing), useful confirmation versus repeat-only work, calls, owner minutes and available cost. A duplicate rating does not make an entire review redundant. Revisit accepted risks at next use or within 14 days. Keep unexercised risks separate. Ask whether a cheaper check could have delivered the same result. See [field notes](FIELD-NOTES.md) for denominators and limitations.
