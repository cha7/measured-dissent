# Managing AI engineering through measured dissent rather than consensus

**What did the second review change, and was it worth the interruption?**

**Our answer so far:** independent Audit identified real defects in one examined case. It also missed one on its first pass. We do not know whether the benefit generally justifies the cost.

“We” means one human operator working with AI models as implementers and reviewers. AI assistants also helped write and critique this material. We built a personal engineering workflow that separates making a change, reviewing it against the request, and independently challenging it. We kept the evidence behind disagreements so a person could decide whether to correct the work, accept a tradeoff, or get better evidence. This is the portable part: a procedure, prompts, field observations and a small calibration exercise. It needs no particular platform.

## Start here

Use **measured dissent** to decide whether a concern matters. Use **[diminishing returns](RETURNS.md)** to decide whether to spend another round on it. A smaller objection count isn't proof of progress, and a repeated objection isn't proof of wasted work. The owner makes both decisions; the Lead, Minion and Auditor keep their existing roles.

[Run a complete example](ADOPTION.md) with three conversations and a decision log. The procedure below is for measuring paired reviews. The [original workflow](FIELD-NOTES.md) often corrected work before Audit. For an uncontaminated exercise, give reviewers only their role and one candidate packet, not repository access.

| Role | Owns | Contribution to measured dissent |
|---|---|---|
| [Lead](roles/LEAD.md) | Brief and first review | Establishes what ordinary review already caught. |
| [Minion](roles/MINION.md) | Implementation, correction and receipts | Shows what changed and whether the original failure persists. |
| [Auditor](roles/AUDITOR.md) | Independent challenge | Tests for missed causes, stronger evidence and mistaken objections. |

The owner compares claims, not votes. The Minion does not cast a third vote. A second reviewer can add value without discovering a new defect, and two reviewers can agree while both are wrong.

## Try it on one task

1. Give the **Lead** the goal and constraints. Agree on observable criteria before implementation. Record what the owner can delegate and what requires a decision.
2. Give the **Minion** the brief. Freeze the result, its baseline and check results as one checkpoint.
3. Prepare one packet from the brief, baseline, candidate and check receipts. Withhold the Minion’s report and change list from both reviewers. Have the **Lead** review that checkpoint. Save the verdict. Give the **Auditor** the same evidence in a fresh context, without the Lead's verdict. Freeze both reports before comparing them.
4. Reconcile the actual claims. Ask what would distinguish the two explanations. Test the smallest safe example. One cause may explain several ratings.
5. Act within the agreed authority. After a correction, check the original failure again on the new checkpoint. After accepting risk, record what happened at the next relevant use.

For example, a reviewer notices an ambiguous rounding rule. An auditor shows a receipt with the wrong total under the agreed rule. That may be one concern with stronger evidence, not two defects. If the rule was never agreed, the next action may be a policy choice instead of a patch.

## Contents

- [Evidence protocol and decision record](PROTOCOL.md) — paste into separate conversations or adapt to an agent runner.
- [Field notes](FIELD-NOTES.md) — 71 paired assessments, the limits of the 5% hypothesis, and how to distinguish successful delivery from a workflow rescue.
- [Benchmark](BENCHMARK.md) — a synthetic exercise and a design for a stronger comparison.
- [Scoring example](score.mjs) — run `node score.mjs` with modern Node.js. No packages, credentials, network or private inputs.

Start with consequential or hard-to-reverse work. For a cheap reversible change, a single implementation and a deterministic check may be enough. The extra reviewer has to earn its place.

**For AI applications:** use the role files as instructions and the example as a scoring fixture, not as evidence about your own work. Keep answer keys out of evaluator context. Do not treat model agreement, a low score or a recommendation as authority to act.

## Related work

Kim et al., [TeamBench: Evaluating Agent Coordination under Enforced Role Separation](https://arxiv.org/abs/2605.07073), informed the distinction between assigning a role and enforcing its access. A fresh conversation can reduce exposure to other verdicts, but a prompt cannot prevent an agent from reading accessible files. For a blind comparison, restrict the materials available to each reviewer. Our observations are not a replication of TeamBench.
