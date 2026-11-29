# EXP-001: Homepage merchandising, rail vs grid

**Status:** ended. Flagsmith: inconclusive. The rail shipped. The chance was 96.3% and the interval crossed zero. Production experiment 790 was completed at 13:41 IST on Sunday 29 November 2026 with `rollout_decision: control`. The pre-registration below is the launch record and is unchanged. The result is [D-023](../DECISIONS.md).

## Question

The clothing rail is the brand's signature and its most expensive component: physics, three photos per piece, and the heaviest page on mobile. Does it get more visitors into the products than a conventional grid of the same pieces? If it does not, it is a cost we should drop.

## Pre-registration

| Field | Value |
| --- | --- |
| Hypothesis | For visitors who land on the homepage of the public showroom during the run window, replacing the interactive rail with a static grid of the same pieces in the same order will lower the share who open at least one product by at least 20% relative. |
| Flag | `homepage_merchandising`, multivariate. Flag value and control: `rail`. Variation key: `grid` |
| Exposure | `getExperimentFlag("homepage_merchandising")` on the homepage only, after flags load. A neutral placeholder shows until then, for at most 2.5 seconds. If flags haven't loaded by then, the visitor sees the rail with no exposure recorded, and stays on the rail for the rest of the visit so the page never switches under them |
| Identity | One visitor id in `localStorage`, shared by flags and events |
| Population | 100% of homepage visitors in the production environment, except our own browsers marked `?internal=1` and headless browsers |
| Split | 50 / 50. Not changed after launch |
| Primary metric | `product_viewed`, occurrence, direction `increase` |
| Secondary metrics | `piece_added` occurrence (`increase`), `checkout_started` occurrence (`increase`), `order_placed` occurrence (`increase`) and sum of `value` (`increase`) |
| Guardrail | `engaged_visit` occurrence, should not decrease |
| Run window | Started 04:22 IST, Friday 27 Nov 2026 (Flagsmith `started_at` 2026-11-26T22:52:35Z). Ahead of the 19:00 target, recorded in [D-015](../DECISIONS.md). Minimum 24 hours, so the first snapshot that can decide it is 04:22 IST, Saturday 28 Nov |
| Stopping rule | At the first 6-hourly snapshot after 24 hours where the trust checks pass and the grid's chance to beat the rail is above 95% or below 5%. Otherwise at a hard stop of Sat 28 Nov, 22:00 IST. This is the rule as registered at launch |
| Decision rule | Ship the grid only above 95% with a credible interval clear of zero. Below 5%, the rail is confirmed. In between, inconclusive, and the rail stays |

The registered hard stop above is the launch record. At 20:58 IST on Saturday 28 November, before that stop, [D-022](../DECISIONS.md) set the active end of this experiment and of EXP-002 to EXP-005 to 12:00 IST on Sunday 29 November. No snapshot before that time ships a winner.

## Why this metric

The metric has to fire early in a visit, and our traffic will be a few hundred visitors per version. Smallest relative change detectable at roughly 95% confidence and 80% power, with a 50/50 split:

| Visitors per version | Base rate 10% (adds a piece) | Base rate 40% (opens a product) |
| --- | --- | --- |
| 300 | ~69% | ~28% |
| 1,000 | ~38% | ~15% |

Detecting a 10% change in add-to-bag at a 10% base rate would take about 14,000 visitors per version. Opening a product is the step the homepage exists to drive, and most visitors take it, so it is the primary metric. Add-to-bag, checkout and orders are secondary: closer to revenue, but too rare to decide this test on their own.

Formula: smallest absolute change ≈ 2.8 × √(2p(1 − p) / n), for base rate p and n visitors per version.

## What counts as `product_viewed`

- The product page mounts (from a grid card, the shop, a pairing or the associate).
- A piece is taken down from the rail into its detail view.

Both versions can produce the event, so the comparison is fair. The `source` metadata records which path it came from.

## The two versions

- **Control, `rail`:** today's homepage. Ten pieces hang on the interactive rail. Pulling one down opens its detail view, which counts as `product_viewed` with source `rail`.
- **Variant, `grid`:** the same ten pieces in the same order, as product cards in a grid (two columns on phones, five on wide screens). The heading, piece count and everything below the hero are unchanged. Opening a card goes to the product page, which counts as `product_viewed` with source `grid`.

Any version can be seen without being enrolled by adding `?preview=rail` or `?preview=grid` to the homepage address.

## For reviewers

The showroom is https://stillform-sepia.vercel.app. Open `?internal=1` once in a browser that should not count, then:

- Control: https://stillform-sepia.vercel.app/?internal=1&preview=rail
- The other version: https://stillform-sepia.vercel.app/?internal=1&preview=grid
- The live map of real visits: https://stillform-sepia.vercel.app/live?internal=1

`?internal=1` is remembered in that browser until `?internal=0`. A normal visit, with no parameters, is a participant. Links for posts are in [`../TRAFFIC.md`](../TRAFFIC.md). They point at the homepage and do not describe the two versions.

## Flagsmith setup

