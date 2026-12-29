# Field notes · snapshot 01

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
