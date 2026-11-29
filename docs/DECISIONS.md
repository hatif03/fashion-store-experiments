# Decision log

Newest first. Each entry says what was decided, why, and what it rules out.

## 2026-11-29

**D-023. All five experiments ended on today's page.** Read at 13:36 IST on Sunday 29 November, about ninety minutes after the noon stop in D-022, and ended at 13:41 IST. The extra hour did not change the outcome. Production experiments 790, 854, 855, 856 and 857 were completed with `rollout_decision: control`. The QA copies 789 and 846 to 849 were completed the same way. Each production flag now serves its control with reason `STATIC`: `rail`, `choose`, `shown`, `silent`, `return`. A new visit is not enrolled. Preview links still show either version without enrolling, and the live site with no preview is the shipped store.

No variation cleared the rule. A version ships only above a 95% chance to beat control with the 95% interval clear of zero. Flagsmith uses two labels for a result that does not ship. **Inconclusive** is a computed result whose 95% interval still crosses zero. A chance above 95% can raise a rollout banner on that same row; the interval is the part that blocks the ship. **Collecting data** is the scorecard while either side has fewer than 50 identities, or fewer than 5 conversions on an occurrence metric. Flagsmith then shows no chance and no interval. The homepage is inconclusive. The other four are collecting data. Earlier notes called all five inconclusive. That word belongs to the homepage only.

EXP-001 is the one that came close. On `product_viewed`, the rail had 17 of 82 (20.7%) and the grid had 24 of 60 (40.0%). Chance the grid wins: 96.3%. Relative lift +93%, and the 95% interval runs from −9% to +195%, so it includes zero. The dashboard prints that chance as 96% and that interval as [−9.0%, 194.9%], and its banner says to consider rolling the grid out. The grid does not ship. The exposure chart on the same page, stamped 08:11 UTC, labels the rail 82 (57%) and the grid 61 (43%). That is 143 people. The analysis table five minutes earlier is the decision, and it counts 60 on the grid, 142 enrolled. One extra grid exposure on the chart does not move the interval off zero. Flagsmith reported no sample-ratio figure; the control is the unkeyed remainder, so that check is skipped, and 82 against 60 is not a clean split. The event log through noon kept 25 rail visits (16 opened a piece) and 28 grid visits (24 opened). By 14:29 IST the log showed 27 rail visits (17 opened a piece) and 28 grid visits (24 opened), across 96 visitors, 119 sessions, 72 product openings and 40 adds. Fisher's exact test is p = 0.015 on the Flagsmith table, p = 0.11 on the noon log, and p = 0.068 on the later log. The p-value does not override the interval. Every secondary metric's interval also included zero, or the rail had fewer than 5 orders and Flagsmith showed none.

EXP-002: choose 5 adds of 22, suggested 6 of 20. No decision. Event log 5 of 19 against 6 of 15, Fisher's p = 0.47. Choose stays.

EXP-003: shown 35 product views across 24 people (mean 1.46), hidden 21 across 18 (mean 1.17). No decision. The direction matches the hypothesis and the sample cannot confirm it. Event log means 1.74 against 1.40, Mann–Whitney p = 0.45. The block stays.

EXP-004: silent 0 messages of 9, speaks 5 of 14. No decision. The silent side is under 5 messages, which the pre-registration required on both sides before a winner could be called. Event log 0 of 8 against 5 of 13, Fisher's p = 0.11. The button stays quiet.

EXP-005: return 1 add of 5, adds 1 of 2. No decision, as the pre-registration expected for a phone-only bar. Event log 1 of 4 against 1 of 2, Fisher's p = 1. The bar still scrolls back.

The disclosed QA simulation in D-021 is not part of any of these results. Demo orders are intent: the showroom charges nothing.

## 2026-11-28

