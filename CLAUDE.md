# The Buggy Shop — Project Instructions

React/Next.js golf buggy, golf cart and off-road buggy ecommerce site for Australia (golf buggies, electric trolleys, ride-on carts, batteries, parts, accessories), Vercel target, deployed via GitHub.

## Non-negotiable: Australian Vehicle & Safety Standards
- Never fabricate speed claims exceeding state conditional registration parameters without noting road compliance context.
- LiFePO4 battery warranty is strictly 5-Year domestic replacement.
- Turnkey road legal compliance applies to Queensland (TMR), New South Wales (Transport for NSW), and Victoria (VicRoads).
- If a request would require breaking the above, stop and say so rather than complying.

## Architecture
`src/config/site.js` is the single source of truth. Adding one entry to `PRODUCTS`, `CATEGORIES`, or `POSTS`
generates the page, route, meta, JSON-LD, sitemap entry and nav links. Never hand-write redundant pages.
Never hand-edit generated files (`llms.txt`, `.well-known/*`, `vercel.json`) — edit `src/config/site.js` and run `npm run gen` or build.

## Rules
- `npm run build && npm run crosscheck` must pass before every push.
- One `<h1>` per page. Meta descriptions ~150 chars. Titles ≤60 chars.
- Emails entity-encoded (&#64;) everywhere, including in JSON-LD.
- Never commit `node_modules/`, `.next/`, `out/`.
- Framework Preset on Vercel must be "Next.js".

## SEO and keywords
- The keyword plan lives in `docs/keyword-map.md` (strategy), `docs/keyword-targets.json` (url -> primary keyword, read by the crosscheck), `docs/blog-plan.md`, `docs/faq-bank.md`, `docs/product-gaps.md` and `docs/keyword-cluster.txt`. Update them after every new keyword export. They stay in `docs/`, never in `public/`.
- One primary keyword per page. Title <= 60 characters with the primary keyword first and NO ellipsis; meta description 130-155 characters; the keyword in the H1 and first 150 words; a plain-language definition sentence first.
- The home page owns "golf buggy"; /shop/ owns "golf buggy for sale". Parent and child categories must not share target keywords.
- FAQ answers and blog numbers are computed from product data (`src/config/faq.js`, `src/config/posts.js`); never hand-type a price into them.
- Never claim "free" or "flat-rate" delivery, and never hand-type a freight price: use the freight calculator (crosscheck B22).
- Blog guides live in `src/config/guides-*.js` (plus `guides-extra*.js`); every price comes from the product data. Never put a spec, weight or feature in a golf-gear guide unless the product record carries it.
- Brand and category pages with no products are `noindex` and stay out of the sitemap until stock arrives (crosscheck B18d). No repair or servicing service is offered: do not build or claim one.
- Lithium battery packs carry the 5-year Australian replacement warranty (crosscheck B18a). Brosnan Golf is a competitor retailer, not a brand to target.

## Live Placeholders
- `SITE.domain`: `thebuggyshoppty.com.au` (Vercel production domain; www 308-redirects to it). `CROSSCHECK_PRODUCTION=1 npm run crosscheck` fails if a placeholder domain ever returns.
- Forms: ALL forms (checkout, contact, wholesale) post to `/api/contact` and send through SMTP. Web3Forms is retired and must not return.
- Env vars (Vercel): `SMTP_HOST/PORT/USER/PASS/FROM`, `ORDER_EMAIL`, `CONTACT_EMAIL`, `WHOLESALE_EMAIL`, `ADMIN_PASSCODE` (required, 8+ chars, NO default), `UPSTASH_REDIS_REST_URL/TOKEN`, `SITE_URL`.
- `SITE.gscVerification`: pending Google Search Console token.

## Hard rules learned from the audit
- Never put real or sample bank / PayID / wallet details in code. The operator pastes live details per order in /admin; the public payment page only shows details the admin has sent.
- Never emit AggregateRating unless a product carries real supplied `rating` + `reviewCount` (use `hasRealRating`). Migrated client reviews in `REVIEWS` / `REVIEW_STATS` are real and stay untouched.
- Taxonomy has ONE source: `src/config/categories.js`. Product `category` = a tree ROOT slug, `subcategory` = a child of that root. Counts are computed, never stored.
- Product images live in `public/images/products/<product-slug>/main.webp|jpg + gallery-N`. See docs/IMAGES.md.
- Never take URLs for emails from request headers; use `lib/siteUrl.js`.

## Brand Authority Facts
- Founded: 2004, Queensland, Australia (20+ Years continuous trading).
- HQ: QLD, Australia.
- Phone & WhatsApp: +61 480 811 308 (Display: 0480 811 308).
- Payment: PayID, Bank Transfer (EFT), Commercial Chattel Invoice, 10% Crypto rebate (BTC/USDT).
- Shipping: Dispatched from Brisbane 4000. Freight is calculated at checkout from the delivery postcode and the order (rates in `src/config/freight.js`, maths in `lib/freight.js`, sources in `docs/FREIGHT.md`).
No invented statistics, awards, press, or named clients. Ever.