| Item | QA | Production |
| --- | --- | --- |
| Environment key | `S7XdcYEJmwHsrATg4CWvgT` | `EtSGzCGxfgVyDbvNSTp8vR` |
| Feature | `homepage_merchandising` (306276), control `rail`, variation `grid` (option 37513) | Same feature |
| Metrics | 826 to 832 | 833 to 839, listed in [`../METRICS.md`](../METRICS.md#flagsmith-metrics) |
| Experiment | 789, completed on the control at the same time as production | 790, completed 13:41 IST, 29 Nov, `rollout_decision: control` |

Environment keys are public by design: they ship in the browser bundle and only read flags.

### Finding: creating an experiment changes assignments before it starts

Creating experiment 789 in QA immediately published its rollout: a segment `experiment-789-rollout` with a 50/50 split on the feature. Identities got split values straight away, but with no enrolment metadata and no exposures, because the experiment hadn't started. When it started, assignments were drawn again. A visitor seen before the start could switch version at the start.

This doesn't affect production results. One browser opened the production site before the start (visitor `1ff52a21-8c37-483f-bd3b-8a4636188964`, this machine, Kolkata, `/` and `/shop`). It is excluded from the result, and our own browsers use `?internal=1` from here on. After the start, the raw flags response carries `metadata.experiment.in_experiment: true`, which is what the SDK uses to decide whether to record an exposure. A sample of 60 new identities in QA got 24 `grid` and 36 `rail`, within what a fair 50/50 coin gives at that size.

## Setup checklist

- [x] Warehouse connected in production and QA
- [x] Flag created with a key on every variation
- [x] Metrics created, names matching [`../METRICS.md`](../METRICS.md) exactly
- [x] Experiment created in QA and verified: exposures and every event arrive
- [x] Deployed to production at https://stillform-sepia.vercel.app with the production environment key. The event log recorded a real visit in Kolkata, and `/live` showed it on the map
- [x] Experiment 790 created in production with the same flag, metrics and hypothesis
- [x] Experiment 790 started at 04:22 IST, Friday 27 Nov 2026. Rollout 100%, split 50/50
- [x] Store frozen. Bug fixes only, each logged here with a timestamp

## Run log

Snapshots every ~6 hours: identities per version, primary metric per version, chance to beat control, sample ratio warning (yes or no), excluded identities, notes.

| Time (IST) | Rail ids | Grid ids | Rail rate | Grid rate | Chance grid wins | SRM | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Fri 27 Nov, 04:22 | — | — | — | — | — | — | Started. Excluded visitor `1ff52a21-8c37-483f-bd3b-8a4636188964` (our browser, before the start, no exposure). |
| Sat 28 Nov, 20:43 | 70 | 44 | 14/70 | 18/44 | blank | blank | Flagsmith exposures. The event log's kept visits were 21 rail and 20 grid. Grid is under the floor of 50. Not a decision. D-022 then moved the end to Sun 29 Nov, 12:00 IST. |
| Sun 29 Nov, 13:36 | 82 | 60 | 17/82 | 24/60 | 96.3% | blank | The read. Both sides are past 50 identities and 5 conversions. The 95% interval for the relative lift is −9% to +195%, so it includes zero. Not a ship. Ended at 13:41 IST on the rail. |

## Results

Scorecard refreshed at 13:36 IST on Sunday 29 November (`as_of` 2026-11-29T08:06:06Z), about ninety minutes after the registered noon stop. The extra window is in these counts. It does not change the decision.

The deciding metric is `product_viewed`, occurrence.

| Version | Identities | Opened a piece | Rate |
| --- | --- | --- | --- |
| Rail, control | 82 | 17 | 20.7% |
| Grid | 60 | 24 | 40.0% |

Chance the grid beats the rail: 96.3%. Relative lift: +93%. The 95% credible interval for that lift runs from −9% to +195%. The dashboard prints the chance as 96% and the interval as [−9.0%, 194.9%], and the banner says to consider rolling the grid out. Flagsmith reported no sample-ratio figure. The split on this table is 82 against 60. The exposure chart at 08:11 UTC labels the rail 82 (57%) and the grid 61 (43%). When the control is the unkeyed remainder, Flagsmith skips the sample-ratio check, so a missing figure is not a clean split.

![Flagsmith homepage scorecard, with the 96% banner, the interval, and the exposure chart](../../public/scorecards/homepage.jpg)

Every other metric on the same 82 and 60 people also failed the rule. Add to bag was 11 against 8 (chance 49%). Checkout started was 7 against 6 (chance 61%). Engaged visits were 24 against 26 (chance 92%). Revenue per visitor was $595 against $830 (chance 71%). Product views as a count were 29 against 40 (chance 89%). Each of those intervals includes zero. Orders as an occurrence were 2 against 6, and Flagsmith showed no interval because the rail had fewer than 5 orders.

The event log, through 12:00 IST, kept the visits that stayed: 25 on the rail, 16 of whom opened a piece, and 28 on the grid, 24 of whom did. Converters are close to the scorecard (16 and 24 against 17 and 24). The extra Flagsmith identities are exposures that did not remain as a kept visit, mostly on the rail, which pulls the rail rate down.

By 14:29 IST the same log had grown a little: 27 on the rail, 17 of whom opened a piece, and 28 on the grid, 24 of whom did. Store-wide there were 96 visitors, 18 countries, 53 cities and 119 sessions, with 72 product openings and 40 adds. Distinct people were 44 who opened a piece, 20 who added one, 14 who started checkout, and 9 who placed a demo order.

Fisher's exact test on the Flagsmith table (24 of 60 against 17 of 82) is p = 0.015. On the noon event-log table (24 of 28 against 16 of 25) it is p = 0.11. On the log at 14:29 IST (24 of 28 against 17 of 27) it is p = 0.068. The p-value sits beside the interval and does not change the rule.

## Decision

Inconclusive. Flagsmith computed this one. The chance is 96.3%, above the line where a rollout banner can appear, and the 95% interval runs from −9% to +195%, so it includes zero. The rule needs both. The grid does not ship. The rail stays. Experiment 790 was completed at 13:41 IST with `rollout_decision: control`. The production flag now serves `rail` with reason `STATIC`. QA experiment 789 was completed on the control at the same time. The QA simulation in D-021 is not part of this result.
