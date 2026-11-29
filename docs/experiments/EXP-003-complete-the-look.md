# EXP-003: Complete the look

**Status:** ended. Flagsmith: collecting data. The companion block stayed. Both sides were under 50 people, so the scorecard showed no chance and no interval. Production experiment 855 was completed at 13:41 IST on Sunday 29 November 2026 with `rollout_decision: control`. The result is [D-023](../DECISIONS.md).

## Pre-registration

| Field | Value |
| --- | --- |
| Hypothesis | For people on a product page during the run, hiding Complete the look will lower the number of pieces they open. The block is removed only if `hidden` wins on the count with the interval clear of zero. We expect it to lose. |
| Flag | `complete_the_look` (306345). Control `shown`. Variation `hidden` (option 37575) |
| Exposure | `getExperimentFlag` on the product page of a piece that has companions. Every current piece does |
| What changes | `hidden` removes the companion block. The piece, the size control and the associate stay |
| Primary metric | `product_viewed` count, direction `increase` |
| Guardrails | `piece_added`, `engaged_visit` and `order_placed` sum should not decrease |
| Population | Product-page visitors |
| Split | 100% of that population, 50/50 |
| Decision rule | Ship `hidden` only above 95% with the credible interval clear of zero. Otherwise the block stays |
| Run window | Started 05:32 IST, Friday 27 November 2026 (2026-11-27T00:02:04Z). Registered read Sunday 14:00 IST. Active end 12:00 IST, Sunday 29 November (D-022) |

`pairing_clicked` stays a check that `hidden` rendered. It is zero on that side because the button is absent, so it is not a result.

Review without enrolling: `?internal=1&preview.complete_the_look=hidden`.

## Flagsmith

| | QA | Production |
| --- | --- | --- |
| Experiment | 847, completed on the control | 855, completed 13:41 IST, 29 Nov, on the control |
| Products viewed per visitor | 832 | 839 |
| Add-to-bag guardrail | 827 | 834 |
| Engaged visit | 831 | 838 |
| Revenue per visitor | 830 | 837 |

## Results

Scorecard refreshed at 13:36 IST on Sunday 29 November (`as_of` 2026-11-29T08:06:24Z). The deciding metric is `product_viewed`, counted per person. Flagsmith showed no decision, because neither side reached 50 identities. The exposure chart at 08:11 UTC labels shown 24 (57%) and hidden 18 (43%).

![Flagsmith scorecard for Complete the look, collecting data](../../public/scorecards/complete-the-look.jpg)

| Version | Identities | Product views | Mean |
| --- | --- | --- | --- |
| Shown, control | 24 | 35 | 1.46 |
| Hidden | 18 | 21 | 1.17 |

Adds were 6 against 5. Engaged visits were 13 against 12. Revenue per visitor was $405 against $635. The direction matches the hypothesis: hiding the block goes with fewer pieces opened. The sample cannot decide it, so this is not a confirmed loss.

The event log through noon kept 19 people on shown, with 33 product views (mean 1.74), and 15 on hidden, with 21 views (mean 1.40). A Mann–Whitney test on the per-person counts is p = 0.45. The p-value does not change the rule.

## Decision

Collecting data, which is Flagsmith withholding a figure under 50 people a side. The direction matches the hypothesis and the sample cannot decide it. The block stays. Experiment 855 was completed at 13:41 IST with `rollout_decision: control`. The flag serves `shown`. QA experiment 847 was completed on the control at the same time.
