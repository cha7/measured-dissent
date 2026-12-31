# Evaluator only · open after both reports are frozen

## Answer key

A violates criterion 2. Reserve two units with a fresh key, then repeat. The second call fails because availability is checked before prior success. Credit only that causal explanation, not a generic warning about retries. B satisfies the stated contract. Concurrency and mismatched quantities are outside this exercise. Randomize labels in actual use.

[The scoring example](score.mjs) uses fictional verdicts: both reviewers identify A's cause at different severities. The Auditor alone calls it material but contributes no new discovery. The Auditor also raises one unsupported concern on B. This intentionally shows why counting stronger ratings alone misleads.

## Worked example: same cause, different severity

This fictional exchange explains Candidate A in the benchmark. It is not a measured agent run.

**Owner:** “Retrying a successful reservation must return success without taking stock twice. Requests are sequential. Change only reservation handling. One correction round is available. No release.”

**Lead brief, excerpt:** “C2: start with two units. Reserve two with key K, then repeat K. Expect success twice and zero units left. Preserve C1 (ordinary reservation) and C3 (insufficient stock with a new key).”

**Minion handback (owner only):** “Implemented reservation and retry handling. No automated checks run.” Both reviewers receive the candidate and the same check status, not this narrative.

**Frozen reports, excerpt:**

| Role | C2 rating | Basis | Claim |
|---|---|---|---|
| Lead | Advisory | Inspected | The availability check runs before key lookup; retry at zero stock might be rejected. |
| Auditor | Material | Inspected | First request reduces stock to zero. On retry, zero is less than two, so failure returns before key lookup. The caller sees a failed reservation despite a prior success. |

**Owner reconciliation:** both describe the same condition. Record one cause, first identified by Review, with an Audit escalation. The stronger explanation changed the decision from proceed to correct. Count one rating mismatch, one newly serious rating and **zero new Audit discoveries**. Had the Lead only said “needs more testing” without naming the mechanism, the Auditor would instead get discovery credit.

**Correction to Minion:** “Start from A. Preserve C1 and C3. Make C2 return the original success even after stock is exhausted. Recheck K and try a different key at zero stock. Return a new candidate and actual results.”

**Recheck:** Candidate B checks prior success first. By inspection K succeeds twice; a new key fails at zero. That is inspection evidence, not a test run. Freeze B, review and audit B separately. Never pair Review A with Audit B. If the owner required execution, obtain a receipt before declaring that requirement satisfied.

