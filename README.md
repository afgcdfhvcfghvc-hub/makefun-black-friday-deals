[![make.fun competition](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/afgcdfhvcfghvc-hub/makefun-black-friday-deals/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/afgcdfhvcfghvc-hub/makefun-black-friday-deals/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# DealHound — Black Friday 2026 Deal Finder

A working deal finder for Black Friday 2026: **37 verified deals** from Amazon, Best Buy, Target and Walmart, each with its product, store, sale price, usual price, discount, a link to the product at its store, and when the price was checked.

## How the prices were checked

Every price was checked on **Nov 28, 2026**:

- **Best Buy** (Hisense 98" QD5, LG C6 OLED, iPhone Air, Sony WH-1000XM5) — read on Best Buy's own product pages.
- **Target** (iPad A16, MacBook Neo, Apple Watch Series 12, AirPods Pro 3, DualSense) — read on target.com product and search pages.
- **Amazon and Walmart** — read in The Shortcut's Black Friday deals roundup (prices checked Friday Nov 27 afternoon) and Popular Science's Amazon Black Friday roundup (updated Nov 24). Each deal's card names its source.

No price is reused from an earlier sale, and no deal lists a price no store or deals source showed when it was checked.

## What the finder does

- **Search** across product names, stores and categories.
- **Filters** by category, store and minimum discount (25% / 40% / 50%+), plus quick category chips.
- **Sorting** by biggest discount, lowest price, biggest dollar saving, or name.
- **"Really a deal?" verdict** on every card: LOWEST YET (only where the source reported a record low), DEEP CUT (50%+), STRONG DEAL (30–49%), DECENT DEAL (15–29%), ROUTINE SALE (under 15%). Discounts are computed from the two prices shown, so they always add up.
- **Same-product comparison**: a detail page for every deal shows the same product's price at every other store carrying it (e.g. AirPods Pro 3 at $149.00 at Amazon and Walmart, $149.99 at Target) and the best price.
- **Stats strip**: deal count, stores tracked, best discount, total savings.

## Run it

```sh
node serve.ts   # serves app/ at http://localhost:8080
```

The site is plain static files under `app/` — no build step, no network request at run time. `main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json`.

## Layout

- `app/index.html` — page shell, header, methodology footer
- `app/style.css` — all styling, desktop and phone layouts
- `app/deals.js` — the 37 checked deals and their sources
- `app/verdict.js` — discount math and the verdict rules
- `app/main.js` — rendering, search, filters, sorting, detail view
- `screenshots/` — real browser renders of the site (see `shots.json`)