**D-022. All five experiments end at 12:00 IST on Sunday 29 November.** Decided at 20:58 IST on Saturday 28 November, before EXP-001's registered hard stop of 22:00 IST that night. That stop would have ended the homepage test within the hour. EXP-002 to EXP-005 were due to be read at 14:00 IST on Sunday. One stop at Sunday noon leaves Saturday night and Sunday morning for real visits, and leaves the hours until the 20:00 IST submission deadline for the write-up. The scorecard at 20:43 IST had already been read: 44 grid exposures and 70 rail exposures, 18 and 14 product views, chance-to-win blank, sample-ratio figure blank. That snapshot does not decide the experiment. No version of any experiment ships from a read taken before Sunday noon. Hypotheses, splits and deciding metrics are unchanged. Flagsmith has no end clock, so the experiments keep running until they are stopped at that time.

## 2026-11-27

**D-021. A disclosed QA simulation, and a production flag check that recorded no exposures.** On the afternoon of 27 November, before any public post, 40 scripted identities (`qa-sim-000` to `qa-sim-039`) ran through the QA Flagsmith environment only. All 40 were exposed to the homepage (21 rail, 19 grid). Twenty opened a product and were exposed to the size and companion flags. Ten of those reached the associate greeting, and seven reached the phone buy bar. The events were `page_viewed`, `product_viewed`, `piece_added` and `associate_message_sent`, at fixed rates, with traits `utm_source=qa-sim`, `utm_medium=script` and `utm_campaign=disclosed`. The QA warehouse received them (271 events, last at 14:41 IST). Those numbers are scripted. They are not an experiment result, and they are not cited in the write-up as one. Production received no exposures and no conversions from this run. Its warehouse stayed at 27 events, last at 14:23 IST, which is before the run. A separate read of 20 production identities (`healthcheck-no-exposure-0` to `healthcheck-no-exposure-19`) asked only for flag values: all five flags were enabled and inside the running experiment, and both variants came back. That read does not enter the scorecard.

**D-020. Informational funnel metrics, and the visit context on every event.** Added on the afternoon of 27 November, after all five experiments had started. The splits, hypotheses and deciding metrics are unchanged. Production metrics 1212 to 1217 cover `bag_opened`, `size_guide_opened`, `checkout_step_completed`, `shop_filtered`, `pairing_clicked` and `associate_opened`. Each metric's own direction is informational, so it is not a winner. They are attached to the running experiments so a product manager sees them on the scorecard. `pairing_clicked` stays a render check on EXP-003. Each identity also carries `language` and `timezone`, and every event carries the page plus the variants already seen. Flagsmith cannot filter a result by those traits. `/live` shows all five arms from the event log, and still shows source and device.

**D-019. EXP-002 to EXP-005 started in production at 05:32 IST on Friday 27 November.** The code was already on https://stillform-sepia.vercel.app. Experiments 854, 855, 856 and 857. The homepage hero was not changed. Public posts come after this start.

**D-018. EXP-002 to EXP-005 are built.** Each flag enrolls only where its feature is on screen: the product page for a suggested size, the companion block, the associate after 8 seconds, and the phone buy bar when it appears. The homepage hero is unchanged. QA experiments 846 to 849 are running. Reviewers use `?preview.<flag>=<value>` with `?internal=1`.

**D-017. A fifth experiment, on what gets a piece into the bag.** The phone buy bar. Today it only scrolls back to the sizes. The variation adds the size the visitor already chose. Deciding metric `piece_added`. It is in [`experiments/FOUR-EXPERIMENTS.md`](experiments/FOUR-EXPERIMENTS.md) as EXP-005. Phones who scroll the panel away are the whole sample, so it may not reach 50 per version. No winner is called from a smaller log.

**D-016. Four experiments, one feature each.** D-001's one-at-a-time rule is retired. Flagsmith allows one running experiment per flag, so four flags can run together. The set, the deciding metric for each, and the ones we refused are in [`experiments/FOUR-EXPERIMENTS.md`](experiments/FOUR-EXPERIMENTS.md). EXP-001 stays as registered. The other three are not built yet. They ship once, before public posts, and they do not change the homepage hero.

**D-015. EXP-001 started at 04:22 IST on Friday 27 November, ahead of the 19:00 target.** The showroom was deployed and a real visit had already arrived in the event log with a city, so waiting until evening would only have shortened the run. The hypothesis, split, metrics, decision rule and stopping rule are unchanged. The hard stop stays 22:00 IST on Saturday 28 November. The browser that opened the site before the start is excluded; see the experiment file.

