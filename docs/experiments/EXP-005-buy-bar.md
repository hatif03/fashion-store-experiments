# EXP-005: The phone buy bar adds

**Status:** ended. Flagsmith: collecting data. The bar still scrolls back to the sizes. Five people and two people, so the scorecard showed no chance and no interval. Production experiment 857 was completed at 13:41 IST on Sunday 29 November 2026 with `rollout_decision: control`. The result is [D-023](../DECISIONS.md).

## Pre-registration

| Field | Value |
| --- | --- |
| Hypothesis | For people on a phone who have scrolled the purchase panel off the screen, a bar that adds the size they already chose will raise the share who add the piece by at least 10 percentage points. |
| Flag | `buy_bar` (306347). Control `return`. Variation `adds` (option 37577) |
| Exposure | `getExperimentFlag` when the phone bar appears. Desktop is not enrolled. Anyone who never scrolls the panel away is not enrolled |
| What changes | If a size is already selected and in stock, the bar says "Add to bag" and adds it, with `piece_added` source `buy_bar`. With no size, the bar still scrolls back. It never picks a size |
| Primary metric | `piece_added` occurrence, direction `increase` |
| Guardrails | `checkout_started`, `engaged_visit` and `order_placed` sum should not decrease |
| Population | Phone product-page visitors who scroll the panel away. This may stay under 50 per version. Then Flagsmith shows nothing, the event log supplies the rate, and no winner is called |
| Split | 100% of that population, 50/50 |
| Decision rule | Ship `adds` only above 95% with the credible interval clear of zero, and only with 50 people per version. Otherwise the bar keeps scrolling back |
| Run window | Started 05:32 IST, Friday 27 November 2026 (2026-11-27T00:02:07Z). Registered read Sunday 14:00 IST. Active end 12:00 IST, Sunday 29 November (D-022) |

An add from the panel, before the bar appears, counts for EXP-002 only. An add from the bar counts for EXP-002 and EXP-005.

Review without enrolling: `?internal=1&preview.buy_bar=adds` on a phone.

## Flagsmith

| | QA | Production |
| --- | --- | --- |
| Experiment | 849, completed on the control | 857, completed 13:41 IST, 29 Nov, on the control |
| Add-to-bag metric | 827 | 834 |
| Checkout guardrail | 828 | 835 |
| Engaged visit | 831 | 838 |
| Revenue per visitor | 830 | 837 |

## Bug fixes

**01:45 IST, Saturday 28 November 2026.** The phone bar's "Add to bag" did not change when it was tapped, so a second tap added another copy. It now reads "Added" and ignores another tap for just over a second. One tap is still one piece. The metric is unchanged.

## Results

Scorecard refreshed at 13:36 IST on Sunday 29 November (`as_of` 2026-11-29T08:06:42Z). The deciding metric is `piece_added`, occurrence. Flagsmith showed no decision. This population was expected to stay small: only a phone, and only once the purchase panel has scrolled away. The exposure chart at 08:11 UTC labels return 5 (71%) and adds 2 (29%).

![Flagsmith scorecard for the phone bar, collecting data](../../public/scorecards/buy-bar.jpg)

| Version | Identities | Added the piece |
| --- | --- | --- |
| Return, control | 5 | 1 |
| Adds | 2 | 1 |

Checkout started was 1 against 1. Engaged visits were 0 against 1. Revenue per visitor was $0 against $110.

The event log through noon kept 4 people on return, 1 of whom added the piece, and 2 on adds, 1 of whom did. Fisher's exact test on that table is p = 1.

## Decision

Collecting data, which is Flagsmith withholding a figure under 50 people a side. The bar keeps scrolling back. Experiment 857 was completed at 13:41 IST with `rollout_decision: control`. The flag serves `return`. QA experiment 849 was completed on the control at the same time. A winner was never going to be called from a sample this small, and the pre-registration said so.
