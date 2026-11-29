# Changelog

Every change to the store, newest first. Experiment runs and decisions are in `docs/experiments/` and `docs/DECISIONS.md`.

## 2026-11-29

- Recut the silent judge film at `recordings/stillform-judges.mp4` to 2:54, inside the three-minute limit. It holds on each version: the rail taken down, the grid, the refused add, the suggested size, Complete the look shown and hidden, the associate silent and speaking, and both phone bars. The live page waits until the visitor counts and the map have loaded before it scrolls. The voiceover is `docs/DEMO-SCRIPT.md`. Recorded with `?internal=1`. It still needs a public YouTube or Loom link.
- Added the five Flagsmith dashboards. The exposure charts, at 13:41 IST, label the homepage 82 (57%) and 61 (43%). The analysis table five minutes earlier is still the decision: 82 and 60, interval [−9.0%, 194.9%]. The other four charts are 22/20, 24/18, 9/14 and 5/2.
- Named Flagsmith's two result labels wherever a result is stated. Inconclusive is the homepage: a 96.3% chance whose interval still crosses zero. Collecting data is the other four, which were under 50 people a side, so the scorecard showed no figure. Today's page stays in both cases.
- Added the posts and chats that brought people to the store. Cropped screenshots of X, Reddit, Discord and WhatsApp sit in the README and on the live page, under how the visits arrived. The WhatsApp crop is the outgoing message only.
- The live page now tells the five results: what was tested, what Flagsmith decided, which version shipped, and where the visits came from. Both versions of each flag stay open from that page.
- Refreshed the visit log after the close. Distinct visitors are still 96. The homepage log now has 27 rail visits, 17 of whom opened a piece, beside 28 grid visits, 24 of whom did. The live page says the tests have ended.
- Rebuilt the share card after the experiments ended. It shows the five decisions and the event log at 13:57 IST: 96 visitors, 18 countries, 53 cities.
- Ended all five experiments at 13:41 IST. None of the variations cleared the rule, so each flag was set back to today's page: the rail, choose your size, Complete the look shown, the associate silent, and the phone bar scrolling back. The README now leads with the shipped store and a link to each version. See D-023.
- Described the five Flagsmith experiments, and the problem they answer, in the README, with the visit card from 00:48 IST.

## 2026-11-28

- Moved the end of all five experiments to 12:00 IST on Sunday 29 November, before EXP-001's registered 22:00 IST stop on Saturday. Hypotheses, splits and deciding metrics are unchanged. See D-022.
- Fixed three things visitors reported overnight. Add to bag now reads "Added" and ignores a second tap for a moment, so one tap is one piece. The associate greeting opens once per visit instead of on every piece, closes on the way to checkout, and keeps its question with the reply it belongs to. Pieces that never turn on hover have no back photograph; that is unchanged.

## 2026-11-27

- Ran a final check of the live showroom and a disclosed simulation of 40 identities in the QA Flagsmith environment only. Production experiments were left running and were not sent scripted events. See D-021.
- Started EXP-001 in production at 04:22 IST. The showroom is at https://stillform-sepia.vercel.app and the visitor map is at `/live`. The store is frozen until the experiment ends.
- Started EXP-002 to EXP-005 in production at 05:32 IST, Friday 27 November, after the code was deployed. Experiments 854, 855, 856 and 857. The homepage hero is unchanged.
- Removed the `AB-Testing-main` tutorial. The cross-check it was standing in for is now named in the experiment rules: Fisher's exact test for occurrence metrics, Mann–Whitney for pieces viewed per visitor.
- Attached six informational funnel metrics in Flagsmith and showed all five experiments on `/live`. The deciding metrics and the splits are unchanged.
- Fixed the Vercel functions, which crashed on Vercel because Node couldn't resolve the `@/` alias, extensionless imports or JSON imports. `npm run build:vercel` now bundles each function from `server/` into `.vercel/output`.
- Deployed the showroom to Vercel at https://stillform-sepia.vercel.app.
- Fixed `npm run preflight -- --demo` on Windows, where it couldn't start the build.
- On phones, the associate's button moves up while the product page's buy bar shows, so it no longer covers "Choose a size".
- Updated the end-to-end tests for the ten-piece rail and the demo checkout. Test runs never contact Flagsmith or the event log.
- Added the hidden live page at `/live`, linked from the © line in the footer: visitors, countries and cities on an animated world map, the funnel, the rail-vs-grid split, a live feed, sources, devices, top pieces and visitors per hour. Production data only, refreshed every 15 seconds.
- Added the event log: `POST /api/track` writes each event with the visitor's country and city from Vercel's headers into a separate Supabase project; `GET /api/stats` returns aggregates for `/live`. No IP addresses are stored.
- Added the demo checkout to the showroom: delivery, payment preference and review, then a `DEMO-` order reference. Nothing is charged and no personal details are asked.
- Added the grid version of the homepage hero behind the `homepage_merchandising` flag, with a neutral placeholder while flags load. `?preview=grid` and `?preview=rail` show a version without enrolment.
- Added Flagsmith: one anonymous visitor id for flags and events, UTM and device traits, and the events in [`docs/METRICS.md`](docs/METRICS.md). `?internal=1` turns tracking off in our own browsers. The footer says the store runs anonymous tests.
- Added a sort to the shop (featured, newest, price), "Complete the look" pairings and a size guide on product pages.
- Added 12 pieces and 4 colourways, including womenswear, with generated images. The collection is now 20 pieces; the rail shows ten.
- Added the Toggle Wars plan, experiment process, EXP-001 pre-registration draft, experiment backlog, metrics and events, decision log and traffic log under `docs/`.
- Updated the `flagsmith-experiment` skill: `product_viewed` as EXP-001's primary metric, `increase` as the direction for goal metrics, experiments one at a time.
