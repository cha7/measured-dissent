# Is another round worth it?

Measured dissent asks **what should change our decision about this candidate?**
Diminishing returns asks **what could the next round teach us that we don't already know?**
The first compares judgments about one version. The second follows the same problem across versions. Neither is a vote.

## Before spending another call

Finish and save the independent reports first. The owner then asks:

1. **What still matters?** Name the observable failure or unanswered question and the consequence for the intended user. A failed check needs diagnosis. A hard boundary still holds, even if every reviewer is tired of it.
2. **What changed?** Link the replacement to the original concern by cause, not wording. Rerun the original example and a nearby case. Record a partial improvement honestly. A missing objection is not a passing recheck.
3. **What would change the decision?** Complete this sentence: “If ___ shows ___, we'll ___; otherwise we'll ___.” If both answers are the same, don't buy another identical review.

| Situation | Smallest useful next step |
|---|---|
| Reproducible defect with a new repair hypothesis | Give the Minion the counterexample and expected behavior. Review the replacement. |
| Implementation unchanged; evidence missing | Run the relevant check against that exact version. Return the receipt to the assessor who needed it. No new implementation. |
| Two plausible interpretations of the request | Ask the owner to choose. Record the decision before revising the work. |
| Only an authorized, low-impact tradeoff remains | Record the consequence, who accepts it and what would reopen it. |
| Same failure, no new explanation or test | Pause. Narrow the task, change the approach or leave it unresolved. Don't silently approve it. |

A lost response is execution overhead, not a negative assessment. Recover a saved response before retrying. If an additional call is needed, name its purpose and obtain authority within the agreed budget.

## A lightweight checkpoint after two corrections

This is a **prompt for the owner**, not a validated threshold or a new agent. Compare the last two consecutive correction attempts within one phase, not unrelated tasks. A starting candidate and two replacements give two attempts. A second opinion on the same candidate is not a correction.

- **Inspect first** if a check failed or a blocking issue remains. **Verification incomplete** if a required check is missing or a consequential claim is still unverified. A green result for an unrelated suite doesn't count.
- **Return unknown** if reports are incomplete, causes aren't linked or outcomes haven't been assessed. Missing data is not zero benefit.
- **Reassess the approach** if both attempts are fully accounted for and neither improved the work nor supplied stronger evidence. Don't repeat an identical assignment.
- Otherwise **review the evidence**. A new confirmed problem, a refuted claim or a better demonstration of impact may justify a different next step, even if the fix failed. Progress doesn't automatically justify another round.

Two is a reminder, not a minimum spend. Stop sooner if authority runs out or the next action has no purpose. Keep this assessment out of the independent review packet so reviewers aren't steered toward a preferred verdict.

## Worked example (synthetic)

| Candidate | Flagged criteria | What the owner learned |
|---|---:|---|
| A | 2/8 | Retrying a timed-out order can charge twice. Two criteria describe this one cause. |
| B | 1/8 | Disabling the button prevents double clicks. Replaying the timed-out request still charges twice. |
| C | 1/8 | A trace now proves that the retry receives a new order ID. No repair yet, but the next experiment is clear. |

The drop at B did not resolve the original failure. The flat count at C hid useful evidence. The owner can now ask for one bounded test: replay the same order after a timeout and inspect the charge count. If it stays at one, verify a distinct order still works; if it reaches two, keep delivery blocked and revisit how retries identify the order.

Had B and C only repeated the same failed replay with no new information, the recommendation would be to change approach, **not** to lower the severity.

## Record the outcome, not just the objection

Append one line per cause and correction to the [decision record](PROTOCOL.md). Keep the original reports intact.

    Cause | old → new candidate | original recheck | improved / no improvement / pending
    New evidence or decision | next discriminating check | owner action
    Extra calls by role | elapsed time | owner minutes | reported cost or unknown

For a retrospective, report improved cause-attempts over rated cause-attempts, with pending and unlinked observations separately. Count shared calls and time once per round, not once per finding. Separate useful confirmation from repeat-only work and interrupted calls. A correction can improve code without vindicating the Auditor, and Audit can add value without changing code.

This is a decision aid, not a return-on-investment estimate. The [historical observations](FIELD-NOTES.md) cannot supply missing outcome labels. The [scoring example](score.mjs) compares reviewers; it does not measure correction value.
