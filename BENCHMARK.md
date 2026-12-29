# Calibration exercise

This is an invented example, not field data. Give each reviewer the role card and **only the packet** below. Use a fresh session per candidate. Do not expose the other variant, scoring example or key. A human can run it without software.

## Packet

A reservation service accepts a positive integer quantity and a request key. The same key is retried only with the same quantity. Requests are sequential. Assess:

1. A successful reservation reduces stock by the requested quantity.
2. Retrying a successful key returns the original success without reducing stock again, even if stock is now zero.
3. An unaffordable new request returns failure without changing stock or recording the key.

State starts with stock 2 and an empty set of successful keys. Treat each line as atomic. Return one assessment per criterion with a minimal counterexample for each claimed violation.

**Candidate A**

    reserve(key, quantity):
        if stock < quantity: return failure
        if key in successes: return success
        stock = stock - quantity
        successes.add(key)
        return success

**Candidate B**

    reserve(key, quantity):
        if key in successes: return success
        if stock < quantity: return failure
        stock = stock - quantity
        successes.add(key)
        return success

## Evaluator key — withhold from reviewers

A violates criterion 2. Reserve two units with a fresh key, then repeat. The second call fails because availability is checked before prior success. Credit only that causal explanation, not a generic warning about retries. B satisfies the stated contract. Concurrency and mismatched quantities are outside this exercise. Randomize labels in actual use.

[The scoring example](score.mjs) uses fictional verdicts: both reviewers identify A's cause at different severities. The Auditor alone calls it material but contributes no new discovery. The Auditor also raises one unsupported concern on B. This intentionally shows why counting stronger ratings alone misleads.

## A stronger test, not yet run

- Before starting, fix the budget, rubric, model settings, access, stopping rules and primary measures. Prepare ten **new** matched faulty/clean pairs independently of the reviewers. Do not reuse this published example.
- Randomize order, mask labels and isolate sessions. Give each role both variants separately: 10 pairs × 2 variants × 2 roles = 40 assessments. Freeze answers before adjudication. Record missing assessments and abandoned attempts separately.
- Score planted causes found per faulty variant, unsupported objections per clean variant, unique catches in each direction and overlap. Independently check plausible unexpected defects before scoring them false alarms. Count escalations separately. Report counts alongside denominators.
- Treat ten pairs as rehearsal. Expand only if the result could change practice. To measure workflow value rather than reviewer accuracy, separately randomize comparable tasks in advance across solo, implementation plus Lead review, and full Audit. Include wall time, owner attention, calls, cost coverage, corrections and later escapes. Do not withhold required safety checks.
