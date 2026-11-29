# EXP-002: A suggested size

**Status:** ended. Flagsmith: collecting data. Choose-your-own-size shipped. Both sides were under 50 people, so the scorecard showed no chance and no interval. Production experiment 854 was completed at 13:41 IST on Sunday 29 November 2026 with `rollout_decision: control`. The result is [D-023](../DECISIONS.md).

## Pre-registration

| Field | Value |
| --- | --- |
| Hypothesis | For people who reach a product page during the run, starting with a suggested in-stock size will raise the share who add the piece by at least 10 percentage points. |
| Flag | `size_suggestion` (306344). Control `choose`. Variation `suggested` (option 37574) |
| Exposure | `getExperimentFlag` on the product page, when the purchase panel is on screen. The rail's detail panel does not enroll anyone |
| What changes | The middle in-stock size starts selected, labelled "suggested". The visitor can change it. The same rule for every piece |
| Primary metric | `piece_added` occurrence, direction `increase` |
| Guardrails | `checkout_started`, `engaged_visit` and `order_placed` sum should not decrease |
| Population | Product-page visitors. Homepage visitors who never open a product are not enrolled |
| Split | 100% of that population, 50/50 |
| Decision rule | Ship `suggested` only above 95% with the credible interval clear of zero. Below 5%, `choose` is confirmed. Otherwise today's behaviour stays |
| Run window | Started 05:32 IST, Friday 27 November 2026 (2026-11-27T00:02:02Z). Registered read Sunday 14:00 IST. Active end 12:00 IST, Sunday 29 November (D-022) |

Review without enrolling: `?internal=1&preview.size_suggestion=suggested` or `preview.size_suggestion=choose`.

## Flagsmith

| | QA | Production |
| --- | --- | --- |
| Experiment | 846, completed on the control | 854, completed 13:41 IST, 29 Nov, on the control |
| Add-to-bag metric | 827 | 834 |
| Checkout guardrail | 828 | 835 |
| Engaged visit | 831 | 838 |
| Revenue per visitor | 830 | 837 |

## Bug fixes

**01:45 IST, Saturday 28 November 2026.** Add to bag gave no visible change, so people tapped again and found several copies in the bag. The button now reads "Added" and ignores another tap for just over a second, and the bag count in the header swells. One tap is still one piece. The metric is unchanged.

## Results

Scorecard refreshed at 13:36 IST on Sunday 29 November (`as_of` 2026-11-29T08:06:15Z). The deciding metric is `piece_added`, occurrence. Flagsmith showed no decision, because neither side reached 50 identities. The exposure chart at 08:11 UTC labels choose 22 (52%) and suggested 20 (48%).

![Flagsmith scorecard for the suggested size, collecting data](../../public/scorecards/suggested-size.jpg)

| Version | Identities | Added the piece |
| --- | --- | --- |
| Choose, control | 22 | 5 |
| Suggested | 20 | 6 |

Checkout started was 3 against 5. Engaged visits were 15 against 10. Revenue per visitor was $195 against $845. None of those is a decision at this sample, and one heavy demo order moves the sum.

The event log through noon kept 19 people on choose, 5 of whom added the piece, and 15 on suggested, 6 of whom did. Fisher's exact test on that table is p = 0.47.

## Decision

Collecting data, which is Flagsmith withholding a figure under 50 people a side. Suggested does not ship. Experiment 854 was completed at 13:41 IST with `rollout_decision: control`. The flag serves `choose`. QA experiment 846 was completed on the control at the same time.
