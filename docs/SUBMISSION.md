# Submission checklist

Toggle Wars, Track 1. The form is https://www.wemakedevs.org/hackathons/flagsmith/submit. Submissions close at **20:00 IST on Sunday 29 November 2026**.

All five experiments stay open until **12:00 IST on Sunday 29 November** (D-022). Flagsmith has no end clock. Nothing is rolled out before that hour. The Saturday 20:43 IST scorecard had 44 people on the grid and 70 on the rail, and the chance-to-win was blank. That is not a winner.

## Tonight, while the test is open

- [ ] Post the card at `docs/share/stillform-share-card.jpg`. It is the event log at 00:48 IST on Sunday 29 November: a map of the visits, then 81 visitors, 36 who opened a piece, 17 who added one, 11 who started checkout, and 8 demo orders, across 13 countries and 43 cities.
- [ ] Put the channel link in the caption, not a second homepage link. The card already shows the bare address.
- [ ] Do not name the versions. Do not say which side is ahead.
- [ ] Open the live site only with `?internal=1`.
- [ ] Add a row to `docs/TRAFFIC.md` for each post.

| Place | Caption link |
| --- | --- |
| WeMakeDevs Discord | https://stillform-sepia.vercel.app/?utm_source=wemakedevs&utm_medium=chat&utm_campaign=togglewars |
| Flagsmith Discord | https://stillform-sepia.vercel.app/?utm_source=flagsmith&utm_medium=chat&utm_campaign=togglewars |
| X | https://stillform-sepia.vercel.app/?utm_source=x&utm_medium=post&utm_campaign=togglewars |
| LinkedIn | https://stillform-sepia.vercel.app/?utm_source=linkedin&utm_medium=post&utm_campaign=togglewars |
| A new place | `https://stillform-sepia.vercel.app/?utm_source=PLACE&utm_medium=post&utm_campaign=togglewars` |

A caption that can sit under the card:

> STILLFORM is a small demo clothing store, and an experiment on it is still open. Pull a piece down on the homepage. Checkout charges nothing. The page can differ slightly from someone else's. It closes to new results at 12:00 IST today.

## At 12:00 IST, read and ship

The hackathon's fourth step is to roll the winner out on the same flag. Shipping means ending the experiment and setting that flag to the version the decision rule keeps. A version ships only when its chance to beat control is above 95% and the 95% interval is clear of zero. Below 5%, the control is confirmed. In between, the result is inconclusive and today's behaviour stays. A guardrail that gets worse blocks a winner. A sample-ratio warning means the numbers are not a result.

- [ ] Refresh the five production scorecards. Experiments 790, 854, 855, 856, 857.
- [ ] For each one, record identities per version, the deciding metric, the chance to beat control, the interval, and whether a sample-ratio figure appeared.
- [ ] Cross-check the same counts. Occurrence metrics use Fisher's exact test. Pieces viewed per visitor uses a Mann–Whitney test. The p-value sits beside Flagsmith's interval and does not change the rule.
- [ ] End each experiment in Flagsmith.
- [ ] Set the flag to the version that stays. That is the rollout, including when the control stays.
- [ ] Write the result and the decision in each experiment file, in `docs/DECISIONS.md`, and in `CHANGELOG.md`.
- [ ] Save up to three screenshots of the Flagsmith results. JPG, PNG, WebP, GIF, or AVIF, 5 MB each. The form has one upload field for Track 1.

## Before 20:00 IST, the form

Enter **Track 1 only**. Leave Track 2, Track 3, and Track 4 blank.

### Project details

- [ ] **Title.** STILLFORM
- [ ] **Track.** Track 1, Test Something Real.
- [ ] **Demo video.** Under 3 minutes, on YouTube or Loom, public or unlisted. Show the store, one flag with two versions, an event landing, and the scorecard. Record it with `?internal=1` and the preview links in the README. This is what the project is opened by.
- [ ] **GitHub.** https://github.com/hatif03/fashion-store-experiments — public, and the README covers setup and how Flagsmith is used.
- [ ] **Live demo.** https://stillform-sepia.vercel.app
- [ ] **What you built.** A demo clothing store whose expensive page decisions are each behind a flag: the homepage rail, a suggested size, Complete the look, the associate's greeting, and the phone buy bar. The problem those tests answer is written in the reply of 29 November: a shop usually ships those pages by taste, and the pages are the ones closest to a purchase.
- [ ] **Parts of Flagsmith.** Feature flags, Experimentation, Flagsmith CLI, Flagsmith API, Flagsmith Cloud.

### Track 1

- [ ] **Walk-through.** Hypothesis, the two versions, the 50/50 split, the event that decides, and what the noon read showed. Say that a disclosed simulation of 40 identities ran in QA only (D-021) and is not the production result. Say that demo orders are intent, not charges.
- [ ] **Screenshots.** The Flagsmith scorecards from the noon read.

### Feedback

- [ ] What worked, what got in the way, and what you would want next. One honest note is enough: the scorecard stays blank under 50 people per side, and exposures in Flagsmith ran ahead of the visits the event log kept.

### After submit

- [ ] Star the Flagsmith repository if you want the AirPods draw. It is separate from the project prize.
