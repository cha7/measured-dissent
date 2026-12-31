# Run the method without an orchestrator

Start with three conversations and a private decision log. One person can route the messages. The owner defines authority and reconciles the reports; this is not a fourth model call. Three roles do not mean three calls: the Lead acts twice.

| Step | Send | Save before proceeding |
|---|---|---|
| 1. Brief | [Lead](roles/LEAD.md), BRIEF, request and boundaries | Agreed criteria and baseline |
| 2. Implement | [Minion](roles/MINION.md), IMPLEMENT, agreed brief and authorized material | Candidate A and check receipts |
| 3. Review | Lead, REVIEW, frozen evidence packet | Lead report A |
| 4. Audit | [Auditor](roles/AUDITOR.md) in a fresh session, identical frozen packet | Auditor report A |
| 5. Decide | Owner compares both reports using the [decision record](PROTOCOL.md) | Cause, action, reason and recheck |

For a first exercise, skip planning and implementation: the [benchmark](BENCHMARK.md) supplies the criteria and candidates. Send each reviewer only its role instruction and the same single candidate packet. After both reports are frozen, open the [worked comparison](EVALUATOR.md).

For real work, forward observable check results and the actual diff, not the Minion’s report or change list. The Lead may remember planning; give the Auditor a fresh context. If a reviewer needs additional evidence, record the difference or give both reviewers a new matched packet.

**Choose the purpose in advance.** For ordinary delivery, fix an obvious serious Review finding before paying for Audit if appropriate. Keep the Review-only record. For a paired comparison, obtain both verdicts on every selected candidate, even if the first report is negative. Do not pool those two designs.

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

## After the first correction

Link each fix to the original failure and record what the recheck proved. For unchanged work, label new evidence separately; don't count it as another fix. After two corrections, use the [diminishing returns check](RETURNS.md) before authorizing more work. Keep the decision log separate from blind assessments. If only one reviewer sees new evidence, don't score that reassessment as a matched comparison.
