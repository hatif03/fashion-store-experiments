# EXP-004: The associate speaks first

**Status:** ended. Flagsmith: collecting data. The associate stays silent. Both sides were under 50 people, and the silent side sent no messages, under the floor of 5. Production experiment 856 was completed at 13:41 IST on Sunday 29 November 2026 with `rollout_decision: control`. The result is [D-023](../DECISIONS.md).

## Pre-registration

| Field | Value |
| --- | --- |
| Hypothesis | For people who stay 8 seconds on a product page, a canned greeting will at least double the share who send a message. |
| Flag | `associate_greeting` (306346). Control `silent`. Variation `speaks` (option 37576) |
| Exposure | `getExperimentFlag` on a product page, after 8 seconds. Both versions wait those 8 seconds before anyone is enrolled. The homepage is not enrolled. Leaving before 8 seconds enrolls nobody |
| What changes | The panel opens with one canned line and one question. No model call until the visitor writes back. Opening the panel does not send `associate_opened` |
| Primary metric | `associate_message_sent` occurrence, direction `increase` (metric 897 in production, 891 in QA) |
| Guardrails | `piece_added`, `engaged_visit` and `order_placed` sum should not decrease |
| The floor | If the silent side sends fewer than 5 messages, Flagsmith shows nothing. The event log then supplies the rate. A winner is called only when both sides have at least 5 messages and the interval is clear of zero |
| Population | Product-page visitors who stay 8 seconds |
| Split | 100% of that population, 50/50 |
| Decision rule | Ship `speaks` only above 95% with the credible interval clear of zero. Otherwise the button stays silent |
| Run window | Started 05:32 IST, Friday 27 November 2026 (2026-11-27T00:02:06Z). Registered read Sunday 14:00 IST. Active end 12:00 IST, Sunday 29 November (D-022) |

Review without enrolling: `?internal=1&preview.associate_greeting=speaks`. The preview opens at once, without the 8 second wait.

## Flagsmith

| | QA | Production |
| --- | --- | --- |
| Experiment | 848, completed on the control | 856, completed 13:41 IST, 29 Nov, on the control |
| Associate reply rate | 891 | 897 |
| Add-to-bag guardrail | 827 | 834 |
| Engaged visit | 831 | 838 |
| Revenue per visitor | 830 | 837 |

## Bug fixes

**01:45 IST, Saturday 28 November 2026.** The speaks variation was opening on every product page, staying open on the way to checkout, and rewriting its question when the visitor moved to another piece while the previous reply stayed on screen. It still opens once, after 8 seconds, with the same canned line, on the first product page where someone stays that long. Closing it, leaving that piece, or reaching checkout keeps it shut for the rest of the visit. The question stays the one that was asked. A reviewer preview still opens on each product. The exposure rule is unchanged: 8 seconds on a product page, and leaving before that enrolls nobody.

## Results

Scorecard refreshed at 13:36 IST on Sunday 29 November (`as_of` 2026-11-29T08:06:33Z). The deciding metric is `associate_message_sent`, occurrence. Flagsmith showed no decision. Both sides are under 50 identities, and the silent side sent no messages, which is under the floor of 5. The exposure chart at 08:11 UTC labels silent 9 (39%) and speaks 14 (61%).

![Flagsmith scorecard for the associate, collecting data](../../public/scorecards/associate.jpg)

| Version | Identities | Sent a message |
| --- | --- | --- |
| Silent, control | 9 | 0 |
| Speaks | 14 | 5 |

Adds were 1 against 5. Engaged visits were 1 against 4. Revenue per visitor was $0 against $860. The five messages on the speaks side are what the treatment invites: the canned line asks for a reply, and a reply is the metric. That is not a win on its own. The registered floor requires 5 messages on both sides before a winner can be called.

The event log through noon kept 8 people on silent, with 0 messages, and 13 on speaks, with 5. Fisher's exact test on that table is p = 0.11.

## Decision

Collecting data. Flagsmith showed no decision: under 50 people a side, and under 5 messages on the silent side. The associate stays silent. Experiment 856 was completed at 13:41 IST with `rollout_decision: control`. The flag serves `silent`. QA experiment 848 was completed on the control at the same time.