**D-014. A hidden live page shows the real event data.** `/live`, linked from the © line in the footer, shows visitors, countries, cities on an animated world map, the funnel, the rail-vs-grid split, a live feed and traffic sources. It polls every 15 seconds and shows production data only. It gives judges and visitors a way to see the data is real without a Flagsmith login. It isn't linked from the navigation, so it doesn't pull homepage visitors away mid-experiment.

**D-013. We keep our own event log next to Flagsmith.** Flagsmith reads events only for exposed identities inside an experiment, and has no map or store-wide funnel. Each event also goes to a Supabase table through `/api/track`, with country and city from Vercel's headers. Coordinates are rounded to about 10 km, the IP address is never read, and the table can only be reached through two functions, one that inserts and one that returns aggregates. Flagsmith stays the source of truth for the experiment result; the log supports the cross-check and the live page. A free Supabase project was created for it.

**D-012. Our own browsers are excluded with `?internal=1`.** An internal browser never contacts Flagsmith and sends nothing to the event log, so our clicks can't reach production results. `?internal=0` clears it. Headless browsers and scripts are also dropped by the event log.

**D-011. The homepage waits at most 2.5 seconds for its version.** A neutral placeholder shows until flags arrive. On timeout the visitor sees the rail with no exposure recorded, and stays on the rail for the visit. Showing the rail and then switching would flash a version the visitor wasn't assigned to, and recording an exposure for a version they never saw would bias the result.

**D-010. Exposure goes through `getExperimentFlag`, called only on the homepage.** It records an exposure only for identities enrolled in a running experiment, so visitors who never see the homepage are not counted. Flag values elsewhere are read with analytics off. Flagsmith's docs also describe a React `useExperiment` hook; calling the SDK directly keeps the timeout and preview logic in one place.

**D-009. Every product view counts once per product per visit.** Re-opening the same piece in a visit doesn't inflate `product_viewed`, so its count metric measures how many different pieces a visitor looked at.

**D-008. Traffic comes from real posts with UTM links to the homepage.** Channels and timing are in [`HACKATHON-PLAN.md`](HACKATHON-PLAN.md#traffic). Scripted traffic is a disclosed backup that runs only in its own Flagsmith environment, so production results stay real.

**D-007. QA runs in a separate Flagsmith environment.** Experiments are scoped to an environment, so our test clicks cannot reach production results.

**D-006. The store is frozen while an experiment runs.** Only bug fixes ship, each logged with a timestamp in the experiment file. Features and catalogue land before launch.

**D-005. The catalogue grows by about 12 pieces and 4 colourways, including womenswear.** Images are AI-generated with our own cut-outs as references, front view only, tagged `origin: "generated"`. Stock sites gave inconsistent images or unclear licences, and fashion datasets are non-commercial. A wider range and price ladder gives more varied visitors more to engage with.

**D-004. The showroom gets a demo checkout: no payment, no personal details.** Strangers would not place real cash-on-delivery orders with a demo store, and a real checkout means collecting names and addresses. A no-cost checkout lets visitors go through the whole funnel, which gives checkout, step drop-off, conversion and order-value metrics. The cost: demo orders measure intent, and the write-up says so.

**D-003. A metric's expected direction is the way that counts as good.** The earlier plan set `piece_added` to `decrease`, which would have made Flagsmith report a grid that lost add-to-bags as winning. All goal metrics here are `increase`; the hypothesis says which version we expect to win.

**D-002. EXP-001 stays rail vs grid, with `product_viewed` as the primary metric.** With a few hundred visitors per version, add-to-bag (about 10% of visitors) can only reveal changes of 40–70%. Opening a product (about 30–50%) can reveal 15–28%. Add-to-bag, checkout and orders become secondary metrics. The 10% threshold in the earlier plan is dropped as undetectable.

**D-001. Track 1, one experiment at a time.** The next experiment starts only after the previous one has ended and its decision is recorded. EXP-001 gets a stopping rule (minimum 24 hours, hard stop Saturday 22:00 IST) so a second experiment fits before Sunday.
