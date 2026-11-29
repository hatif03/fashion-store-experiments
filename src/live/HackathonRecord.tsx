import { Link } from "react-router";
import { sourceLabel, trafficShots } from "./traffic";
import { useSummary } from "./useSummary";

interface Arm {
  key: string;
  name: string;
  href: string;
}

interface ExperimentRecord {
  id: string;
  title: string;
  question: string;
  flag: string;
  control: Arm;
  variation: Arm;
  /** What the live log counts on each side. */
  field: "viewers" | "views" | "adders" | "repliers";
  counted: string;
  mean?: boolean;
  shipped: string;
  decision: string;
  note?: string;
  scorecard: string;
  scorecardAlt: string;
}

const EXPERIMENTS: ExperimentRecord[] = [
  {
    id: "EXP-001",
    title: "The homepage",
    question: "Does the interactive rail get more people to open a piece than the same ten pieces, in the same order, as a grid?",
    flag: "homepage_merchandising",
    control: { key: "rail", name: "The rail", href: "/?internal=1&preview=rail" },
    variation: { key: "grid", name: "The grid", href: "/?internal=1&preview=grid" },
    field: "viewers",
    counted: "opened a piece",
    shipped: "The rail stayed.",
    decision: "Flagsmith calls this inconclusive. It counted 17 of 82 people on the rail and 24 of 60 on the grid. The chance the grid was ahead was 96.3%, which the dashboard rounds to 96% and offers as a rollout. The interval on that table is −9.0% to 194.9%, so it includes zero, and the rail stayed. The exposure chart labels the rail 82 (57%) and the grid 61 (43%).",
    scorecard: "/scorecards/homepage.jpg",
    scorecardAlt: "Flagsmith homepage scorecard. The banner says 96% and suggests rolling out the grid. The interval runs from −9.0% to 194.9%. The exposure chart shows 82 against 61.",
  },
  {
    id: "EXP-002",
    title: "A suggested size",
    question: "Does starting on a middle in-stock size, labelled as a suggestion, get more pieces into the bag?",
    flag: "size_suggestion",
    control: { key: "choose", name: "Choose a size", href: "/products/heavyweight-tee?internal=1&preview.size_suggestion=choose" },
    variation: { key: "suggested", name: "A suggestion", href: "/products/heavyweight-tee?internal=1&preview.size_suggestion=suggested" },
    field: "adders",
    counted: "added the piece",
    shipped: "Choose your own size stayed.",
    decision: "Flagsmith says collecting data. It counted 5 adds out of 22 people who chose their own size, and 6 out of 20 who started on a suggestion. Both sides were under 50 people, so it showed no chance and no interval. The exposure chart is 22 (52%) and 20 (48%).",
    scorecard: "/scorecards/suggested-size.jpg",
    scorecardAlt: "Flagsmith scorecard for the suggested size, still collecting data, with 22 and 20 exposures.",
  },
  {
    id: "EXP-003",
    title: "Complete the look",
    question: "Does the row of pieces to wear with this one get people to open more pieces? Hiding it was expected to lose.",
    flag: "complete_the_look",
    control: { key: "shown", name: "Shown", href: "/products/heavyweight-tee?internal=1&preview.complete_the_look=shown" },
    variation: { key: "hidden", name: "Removed", href: "/products/heavyweight-tee?internal=1&preview.complete_the_look=hidden" },
    field: "views",
    counted: "pieces opened",
    mean: true,
    shipped: "The block stayed.",
    decision: "Flagsmith says collecting data. Shown opened 35 pieces across 24 people. Hidden opened 21 across 18. That is the direction the hypothesis expected. Both sides were under 50 people, so it showed no chance and no interval, and the block stayed. The exposure chart is 24 (57%) and 18 (43%).",
    scorecard: "/scorecards/complete-the-look.jpg",
    scorecardAlt: "Flagsmith scorecard for Complete the look, still collecting data, with 24 and 18 exposures.",
  },
  {
    id: "EXP-004",
    title: "The associate",
    question: "If the associate speaks first, after 8 seconds on a product page, do more people send a message?",
    flag: "associate_greeting",
    control: { key: "silent", name: "Silent", href: "/products/heavyweight-tee?internal=1&preview.associate_greeting=silent" },
    variation: { key: "speaks", name: "Speaks first", href: "/products/heavyweight-tee?internal=1&preview.associate_greeting=speaks" },
    field: "repliers",
    counted: "sent a message",
    shipped: "The associate stays quiet.",
    decision: "Flagsmith says collecting data. Silent sent no messages out of 9 people. Speaks sent 5 out of 14. Under 50 people a side, and under 5 messages on the silent side, so it showed no chance and no interval. The exposure chart is 9 (39%) and 14 (61%).",
    scorecard: "/scorecards/associate.jpg",
    scorecardAlt: "Flagsmith scorecard for the associate, still collecting data, with 9 and 14 exposures.",
    note: "A preview opens at once. On the store, the line waits 8 seconds, and only on the first product page of a visit.",
  },
  {
    id: "EXP-005",
    title: "The phone bar",
    question: "On a phone, once the sizes have scrolled away, does a bar that adds the size already chosen get more pieces into the bag?",
    flag: "buy_bar",
    control: { key: "return", name: "Scrolls back", href: "/products/heavyweight-tee?internal=1&preview.buy_bar=return" },
    variation: { key: "adds", name: "Adds the size", href: "/products/heavyweight-tee?internal=1&preview.buy_bar=adds" },
    field: "adders",
    counted: "added the piece",
    shipped: "The bar still scrolls back.",
    decision: "Flagsmith says collecting data. The bar that scrolls back added 1 piece out of 5 people. The bar that adds added 1 out of 2. Both sides were far under 50 people, so it showed no chance and no interval. The exposure chart is 5 (71%) and 2 (29%).",
    scorecard: "/scorecards/buy-bar.jpg",
    scorecardAlt: "Flagsmith scorecard for the phone bar, still collecting data, with 5 and 2 exposures.",
    note: "The bar appears on a narrow window, after the purchase panel has scrolled away. It never invents a size.",
  },
];

