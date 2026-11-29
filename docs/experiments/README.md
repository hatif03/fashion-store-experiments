# Experiments

Every experiment on STILLFORM runs on Flagsmith Experimentation: a multivariate flag holds the versions, the app records exposures and events with one visitor id, and Flagsmith's Bayesian engine reports lift, a 95% credible interval and the chance each version beats control.

## Rules

1. **Five features, five flags.** The set is [FOUR-EXPERIMENTS.md](FOUR-EXPERIMENTS.md). All five have ended (D-023). They ran together, none of them changed the homepage hero, and a flag had only one experiment at a time.
2. **Pre-register.** Hypothesis, primary metric and direction, secondary metrics, split, run window, stopping rule and decision rule are written here before the experiment starts. They do not change after.
3. **Direction means "good".** In Flagsmith, a metric's expected direction is the way that counts as better. More product views is `increase`. The hypothesis is where we say which version we expect to win.
4. **Decision rule.** A treatment ships only if its chance to beat control is above 95% and its credible interval does not cross zero. Below 5%, control is confirmed. Flagsmith calls a computed result inconclusive when the interval still crosses zero, including when the chance is already above 95% and a rollout banner can appear. It says collecting data, and shows no chance and no interval, while either side has fewer than 50 identities or fewer than 5 conversions. In both states the control stays.
5. **Trust checks first.** No result is read until every version has 50 identities and 5 conversions. A sample ratio mismatch warning means the numbers are not a result; investigate first.
6. **Freeze.** EXP-002, EXP-003, EXP-004 and EXP-005 ship once, before public posts, without changing the homepage hero. After that, only bug fixes, each logged with a timestamp in the experiment file.
7. **QA is separate.** We test in the QA environment. Our own clicks never reach production results.
8. **Real traffic.** Scripted traffic, if ever used, runs in its own environment and is disclosed. Conversion events are never posted by hand.
9. **Roll out on the same flag.** End the experiment, then set the winning value on the flag.
10. **Cross-check.** Each result is re-checked on the same counts. An occurrence metric uses Fisher's exact test on the 2×2 table of exposed visitors and converters. The pieces-per-visitor count uses a Mann–Whitney test. The p-value sits beside Flagsmith's interval and does not change the decision rule.
11. **Informational metrics.** Funnel events may be attached after the start. Their metric direction is informational, so they show on the scorecard and do not ship a winner. The deciding metric, the split and the hypothesis stay as registered.

## Index

| Id | Question | Status | Result |
| --- | --- | --- | --- |
| [EXP-001](EXP-001-homepage-merchandising.md) | Does the interactive rail get more visitors into products than a static grid? | Ended 13:41 IST, 29 Nov | Inconclusive. Rail stays. Chance 96.3%, interval crossed zero |
| [EXP-002](EXP-002-suggested-size.md) | Does a suggested size get more pieces into the bag? | Ended (854) | Collecting data. Choose stays. 22 and 20 people |
| [EXP-003](EXP-003-complete-the-look.md) | Does Complete the look get people to open more pieces? | Ended (855) | Collecting data. The block stays. 24 and 18 people |
| [EXP-004](EXP-004-associate-greeting.md) | Does the associate starting the conversation get more replies? | Ended (856) | Collecting data. Silent stays. 9 and 14 people |
| [EXP-005](EXP-005-buy-bar.md) | On a phone, does a buy bar that adds the chosen size get more pieces into the bag? | Ended (857) | Collecting data. The bar still scrolls back. 5 and 2 people |
