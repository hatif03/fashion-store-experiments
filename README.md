# STILLFORM

A luxury fashion store built around an interactive clothing rail: a storefront, a Supabase backend with real checkout (manual payment methods) and a protected dashboard for the store owner.

- **Set up your own store:** [`docs/SETUP.md`](docs/SETUP.md) (`npm run setup` guides you; about 20 minutes, no code changes)
- **Deploy your store, or the backend-free showroom:** [`docs/DEPLOY.md`](docs/DEPLOY.md)
- **How the backend works:** [`docs/BACKEND.md`](docs/BACKEND.md) (schema, security rules, functions, checkout protection)
- **Experiments (Toggle Wars):** the five tests have ended. What shipped, and how to open each version, is below. The plan, pre-registrations, results and decisions are in [`docs/HACKATHON-PLAN.md`](docs/HACKATHON-PLAN.md), [`docs/experiments/`](docs/experiments/), [`docs/METRICS.md`](docs/METRICS.md) and [`docs/DECISIONS.md`](docs/DECISIONS.md)
- **Screenshots:** [`docs/screenshots/`](docs/screenshots/) (storefront) and [`docs/screenshots/phase-2/`](docs/screenshots/phase-2/) (dashboard, checkout)

## The experiment

The public showroom is [stillform-sepia.vercel.app](https://stillform-sepia.vercel.app). Checkout there is a demo: nothing is charged and no personal details are asked. Five Flagsmith experiments ran on it from Friday 27 November and were ended at **13:41 IST on Sunday 29 November 2026**. The homepage came back inconclusive: a 96.3% chance whose interval still crossed zero. The other four were still collecting data, under 50 people a side. Each flag now serves today's page. The full numbers are in [D-023](docs/DECISIONS.md) and in each file under [`docs/experiments/`](docs/experiments/). The visit map is [stillform-sepia.vercel.app/live](https://stillform-sepia.vercel.app/live). That page carries the five results, the version that shipped, and where the visits came from.

![STILLFORM share card: the five tests ended on today's page, with the visit map as of 14:29 IST on 29 November 2026](docs/share/stillform-share-card.jpg)

The card is the close. Each flag stayed on today's page. On the homepage the grid opened a piece for 24 of 60 people and the rail for 17 of 82. The chance the grid was ahead was 96.3%, and the interval crossed zero, so the rail stayed. Under the map is the event log at 14:29 IST: 96 visitors, 18 countries, 53 cities and 119 sessions, then 44 people who opened a piece (72 openings), 20 who added one (40 adds), 14 who started checkout, and 9 demo orders. The homepage rows in that log are 27 rail visits, 17 of whom opened a piece, and 28 grid visits, 24 of whom did.

### What we are shipping

The store with no preview parameters is the version we are shipping. It is today's page on every flag: the interactive rail, no size pre-selected, Complete the look on the page, the associate silent, and the phone bar scrolling back to the sizes.

Open it with `?internal=1` so a review click stays out of the event log. The experiments are already ended, so a new visit is not enrolled.

Each version is still available on its own. A `preview` parameter shows that version in this browser and does not enroll anyone. The other flags stay on the shipped value, so one link changes one thing.

| What you are looking at | Link |
| --- | --- |
| **Shipped store** | https://stillform-sepia.vercel.app/?internal=1 |
| Homepage, the rail (shipped) | https://stillform-sepia.vercel.app/?internal=1&preview=rail |
| Homepage, the grid | https://stillform-sepia.vercel.app/?internal=1&preview=grid |
| Size, choose your own (shipped) | https://stillform-sepia.vercel.app/products/heavyweight-tee?internal=1&preview.size_suggestion=choose |
| Size, a suggestion | https://stillform-sepia.vercel.app/products/heavyweight-tee?internal=1&preview.size_suggestion=suggested |
| Complete the look, shown (shipped) | https://stillform-sepia.vercel.app/products/heavyweight-tee?internal=1&preview.complete_the_look=shown |
| Complete the look, removed | https://stillform-sepia.vercel.app/products/heavyweight-tee?internal=1&preview.complete_the_look=hidden |
| Associate, silent (shipped) | https://stillform-sepia.vercel.app/products/heavyweight-tee?internal=1&preview.associate_greeting=silent |
| Associate, speaks first | https://stillform-sepia.vercel.app/products/heavyweight-tee?internal=1&preview.associate_greeting=speaks |
| Phone bar, scrolls back (shipped) | https://stillform-sepia.vercel.app/products/heavyweight-tee?internal=1&preview.buy_bar=return |
| Phone bar, adds the chosen size | https://stillform-sepia.vercel.app/products/heavyweight-tee?internal=1&preview.buy_bar=adds |
| The visit map | https://stillform-sepia.vercel.app/live?internal=1 |

The associate preview opens at once. On the live store it waits 8 seconds, and only on a product page. The phone bar appears on a narrow window, once the purchase panel has scrolled away.

### The result

A variation ships only above a 95% chance to beat today's page, with the 95% interval clear of zero. Below 5%, today's page is confirmed. Flagsmith prints two different labels, and the table uses those words.

**Inconclusive** is a result Flagsmith has computed, whose 95% interval still crosses zero. The homepage is that result. The grid's chance is 96.3%, past the line where Flagsmith can recommend a rollout, and the interval for the lift runs from −9% to +195%. The rule written before the traffic needs the chance and the interval together. The interval includes zero, so the grid stays off the site.

**Collecting data** is the scorecard while either side has fewer than 50 people, or fewer than 5 conversions on an occurrence metric. Flagsmith then shows no chance and no interval. Size, Complete the look, the associate and the phone bar are in that state. Today's page stays because there is no decision to ship.

The scorecard below was refreshed at 13:36 IST, about ninety minutes after the registered noon stop. That extra time did not clear the homepage interval, and the other four were still collecting data. The experiments were ended at 13:41 IST with `rollout_decision: control`.

| | Deciding event | Flagsmith, control | Flagsmith, variation | What Flagsmith showed |
| --- | --- | --- | --- | --- |
| EXP-001 Homepage | Opened a piece | Rail 17 of 82 (21%) | Grid 24 of 60 (40%). Chance 96.3%. Interval for the relative lift −9% to +195% | Inconclusive. The chance can raise a rollout banner, and the interval crosses zero, so the grid stays off the site |
| EXP-002 Size | Added the piece | Choose 5 of 22 | Suggested 6 of 20 | Collecting data. 22 and 20 people. Choose stays |
| EXP-003 Complete the look | Pieces opened | Shown, 35 views across 24 people (1.46) | Hidden, 21 views across 18 people (1.17) | Collecting data. 24 and 18 people. The block stays |
| EXP-004 Associate | Sent a message | Silent, 0 of 9 | Speaks, 5 of 14 | Collecting data. 9 and 14 people, and the silent side is under 5 messages. The button stays quiet |
| EXP-005 Phone bar | Added the piece | Return, 1 of 5 | Adds, 1 of 2 | Collecting data. 5 and 2 people. The bar still scrolls back |

The screenshots are the production dashboards after the experiments were completed. Each exposure chart is stamped 08:11 UTC (13:41 IST). Its legend is the share of exposures. The results panel above the chart is the 13:36 IST read.

| | Control on the chart | Variation on the chart | Share |
| --- | --- | --- | --- |
| Homepage | 82 | grid 61 | 57% / 43% |
| Size | 22 | suggested 20 | 52% / 48% |
| Complete the look | 24 | hidden 18 | 57% / 43% |
| Associate | 9 | speaks 14 | 39% / 61% |
| Phone bar | 5 | adds 2 | 71% / 29% |

82 and 61 are 143 people. The analysis table five minutes earlier, which is the decision, counted 60 on the grid and 142 enrolled. The dashboard prints the chance as 96% and the interval as [−9.0%, 194.9%]. The green banner says to consider rolling the grid out. The interval includes zero, so the rail stayed, and the same page says the control was rolled out to everyone. None of the five splits is even. Flagsmith reported no sample-ratio figure, because the control is the unkeyed remainder.

![Flagsmith homepage scorecard: a 96% banner, an interval from −9.0% to 194.9%, and an exposure chart of 82 against 61](public/scorecards/homepage.jpg)

![Flagsmith scorecard for the suggested size, still collecting data, exposures 22 and 20](public/scorecards/suggested-size.jpg)

![Flagsmith scorecard for Complete the look, still collecting data, exposures 24 and 18](public/scorecards/complete-the-look.jpg)

![Flagsmith scorecard for the associate, still collecting data, exposures 9 and 14](public/scorecards/associate.jpg)

![Flagsmith scorecard for the phone bar, still collecting data, exposures 5 and 2](public/scorecards/buy-bar.jpg)

The event log through noon kept 25 rail visits, 16 of whom opened a piece, and 28 grid visits, 24 of whom did. By 14:29 IST that log showed 27 rail visits, 17 of whom opened a piece, and the same 28 grid visits, 24 of whom did. Fisher's exact test is p = 0.11 on the noon table and p = 0.068 on the later one. On Flagsmith's larger exposure table it is p = 0.015. The p-value does not change the rule. The cross-check for the other four is in each experiment file. A disclosed run of 40 scripted identities stayed in the QA environment (D-021) and is not this result.

### How the visits arrived

The visits are people who opened a post or a message. Each one pointed at the homepage, so a visit could enter the homepage test, and none of them named the two versions. The source on the link is what [`/live`](https://stillform-sepia.vercel.app/live?internal=1) counts. The mid-run lines that say 81 visitors are the hour the post was written. The log at 14:29 IST is 96 visitors. The decision stays the Flagsmith scorecard above.

**X, 27 November.** The first post. It asks someone to pull a piece down off the rail, and it tags Flagsmith and WeMakeDevs.

![First post on X, 27 November, asking people to pull a piece down](public/traffic/x-first-post.jpg)

**r/RoastMyWebsite.** A request for a roast of the first ten seconds, and for one piece someone would actually consider. The link is tagged `reddit-roast`.

![Reddit post in r/RoastMyWebsite](public/traffic/reddit-roast.jpg)

**r/SideProject, the first try.** The post explained the rail and the demo checkout. Reddit's filter removed it. A later post in the same community stayed up.

![Reddit post in r/SideProject that the filter removed](public/traffic/reddit-side-project-removed.jpg)

**WhatsApp.** A message asking for thirty seconds and one piece on the homepage. The link is `tinyurl.com/whatsapp-stillform`. WhatsApp is the largest tagged source on the live page.

![WhatsApp message asking someone to open the store](public/traffic/whatsapp.jpg)

**Discord, Sunday morning.** Posted in Flagsmith's built-with-flagsmith channel, with the count at 81 visitors. The link is tagged `discord`.

![Discord message in the Flagsmith channel](public/traffic/discord.jpg)

**X, Sunday.** The same update, with the share card from that hour.

![X update with the weekend share card](public/traffic/x-update.jpg)

**r/SideProject, the post that stayed up.** The same numbers, and the observation that the homepage layout changed whether people opened a piece. The link is tagged `reddit`.

![Reddit post in r/SideProject about the weekend's visitors](public/traffic/reddit-side-project.jpg)

### The problem

A clothing store decides its most expensive pages by taste. The homepage is the first impression, and a change there reaches every page after it. The product page is the sales conversation: the photograph, the size, the pairing, the person who helps, and the button that puts the piece in the bag. Each of those either helps the conversation or gets in the way. The usual way to settle the argument is a redesign, shipped to everyone at once. Several changes go out together, so when the numbers move, nobody can say which change did it.

The way to answer it is a controlled test. Today's page is the control. One change is the variation. Visitors are split at random, over the same days, and the metric is named before anyone looks. A homepage, a collection layout, a product page, an add-to-bag control, and a block that might be better removed are the pages closest to a purchase, which is where a test of this length can still see something. Revenue per visitor is the number a real shop would use. This checkout charges nothing, so an order is intent, and one coat would swing a sum. Each test therefore decides on the early action that page exists to cause. Orders stay on the scorecard as a guardrail.

STILLFORM is that store, built so the decision can be run rather than debated. Each choice sat behind its own Flagsmith flag. The flag's own value is today's behaviour. One variation key was the change. Everyone who reached that part of the page was enrolled, split evenly. A version ships only when its chance to beat the control is above 95% and the 95% interval is clear of zero. Below 5%, today's behaviour is confirmed. An interval that still crosses zero is what Flagsmith calls inconclusive. Fewer than 50 people on a side, or fewer than 5 conversions, is what it calls collecting data: no chance, no interval. At 13:41 IST on Sunday 29 November the experiments were ended, and each flag was set back to today's page. The homepage was inconclusive. The other four were still collecting data.

### What each test is for

The full pre-registration for each one is in [`docs/experiments/`](docs/experiments/). The hypotheses, the splits and the deciding metrics are frozen.

| | Flag | Control, today's page | Variation | Who is enrolled | What we want to learn |
| --- | --- | --- | --- | --- | --- |
| [EXP-001](docs/experiments/EXP-001-homepage-merchandising.md) | `homepage_merchandising` | The interactive rail | The same ten pieces, in the same order, as a grid | Homepage visitors | Whether the rail gets more people to open a piece than a grid. The deciding event is `product_viewed`, once per product per visit. If the rail does not earn that, it is a cost to drop |
| [EXP-002](docs/experiments/EXP-002-suggested-size.md) | `size_suggestion` | No size selected. Adding without one is refused | A middle in-stock size starts selected, labelled as a suggestion | The product page, when the purchase panel is on screen | Whether starting on a size that can be bought raises the share who add the piece (`piece_added`) by at least 10 points, without checkout then falling |
| [EXP-003](docs/experiments/EXP-003-complete-the-look.md) | `complete_the_look` | The companion block is shown | The block is removed | A product page that has companions | Whether the block gets people to open more pieces. The deciding event is the count of `product_viewed`. We expect hiding it to lose, and we remove the block only if it still wins |
| [EXP-004](docs/experiments/EXP-004-associate-greeting.md) | `associate_greeting` | The associate waits, panel closed | After 8 seconds on the first product page of the visit, one canned line and one question. No model call until the visitor writes | A product page, and only at 8 seconds | Whether the associate starting the conversation at least doubles the share who send a message (`associate_message_sent`), without costing an add to the bag |
| [EXP-005](docs/experiments/EXP-005-buy-bar.md) | `buy_bar` | On a phone, the bar scrolls back to the sizes | If a size is already chosen and in stock, the bar adds it. It never invents a size | A phone, when the purchase panel has scrolled off the screen | Whether that bar raises the share who add the piece by at least 10 points. Desktop visitors are not in this test |

EXP-001 started at 04:22 IST on Friday 27 November. The other four started at 05:32 IST the same morning. The homepage hero is the same as it was at the start of EXP-001. A person can be in more than one test. The assignments are independent, and each flag changes one element, so a homepage result is not blamed on a size default.

### The links that were posted

The experiments have ended, so a new visitor now sees the shipped store. While they were open, each channel linked to the homepage and did not name the versions. The notes are in [`docs/TRAFFIC.md`](docs/TRAFFIC.md).

| Channel | Link |
| --- | --- |
| WeMakeDevs | https://stillform-sepia.vercel.app/?utm_source=wemakedevs&utm_medium=chat&utm_campaign=togglewars |
| Flagsmith | https://stillform-sepia.vercel.app/?utm_source=flagsmith&utm_medium=chat&utm_campaign=togglewars |
| X | https://stillform-sepia.vercel.app/?utm_source=x&utm_medium=post&utm_campaign=togglewars |
| LinkedIn | https://stillform-sepia.vercel.app/?utm_source=linkedin&utm_medium=post&utm_campaign=togglewars |

## The store

Without Supabase configured, the store runs on its built-in collection and a demo checkout. With it, products, stock and orders live in your database and are managed at `/admin`.

The shoot list for replacing the demo photography is in [`docs/ASSET-PLAN.md`](docs/ASSET-PLAN.md).

## Run it

```bash
npm install
npm run dev          # http://localhost:5173
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Typecheck, then production build to `dist/` |
| `npm run build:demo` | The showroom: built-in collection, bag, demo checkout, no Studio, no backend settings read |
| `npm run preview` | Serve the production build locally |
| `npm run setup` | Connect the store to your Supabase project, step by step (`-- --check` to only report) |
| `npm run admin:grant -- you@example.com` | Make an existing account an administrator |
| `npm run verify:remote` | Read-only security checks against your project, as a visitor |
| `npm run preflight` | Launch gate: fails if the store would go live with test protection or open sign-ups (`-- --demo` for the showroom) |
| `npm run check:public` | Before pushing to a public repository: scans for keys, project references and personal data |
| `npm run lint` | ESLint |
| `npm test` | Unit tests (bag logic, catalogue integrity) |
| `npm run test:db` | Database tests: migrations, security rules and checkout against a real Postgres 17 |
| `npm run test:e2e` | Browser tests: storefront (demo mode) plus dashboard and checkout against a local test backend. Run `npx playwright install chromium` once first |
| `npm run db:build` | Regenerate `supabase/seed.sql` and `supabase/setup.sql` from the demo catalogue and migrations |
| `npm run test:demo` | The Demo Studio at `/demo/admin` in the production showroom build, on desktop and a phone: edits reach the store, Reset Demo, no backend requests |
| `npm run test:showroom` | The production showroom build in a browser: every route, direct links, the bag, the demo checkout, no Studio, no backend requests |
| `npm run test:permissions` | Exact database grants, checked on a strict and a legacy Supabase project |

Testing against a real Supabase project (`remote:users`, `test:remote`, `remote:cleanup`) is for developers only, on a separate test project; see the end of [`docs/SETUP.md`](docs/SETUP.md).

In development, `/lab/original-rail` renders the untouched original component and demo for side-by-side comparison. It is excluded from production builds. Add `?slots` to any page in development to outline where photography is still missing.

## Pages

- `/` — rail hero, brand statement, featured collection, lookbook, footer
- `/shop` — all pieces, filterable by category (`?category=knitwear`)
- `/products/:slug` — product page; `?colour=black` selects a colourway
- `/checkout`, `/order/:reference` — checkout and confirmation. On the public showroom this is a demo: nothing is charged and no personal details are asked. A configured store takes a real order
- `/live` — visitors, countries and cities from the anonymous event log. Hidden from the navigation; the © line in the footer links here
- `/info` — shipping, returns and contact, from the store settings
- `/demo/admin` — the Demo Studio, only in the showroom build (`build:demo`): the real dashboard over fictional, browser-local data, no login and no backend. Edits to products, prices, stock, the rail, collections, the lookbook, orders and settings show in the demo store; **Reset demo** restores the original. Code in `src/demo/`; the production build never includes it
- `/admin` — the dashboard (sign-in required; administrators only). Left out of the showroom build, and of any build with `VITE_STUDIO_ENABLED=false`
- The bag is a drawer available everywhere
- Ask the studio — a sales associate on every storefront page. It answers from the built-in collection (cloth, colour, what to wear together, shipping and returns) and can place a piece in the bag. The browser talks to `POST /api/chat`; the key for [K2 Horizon](https://docs.ifm.ai/docs/quickstart.md) stays in `IFM_API_KEY` on the server. See [`.env.example`](.env.example)

## Architecture

```
src/
  catalog/            content model and data access
    types.ts          Catalog, Product, Colorway, Variant, MediaAsset, settings…
    local/            the demo collection (used when Supabase isn't configured, and to build the seed)
    selectors.ts      pure lookups: rail entries, stock, prices, paths
    CatalogProvider   loads the catalogue: demo data, or storefront_catalog() from Supabase
  bag/                bag reducer (stock-capped) + provider (localStorage)
  associate/          studio sales associate: catalogue briefing, IFM K2 Horizon, selection checks
  checkout/           checkout availability, validation, Turnstile, the place-order call and error handling
  admin/              the dashboard (lazy-loaded): pages, image tools, rail photo editor
  lib/supabase.ts     the Supabase client (anon key only) and RPC helper
  components/
    ui/product-rail-gallery.tsx   the clothing rail (see below)
    PurchasePanel, ProductCard, BagDrawer, SiteHeader, SiteFooter
    Photo             responsive photograph (srcset, focal-point crops, fade-in)
    AssetSlot         dev-only outline of a missing photograph
    StillLife         lookbook fallback when a look has no photograph
  sections/           home page sections
  pages/              routes
  baseline/           verbatim copy of the original component (dev comparison only)
assets/               full-size image sources (not published; see assets/README.md)
scripts/setup.mjs     guided setup; preflight.mjs, check-public.mjs, grant-admin.mjs, build-seed.mjs
scripts/prepare-supplied-images.mjs    retouch pipeline → public/media/products
scripts/prepare-editorial-images.mjs   640–2048 px WebP variants → public/media/editorial
supabase/migrations/  versioned SQL: schema, security, storage, storefront and admin APIs, checkout protection
supabase/functions/place-order/  the checkout Edge Function (throttle, Turnstile, then place_order)
supabase/seed.sql     the demo collection as starter data (generated)
supabase/setup.sql    migrations + seed in one file, for the SQL editor (generated)
tests/db/             database tests (embedded Postgres 17)
tests/harness/        local test backend for the browser tests
tests/remote/         optional checks against a real test project
docs/                 setup and deployment guides, backend reference, asset plan and screenshots
```

### Data and the backend

Presentation components never contain product details or image URLs; everything comes from one `Catalog` object (`src/catalog/types.ts`). In demo mode it comes from `src/catalog/local`. With Supabase configured it comes from the `storefront_catalog()` function, which returns the same shape, built from the tables described in [`docs/BACKEND.md`](docs/BACKEND.md). The dashboard writes through `admin_*` functions; checkout through the `place-order` Edge Function, which checks Cloudflare Turnstile and a per-connection limit before calling `place_order()`. There is one source of truth at a time: live mode never falls back to demo data.

### The clothing rail

`src/components/ui/product-rail-gallery.tsx` is the supplied component. The physics engine (spring rail, collisions, swing, hang-tag lag, rotation, lift-to-detail transition) is unchanged. The integration changes are:

- `renderCaption` and `renderDetail` slots, so the rail stays commerce-agnostic while the store adds prices, sizes and add-to-bag; the caption slot can also open the front piece ("Take it down")
- `header`, `aside`, `backdrop` and `footerClassName` slots for the editorial hero composition
- moving the pointer from the rail into its caption keeps the piece turned, so the caption's controls are reachable
- `maxHeight`, so the rail can scale to the viewport
- an image-decode gate, so garments fade in and the opening "brush" plays on loaded photos
- a fix so the opening brush also runs under React StrictMode
- a focus trap that covers links and form inputs, with arrow keys left to form controls
- a detail overlay that scrolls on short screens without clipping
- typography aligned to the house type system
- a front-photo-only fallback: without a back photo, the close-up doesn't invent a back view (no Back toggle; dragging gives a gentle turn that springs home)

## Images

| Set | Source | Notes |
| --- | --- | --- |
| Rail cut-outs (27) | Supplied with the rail component, hosted locally | Third-party prints retouched out of 6 pieces; lilac crew toned to oat; the ochre tee left out. 645 px wide. |
| Campaign frames (4) and fabric close-ups (5) | AI-generated (Nano Banana 2.1 via Higgsfield) using the cut-outs as garment references | Faithful to the products, but stand-ins for a real shoot. Served as 640–2048 px WebP with `srcset`; never upscaled. |

All are tagged with `origin` and `replaceNote` in `src/catalog/local/media.ts`. **[`docs/ASSET-PLAN.md`](docs/ASSET-PLAN.md)** lists exactly what to shoot, at what size, and where each photo appears.

## What works, and what is deferred

**Working**
- Storefront: rail (hover, drag, swipe, keyboard, turn, lift-to-detail), product pages, bag, editorial lookbook, demo mode
- Supabase backend: schema, row level security, storage policies, starter data, one-file setup
- Checkout: cash on delivery, bank transfer or pay-at-pickup (configurable); server-side pricing and stock; atomic, oversell-proof orders; bot protection (Cloudflare Turnstile, verified server-side) and a per-connection limit; confirmation with reference
- Dashboard: sign-in for administrators only; products (create from one front photo, align and preview on the rail, publish, archive, delete), stock per size and colour, rail order, collections and homepage selection, lookbook spreads and photos, orders (confirm, ship, deliver, paid, cancel with restock, notes), settings, unused-image clean-up

**Deliberately deferred**
- Online card payments (Stripe or similar) and refunds through a payment provider
- Order emails to customers and the owner (the notification address is stored, nothing is sent)
- Customer accounts and order history
- Discounts, tax calculation by region, multiple currencies, shipping zones
- Search, inventory history, CSV import and export
- "Complete the look" purchasing (the pairings data model is ready for it)

## Licence

MIT for STILLFORM's code: free to use, modify and sell, including commercially. See [`LICENSE`](LICENSE) and [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md).
