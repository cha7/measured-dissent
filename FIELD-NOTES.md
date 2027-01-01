# Field notes · cumulative observations

<!-- current-counts -->
## Latest refresh · cumulative, not additive

59 tasks with qualifying reports · 77 complete pairs · 44 single-report groups · 0 incomplete records or groups. Same counting rule as snapshot 02.

| Across 539 paired criteria | Count | Share |
|---|---:|---:|
| Either rating non-clear | 273 | 50.6% |
| Different labels | 177 | 32.8% |
| Either rated serious | 105 | 19.5% |
| Audit alone rated serious | 67 | 12.4% |
| Either rated unknown | 122 | 22.6% |

Rows overlap. Of 77 pairs, 2 were entirely clear and 27 were followed by a later round. 77 had 20 or fewer criteria, making a nonzero rate below 5% impossible for those pairs.
<!-- /current-counts -->

**How to read the update:** About half of paired criteria still draw a concern. Audit-only serious ratings are a reason to inspect the evidence, not a count of defects prevented. A correction before Audit can leave no pair. To judge the benefit, record what changed because of the finding and what the extra round cost.

## Snapshot 02 · what the larger sample changes

This is a cumulative update, **not** an independent replication or a second group to add to snapshot 01. The workflow changed during collection. Same counting rule: latest complete Review and Audit on the same round and candidate, one rating per criterion per role. Exclude demos and direction-only advice.

Of 68 tasks, 50 had qualifying activity. There were 71 complete pairs, 39 single-report groups and no incomplete pairs. Of the single-report groups, **36 already had serious concerns**. Correcting before the second assessment is useful but biases any comparison of who caught more.

| Across 501 paired criteria | Count | Share |
|---|---:|---:|
| Either rating non-clear | 255 | 50.9% |
| Different labels | 168 | 33.5% |
| Either rated serious | 100 | 20.0% |
| Both rated serious | 27 | 5.4% |
| Audit alone rated serious | 64 | 12.8% |
| Review alone rated serious | 9 | 1.8% |
| Either unknown | 109 | 21.8% |

Serious means material or blocking. Categories overlap. Of the 64 Audit-only serious ratings, Review had marked 31 clear, 25 advisory and 8 unknown. A severity change is not necessarily a new diagnosis. In 33 of 71 pairs the recorded model label was identical. Only two pairs were entirely clear; 26 had a later round recorded. None of these figures measures defect prevention, optimal model diversity or the value of an extra round.

Every paired checklist still had at most 20 items. One non-clear item is at least 5%. **The proposed nonzero below-5% decision band is unusable for this sample**, not evidence against tolerating minor issues. Keep the risk decision explicit. Do not pad checklists or use pooled rates to release individual changes.

### What to carry forward

Ask two questions separately: what could go wrong if we stop, and what new evidence could another round produce? A repeated count can hide real progress, and fewer objections can hide more unknowns. Track a cause through confirmation, intervention, retest and later use. Distinguish a deliberate stop from acceptance. For recovery advice, record the intended next step, whether advice changed it and whether the resulting action worked. Without comparable tasks, owner time and adjudicated outcomes, net benefit remains unknown.

### Lessons from later retrospectives · qualitative, not additional pairs

A team can deliver a working change while its process fails. Record the product result and the intervention separately. Time spent deciding whether a risk is acceptable is different from time spent relaying an error that a worker could not see.

For example, if a task begins halfway through an upgrade, the starting revision may already fail. Compare it with the last known working version as well as the candidate. A changed reference output warrants inspection, not automatic rejection or automatic replacement. Agree in advance whether completion means installed versions, verified behavior or deployment.

When comparing workflows, separate clean starts from recoveries. Count repeated descriptions of one cause once, but retain the cost of every round. A later pass does not erase a rescue; a deliberate stop is not a pass. These observations inform the next comparison, not a claim that one workflow wins.

## Snapshot 01 · original observations

One personal workflow, mixed tasks, observational data. These are aggregate counts, not a representative sample, a comparison of products or a controlled benchmark.

## Which workflow produced these numbers?