function countLabel(value: number, visitors: number, counted: string, asMean: boolean): string {
  if (!visitors && !value) return "No one in this log yet";
  if (asMean) {
    const average = visitors ? (value / visitors).toFixed(2) : "0";
    return `${visitors} people · ${value} ${counted} · ${average} each`;
  }
  return `${visitors} people · ${value} ${counted}`;
}

export function HackathonRecord() {
  const { summary } = useSummary(null);
  const sources = summary?.sources ?? [];

  return (
    <div className="mt-16 border-t border-border pt-14">
      <section id="result" className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="label text-muted-foreground">Toggle Wars · 27–29 November 2026</p>
          <h2 className="type-wide mt-4 text-balance text-[clamp(2rem,4vw,3.5rem)] font-extralight leading-[0.98] tracking-[-0.03em]">What the five tests decided.</h2>
        </div>
        <div className="max-w-[52ch] self-end text-[14px] leading-relaxed text-muted-foreground md:col-span-5">
          <p>
            Five decisions a shop usually ships by taste each sat behind one Flagsmith flag. Today's page was the control. One change was the variation. Everyone who reached that part of the page was split evenly. A version shipped only when its chance to beat today's page was above 95% and the 95% interval was clear of zero.
          </p>
          <p className="mt-3">
            Flagsmith has two labels for a result that does not ship. Inconclusive means it computed a chance and the 95% interval still crosses zero. That is the homepage: 96.3%, with the interval running through zero, so the rollout banner was not enough. Collecting data means a side is under 50 people, or under 5 conversions, and Flagsmith shows no chance and no interval. That is the other four. The tests ended at 13:41 IST on Sunday 29 November. The store is today's page. Both versions of each flag are still open. These links mark the browser internal, so a look stays out of the log.
          </p>
          <p className="mt-4">
            <Link to="/?internal=1" className="link-draw text-foreground">
              Open the shipped store
            </Link>
          </p>
        </div>
      </section>

      <div className="mt-10">
        {EXPERIMENTS.map((experiment) => {
          const arm = (key: string) => summary?.experiments?.find((entry) => entry.flag === experiment.flag && entry.variant === key);
          return (
            <article key={experiment.id} className="grid gap-6 border-t border-border py-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="label text-muted-foreground">{experiment.id}</p>
                <h3 className="mt-2 text-[22px] font-light tracking-[-0.02em]">{experiment.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{experiment.question}</p>
              </div>
              <div className="grid gap-px bg-border sm:grid-cols-2 lg:col-span-4">
                {[experiment.control, experiment.variation].map((version) => {
                  const row = summary ? arm(version.key) : undefined;
                  const shipped = version.key === experiment.control.key;
                  return (
                    <div key={version.key} className="flex flex-col gap-3 bg-background p-4">
                      <div className="flex items-baseline justify-between gap-3">
                        <p className="text-[15px]">{version.name}</p>
                        {shipped && <span className="label text-[#e8c27a]">Shipped</span>}
                      </div>
                      <p className="text-[13px] leading-relaxed text-muted-foreground">{summary ? countLabel(row?.[experiment.field] ?? 0, row?.visitors ?? 0, experiment.counted, Boolean(experiment.mean)) : "Reading the log"}</p>
                      <Link to={version.href} className="label link-draw mt-auto self-start py-1 text-foreground">
                        Open this version
                      </Link>
                    </div>
                  );
                })}
              </div>
              <div className="lg:col-span-4">
                <p className="text-[15px]">{experiment.shipped}</p>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{experiment.decision}</p>
                <p className="mt-3 text-[12px] leading-relaxed text-muted-foreground">Those counts are this log, and they keep moving. The decision is the Flagsmith read, which is fixed.</p>
                {experiment.note && <p className="mt-3 text-[12px] leading-relaxed text-muted-foreground">{experiment.note}</p>}
              </div>
              <figure className="lg:col-span-12">
                <img src={experiment.scorecard} alt={experiment.scorecardAlt} className="w-full border border-border" />
              </figure>
            </article>
          );
        })}
      </div>

      <section className="mt-4 border-t border-border pt-12" aria-labelledby="arrived-title">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="label text-muted-foreground">The visitors</p>
            <h2 id="arrived-title" className="type-wide mt-4 text-balance text-[clamp(1.8rem,3vw,2.75rem)] font-extralight leading-[1] tracking-[-0.03em]">How people found the store.</h2>
          </div>
          <div className="max-w-[52ch] text-[14px] leading-relaxed text-muted-foreground md:col-span-7">
            <p>
              The visits are from people who opened a post, a Discord chat, a Reddit thread, or a message. Every public link pointed at the homepage, so a visit could enter the homepage test, and the posts did not say which version someone would see. The source below is the link they opened. A separate run of 40 scripted identities stayed in a test environment and is not in these numbers. The team's own browser is marked internal and is left out.
            </p>
          </div>
        </div>
        {sources.length > 0 && (
          <ul className="mt-8 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {sources.map((entry) => (
              <li key={entry.source} className="flex items-baseline justify-between gap-4 bg-background px-4 py-3 text-[14px]">
                <span>{sourceLabel(entry.source)}</span>
                <span className="tabular text-muted-foreground">{entry.visitors}</span>
              </li>
            ))}
          </ul>
        )}
        {trafficShots.length > 0 && (
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trafficShots.map((shot) => (
              <li key={shot.src}>
                <figure>
                  <img src={shot.src} alt={shot.alt} className="w-full border border-border" />
                  <figcaption className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{shot.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
