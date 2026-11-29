# Submission checklist

Toggle Wars, Track 1. The form is https://www.wemakedevs.org/hackathons/flagsmith/submit. Submissions close at **20:00 IST on Sunday 29 November 2026**.

The experiments are ended. All five were read at 13:36 IST and completed at 13:41 IST on the control (D-023). The live site is the shipped store. The README has a separate link for every version.

## Already done

- [x] Refresh the five production scorecards. Experiments 790, 854, 855, 856, 857. Read at 13:36 IST.
- [x] Record identities, the deciding metric, the chance, the interval, and the sample-ratio figure. Written in each experiment file and in D-023.
- [x] Cross-check. Fisher's exact test for the occurrence metrics, Mann–Whitney for pieces viewed per visitor. The p-value did not change the rule.
- [x] End each experiment in Flagsmith, production and QA, with `rollout_decision: control`.
- [x] Confirm the flags serve the control. `homepage_merchandising` is `rail`, `size_suggestion` is `choose`, `complete_the_look` is `shown`, `associate_greeting` is `silent`, `buy_bar` is `return`. Each came back `STATIC`.
- [x] Write the result in the README, the experiment files, `docs/DECISIONS.md` and `CHANGELOG.md`.

## Before 20:00 IST, the form

Enter **Track 1 only**. Leave Track 2, Track 3, and Track 4 blank.

### Project details

- [ ] **Title.** STILLFORM
- [ ] **Track.** Track 1, Test Something Real.
- [ ] **Demo video.** Under 3 minutes, on YouTube or Loom, public or unlisted. The silent cut is `recordings/stillform-judges.mp4` (2:54). It was recorded with `?internal=1`. It holds on every version, then the live log after the numbers have loaded, then each decision. Read `docs/DEMO-SCRIPT.md` over it in your own voice, then upload that. The line to land is: the grid's chance was 96.3% and the interval crossed zero, so the rail stayed. This is what the project is opened by.
- [ ] **GitHub.** https://github.com/hatif03/fashion-store-experiments — public. The README has to be on `main` before a judge opens it. The write-up is local until it is pushed.
- [ ] **Live demo.** https://stillform-sepia.vercel.app
- [ ] **What you built.** Paste the paragraph below.
- [ ] **Parts of Flagsmith.** Feature flags, Experimentation, Flagsmith CLI, Flagsmith API, Flagsmith Cloud.

What you built:

> A demo clothing store whose page decisions each sat behind a Flagsmith flag: the homepage rail against a grid, a suggested size, Complete the look, the associate's greeting, and the phone buy bar. A shop usually ships those pages by taste. These were split evenly against today's page, on real visits, and decided on the early action each page exists to cause. Flagsmith called the homepage inconclusive: a 96.3% chance whose interval still crossed zero, so that chance did not ship the grid. The other four were still collecting data, under 50 people a side, so the scorecard showed no figure. The live store is today's page, and both versions of every flag stay open on the preview links in the README.

### Track 1

- [ ] **Walk-through.** Paste the text below.
- [ ] **Screenshots.** Up to three images, 5 MB each, JPG, PNG, WebP, GIF or AVIF. Upload `public/scorecards/homepage.jpg` first. It shows the 96% rollout banner and the interval [−9.0%, 194.9%], and the exposure chart at 82 (57%) against 61 (43%). If the field takes more, add `public/scorecards/suggested-size.jpg` (collecting data, 22 and 20) and `public/scorecards/buy-bar.jpg` (collecting data, 5 and 2). All five are in the README.

Walk-through:

> STILLFORM is a demo clothing store. Five decisions a shop usually ships by taste each sat behind one Flagsmith flag, against today's page, split 50/50, on real visits from Friday 27 November to Sunday 29 November 2026.
>
> The store we are shipping is today's page on every flag: the interactive rail, no size pre-selected, Complete the look on the page, the associate silent, and the phone bar scrolling back to the sizes. Open https://stillform-sepia.vercel.app/?internal=1 . Both versions of each flag are still available from the preview links in the README. Those links do not enroll a reviewer.
>
> The homepage is the experiment to judge. Hypothesis: the interactive rail gets more visitors to open a piece than the same ten pieces as a grid. Deciding event: product_viewed, once per product per visit. At 13:36 IST Flagsmith had 82 rail exposures with 17 product views (21%) and 60 grid exposures with 24 (40%). Chance the grid beats the rail: 96.3%. The 95% interval for the relative lift runs from −9% to +195%, so it includes zero. Flagsmith calls that interval inconclusive. A chance above 95% can also raise its rollout banner. The rule, written before the traffic, needs the chance and an interval clear of zero. The grid does not ship. Fisher's exact test is p = 0.015 on that exposure table. The event log through noon kept 25 rail visits (16 opened a piece) and 28 grid visits (24 opened), p = 0.11. By 14:29 IST the log showed 27 rail visits (17 opened a piece) and 28 grid visits (24 opened), p = 0.068, across 96 visitors. Flagsmith reported no sample-ratio figure. The exposure chart on that dashboard labels the rail 82 (57%) and the grid 61 (43%). The analysis table is 60 on the grid, and that table is the decision. The rail stays.
>
> The other four are a different Flagsmith state: Collecting data. Under 50 people a side, or under 5 conversions, the scorecard shows no chance and no interval. That is a withhold, and it is the floor working. A suggested size was 5 adds of 22 against 6 of 20. Hiding Complete the look was 35 product views across 24 people against 21 across 18, which is the direction we expected and not a confirmed loss. The associate speaking first was 0 messages of 9 against 5 of 14, and the silent side is under the floor of 5 messages. The phone bar was 1 add of 5 against 1 of 2. Today's behaviour stays on each flag.
>
> A scripted run of 40 identities was disclosed and ran in QA only. It is not this result. Demo orders are intent: checkout charges nothing.

### Feedback

- [ ] Paste the note below.

> What worked was one flag per decision, and a rule written down before anyone looked: ship only above 95% with the interval clear of zero. The CLI and the API created the experiments, read the scorecards, and ended them on the same flags.
>
> What got in the way: four of the five tests never reached 50 people a side, so Flagsmith left them on Collecting data. On the homepage, Flagsmith counted many more exposures than the visits the event log kept, mostly on the rail, and a 96.3% chance still sat on an interval that crossed zero. That interval is the inconclusive result. The rule held, and the rail stayed.
>
> Next I would want the exposure split and the event-log split on the same scorecard, and a sample-ratio check when the control is the unkeyed remainder. Flagsmith skipped that check here, and the homepage split was 82 against 60.

### After submit

- [ ] Star the Flagsmith repository if you want the AirPods draw. It is separate from the project prize.