This snapshot predates the paired exercise in the adoption guide. In routine use the Lead could see implementation history. Audit did not receive the Minion’s report or the Lead’s verdict. Checks could arrive between assessments. Serious Review findings often led to correction **before** Audit. This was useful for getting work done but did not give both roles the same opportunities.

For measurement today we recommend freezing the same evidence for both reviewers, withholding the implementation narrative from both, and assessing every selected candidate before correction. This costs another assessment on candidates that ordinary review might already reject.

## How we counted

Exclude demonstrations and direction-only consultations. Within each task, group by round and exact candidate. Use the latest substantive Review and Audit for each group. Require both to rate every criterion exactly once. A correction can create another observation of the same task. Criteria are not independent trials; larger checklists contribute more rows.

Of 38 non-demo tasks, 29 had qualifying review or audit activity. There were **34 complete pairs**, 16 groups with only one report and no malformed pairs counted by the completeness check. **Selection bias:** the table omits Review catches when the candidate changed before Audit. A later inspection of unpaired records found that most already carried serious Review concerns. That inspection used a later snapshot; its counts are not merged here. Restricting the table to pairs can make Audit look relatively stronger. Do not use it to rank the roles.

| Observation | Count | Interpretation |
|---|---:|---|
| At least one non-clear rating | 113 / 264 (42.8%) | Concern load, including shared concerns and unknowns |
| Different ratings | 71 / 264 (26.9%) | Disagreement in labels, not necessarily different diagnoses |
| Material or blocking from either role | 45 / 264 (17.0%) | Serious ratings, not unique defects |
| Auditor serious, Lead not serious | 21 / 264 (8.0%) | Candidates for investigation, not 21 new discoveries |
| Unknown from either role | 45 / 264 (17.0%) | Evidence gaps; can overlap serious ratings |
| Same recorded model label | 22 / 34 pairs | Role separation often did not mean model diversity |
| Later round observed | 6 / 34 pairs | Rework occurred; attribution and improvement unknown |
| Both clear on every criterion | 1 / 34 pairs | Not a reliability estimate |

**Why the distinction matters.** In a retrospective inspection of one task already represented by two pairs in this table, five serious ratings reduced to two newly identified defects, one escalation of a known concern and one policy question. Three failures were reproduced. The first Audit missed a defect already present that a later Audit identified. These observations are not an independent validation sample. This illustrates how to classify claims, not an estimate of typical yield. Do not add these to prospective counts.

## Why the 5% hypothesis remains open

Our early hypothesis was that a small nonzero share of minor objections below 5% could be treated as disagree-and-commit. The numerator was criteria flagged by either reviewer, not votes against the majority. Every paired checklist had at most 20 criteria. One objection was therefore at least 5%. **Zero pairs could enter the proposed band by construction.** This sample cannot tell us whether tolerating small, low-consequence objections is beneficial. The percentage is not an estimate of residual risk. Adding criteria would change the score without changing the work. Keep the percentage descriptive; decide on consequence, evidence and authority instead.

## What is still missing

At this snapshot there were no adjudicated cause records in the new structured log. Absence of regression reports does not demonstrate absence of harm. We do not know whether another reviewer saves time or money. Cost reporting was partial. Do not treat the following as measured results:

| Prospective measure | Denominator and interpretation |
|---|---|
| Observed detection | Confirmed caught causes / (confirmed caught + known escaped causes); unseen misses remain unknown |
| False-alarm share | Refuted objections / adjudicated confirmed or refuted objections; not a clean-case false-positive rate |
| Incremental audit yield | Confirmed new audit discoveries / audited checkpoints; can exceed one per checkpoint |
| Correction yield | Demonstrably improved causes / attempted corrections by cause; show pending separately |
| Override regret | Accepted risks with observed harm / exercised accepted risks; show unexercised separately |
| Efficiency | Confirmed causes that changed code, evidence or a decision per call and per recorded owner minute; report missing time, cost coverage and administrative effort separately |

Keep raw records private. For sharing, rebuild tables from allowed counts only. Exclude free text, identifiers, paths, timestamps, model labels and per-task slices. Reassess small groups for identifiability before each release.
