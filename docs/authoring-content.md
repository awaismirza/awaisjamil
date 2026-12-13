# Content authoring guide

This is the canonical workflow for adding or changing content in `awaisjamil.com`. It is intentionally tool-agnostic: Codex, Claude, Cursor, Copilot, human contributors, and any other agent should follow the same guide.

The site is a React + Vite app styled with Tailwind utilities. It is data-driven: most new content belongs in a data file, and the shared UI renders it. Prefer extending the model below to making a one-off page.

## Data-first rule

**All product, portfolio, and experience content must be added through the existing data files.** Do not hard-code a new product card, experience card, navigation row, or product-page section into a React page or layout.

- Internal product mini-site content, including the Overview, Privacy Policy, Terms & Conditions, Support FAQ, pricing, screenshots, and theme accent, lives in `src/data/product-sites/<camelCaseName>.js`.
- Product portfolio cards and the data that powers the Products page, home-page product preview, and desktop/mobile Products menus live in `src/data/products.js`.
- Professional experience entries live in the `experience` array in `src/data/experience.js`.
- The legacy personal-project list lives in the `personalProjects` array in `src/data/experience.js`.

Shared React components, layouts, routes, and navigation consume these data sources automatically. Change those shared files only when the requested work introduces a reusable capability that the current data model cannot represent; then extend the model and document the new field in this guide.

## Before editing

1. Inspect the current working tree. Preserve unrelated changes.
2. Find the authoritative source for the facts being published. For a shipping app, read its README, product requirements, release/support/privacy docs, changelog, and repository instructions. Use the matching versioned product spec and changelog under `docs/` when available. Do not infer pricing, platform support, subscription terms, privacy practices, or product capabilities.
3. Choose the correct content surface below.
4. Add the content through the correct data file and reuse the shared components. Copy the closest existing data shape; do not copy stale claims from an older product.
5. Run all validation commands after the change.

## Choose the right content surface

| Change | Where it belongs | Visitor-facing result |
| --- | --- | --- |
| A product with its own internal product site | `src/data/product-sites/<camelCaseName>.js`, registry, and portfolio registry | `/products/<slug>` plus privacy, terms, and support pages |
| A product that only links to an external site | `src/data/products.js` | Card on `/products`, Home preview, and Products menu |
| A professional job, contract, or creator role | `experience` in `src/data/experience.js` | Home experience preview and `/experience` timeline |
| A personal project for the legacy Work list | `personalProjects` in `src/data/experience.js` | Only rendered by `WorkPage`; see the note below |
| A service, article, or contact detail | `src/data/services.js`, `src/content/posts/`, or `src/data/contact.js` | The matching site page |

### Product versus experience

Do **not** add a personal product to the professional `experience` timeline unless the user explicitly wants it represented as a role. New products normally go in `src/data/products.js`.

The `personalProjects` list is separate from `experience`. It is used by `src/pages/WorkPage.jsx`, but `src/App.jsx` does not currently expose a `/work` route. If someone asks for a new product to appear there too, clarify whether they also want that route restored or added; changing the data alone will not make the item publicly visible.

## Adding a complete internal product mini-site

Use this workflow when a product needs its own overview, privacy policy, terms, and support URL.

### 1. Gather facts and assets

Before writing, confirm:

- product name, slug, category, supported platforms, release status, App Store/GitHub URL, and whether the product is live;
- free and paid plan limits, prices, purchase type (one-time vs subscription), restoration/cancellation rules, and entitlements;
- actual features and important platform limitations;
- whether data leaves the device, accounts/sign-in, cloud sync, notifications, microphone/camera/photo access, analytics, advertising, and tracking;
- support email and any valid external support/issue links;
- app icon and screenshots, with exact descriptions for meaningful alt text;
- the product’s required safety or compliance wording.

Never make medical, security, tax, reliability, background-playback, or privacy claims that are not supported by the product’s documentation.

### 2. Add a product definition

Create `src/data/product-sites/<camelCaseName>.js`. Export one object using the closest existing file as a template (for example, `voiceAlarmPro.js`, `freezerpal.js`, or `wfhFocus.js`). It must have:

```js
export const exampleProduct = {
  slug: 'example-product',
  name: 'Example Product',
  category: 'Short product category',
  icon: '/example-product/icon.svg',
  seoDescription: 'Accurate, concise search description.',
  accent: '#...',
  accentDark: '#...',
  accentSoft: 'rgba(...)',
  download: { kind: 'app-store', url: 'https://…' },
  facts: [],
  hero: {},
  screenshots: [],
  features: [],
  support: {},
  privacy: {},
  terms: {},
}
```

If a product's slug ever changes, keep each former slug in an optional `aliases` array (for example `aliases: ['old-slug']`). `/products/<alias>` and its privacy, terms, and support pages then redirect to the current slug, so App Store listings, in-app links, and shared URLs keep working. An alias must never match another product's `slug`; `src/data/product-sites/aliases.test.js` checks this. The live site is served by GitHub Pages, so server-side redirects in `vercel.json` do not apply.

The standard overview renderer reads these optional sections when present:

| Field | Purpose |
| --- | --- |
| `facts` | Short platform/pricing/privacy facts below the hero |
| `hero` | Eyebrow, two-part heading, product copy, app screenshot, badges, and optional CTAs |
| `hero.gestureDemo` | Optional preview that shows a pointer gesture opening an app and another snapping a window. Include `label`, `target`, and `mouse` and `trackpad` examples with `device`, `description`, and `action`. Use the product’s desktop `heroShot` and `heroShotAlt`. |
| `metrics` | Concise proof points |
| `screenshots` | App/gallery screenshots; use `src`, `alt`, `title`, and `caption`. Set `screenshotFormat: 'desktop'` for full-width landscape captures. |
| `features` | Feature cards, each with a `lucide-react` icon, title, and accurate description |
| `howItWorks` | Three-step explainer |
| `pricing` | Plan names, prices, features, notes, and one highlighted plan |
| `closing` | Final CTA copy with `title` and `sub`. Set `secondaryAction` with `href`, `label`, and an optional Lucide `icon` to add a link after the download button. For `directPages`, the overview text fallback also shows the closing copy and secondary link. |
| `hero.sneakPeek` | Optional tabbed hero tour (`FeatureTour`). `{ label, interval, badgeShort, scenes }`; each scene has `id`, `label`, `title`, `caption`, optional `badge`, and a `visual` (`image`, `snap`, `gesture`, `palette`, `presentation`, `switches`, `tweaks`, `picker`) with that visual's fields. Advances automatically, pauses on hover or focus, and stays still for reduced-motion users. |
| `hero.announcement` | Optional pill link beside the eyebrow: `{ label, text, href }` |
| `upcoming` | Optional highlighted feature grid, such as the latest release’s new features or finished but unreleased work: `{ id, label, badge, title, sub, features }`. Fold items into `features` when they stop being news. |
| `toolCatalog` | Optional grouped list of tools: `{ id, label, title, sub, groups: [{ icon, name, description, tools, badge? }] }` |
| `timerShowcase` or `recordingShowcase` | Optional hero animation supported by `ProductOverviewPage` |
| `directPages` | Set to `true` when a product needs direct GitHub Pages URLs without the 404 redirect. The Vite build writes a directory index for each product route with a text fallback from the same product data. |

If a new visual treatment is necessary, make it a reusable component in `src/components/product/` and add only an opt-in data field. It must be decorative when it does not convey essential information, respect `prefers-reduced-motion`, and work in both themes.

### 3. Add product assets

Place icons and screenshots under `public/<slug>/`. Reference them with root-relative paths such as `/example-product/screenshot-home.png`.

- Use real, approved product screenshots whenever available; do not leave the `placeholder` flag in a shipping product when real screens have been supplied.
- Provide specific alternative text that explains the product screen, not “screenshot.”
- Keep image filenames predictable: `icon.svg`, `screenshot-home.png`, `screenshot-settings.png`, and so on.
- Do not alter or overwrite assets belonging to another product.

### 4. Register the mini-site and portfolio card

In `src/data/product-sites/index.js`:

1. Import the product definition.
2. Add `[exampleProduct.slug]: exampleProduct` to `productSites`.

In `src/data/products.js`, add one product-card object with:

```js
{
  title: 'Example Product',
  slug: 'example-product',
  type: 'Native iOS app',
  year: '2026',
  status: 'Coming soon', // omit if live
  summary: 'What it does for a visitor.',
  impact: 'How it was built or what makes it notable.',
  stack: ['Swift', 'SwiftUI', 'iOS'],
  href: '/products/example-product',
}
```

This one entry automatically powers all of these surfaces:

- the `/products` card grid;
- the product preview on the home page (the first four linked products);
- the desktop Products dropdown;
- the mobile Products submenu;
- internal navigation from a product card to its mini-site.

Do not manually edit `SiteLayout`, `ProductsNavDropdown`, `ProductCard`, or `App.jsx` just to make a normal registered product appear.

### 5. Supply all four product pages

Every registered internal product must expose all four pages:

| URL | Data field | Required content |
| --- | --- | --- |
| `/products/<slug>` | Overview fields | Hero, real feature/pricing/privacy claims, screenshots when available |
| `/products/<slug>/privacy` | `privacy` | What is stored, transmitted, collected, permissions, payments, deletion, contact |
| `/products/<slug>/terms` | `terms` | License, pricing/purchase terms, limitations, safety/warranty, changes, contact |
| `/products/<slug>/support` | `support` | Working email, clear intro, product-specific FAQ, optional links and support checklist |

`privacy` and `terms` each require `title`, `lastUpdated`, `seoDescription`, `summary`, and `sections`. A section has a `heading` and `blocks`; blocks use `{ p: '…' }`, `{ ul: ['…'] }`, or `{ h3: '…' }`. Markdown-style links in strings are rendered by the shared `InlineText` component.

A product can define an optional `releases` document with `title`, `seoDescription`, and `sections` in the same block format. Put the newest release first. The layout links to the version history at `/releases` under the product path, and direct product pages include a static copy.

`support` requires `email`, `intro`, and product-specific `faqs`; it may also have `checklist` and `links`. Do not use boilerplate FAQ answers that contradict the app’s actual support flow.

### 6. Navigation, dark mode, and SEO are automatic—but verify them

The nested route in `src/App.jsx` and `ProductSiteLayout` already provide:

- Overview / Privacy / Terms / Support navigation on desktop and mobile;
- product-header navigation on larger screens and a mobile menu;
- product footer links;
- theme toggle and the current global dark/light theme;
- a “Back to awaisjamil.com” strip for visitors arriving from the portfolio;
- SEO title/description for Overview, legal, and support pages.

The product definition must provide a dark-mode-safe `accent`, `accentDark`, and `accentSoft`, plus an icon that remains recognisable in the shared header/footer. Test both themes. Do not create a duplicate side navigation or product layout unless the user explicitly requests a deliberately different product experience.

## Adding a product that only has an external website

Add a card in `src/data/products.js` and set `href` to the full `https://…` URL. `ProductCard` and the Products navigation automatically recognize it as external and use an external link. Do not create `src/data/product-sites/` data or an internal product route for it unless the user asks for one.

## Adding professional experience

Add one object to `experience` in `src/data/experience.js`. It needs:

```js
{
  company: 'Company',
  role: 'Role',
  location: 'City, Region, Country',
  workMode: 'Remote / Hybrid / On-site',
  period: 'Mon YYYY — Present',
  type: 'Current role',
  summary: 'Outcome-focused overview.',
  highlights: ['Specific accomplishment', 'Specific accomplishment'],
  tags: ['Technology', 'Domain'],
}
```

Entries render on the full `/experience` timeline and the home-page preview, which shows the first six. Keep the newest or most important entries first. Write factual, outcome-focused highlights; do not invent metrics or responsibilities.

## Design and accessibility rules

- Colours are CSS-variable tokens defined in `src/index.css` (`--c-*`) and exposed as Tailwind colours in `tailwind.config.js`: `canvas`, `surface`, `mist`, `line`, `ink`, `slate`, `accent`, `accent-ink`, `violet`, and `coral`. Light and dark values swap under `.dark`, so use these tokens rather than raw hex or `dark:` overrides. Use `accent-ink` for accent-coloured text (it meets contrast); `accent` is for fills and glows.
- Typography: Geist (`font-sans`/`font-display`), Geist Mono (`font-mono`) for labels and metadata, and Instrument Serif italic (`font-serif`) only for short accent phrases. Fonts are self-hosted through `@fontsource` packages imported in `src/main.jsx`.
- Use the shared building blocks instead of ad-hoc page systems: `section-shell`, `section-label`, `focus-ring`, `card`, `chip`, `glass`, `PageHero`/`SectionHeading`, `Button`, `CTASection`, and the motion primitives in `src/components/fx/` (`Spotlight`, `SplitWords`, `Backdrop`, `Marquee`, `Counter`, `Magnetic`, `HorizontalScroll`, `ScrollProgress`).
- Product mini-sites are tinted through `--accent`, `--accent-dark`, `--accent-soft`, `--accent-line`, and `--accent-glow`, which `ProductSiteLayout` derives from the product definition. Use those variables (for example `text-[var(--accent)]`) inside product components.
- Portfolio cards and menus read a registered product's icon, accent, and App Store availability from its mini-site definition through `src/lib/productMeta.js`; only set `icon` in `src/data/products.js` when a card needs to override it.
- Motion uses Framer Motion with the shared easing and variants in `src/lib/animation.js`. `MotionConfig reducedMotion="user"` in `src/main.jsx` disables transform animation for reduced-motion users, and `index.css` stops CSS animations; any new looping or scroll-driven effect must still render a complete, readable final state without motion. Decorative motion graphics are `aria-hidden`.
- All changes must remain legible in both themes. Check custom colours, gradients, images, and inline styles in light and dark mode.
- Preserve keyboard-visible focus, semantic headings, readable contrast, image `alt` text, and accessible labels.
- Keep copy direct and human. Claims in product marketing, pricing, privacy, terms, and support must agree with one another, and decorative motion graphics must not invent product claims or metrics.

## Validation and handoff

Run all three commands from the repository root:

```sh
npm run lint
npm run test
npm run build
```

Also inspect `git diff --check` and the final `git status`. For visual changes, run the local site and check the target product page on desktop/mobile widths and in both light and dark themes. Confirm all four internal product URLs load, the product appears on `/products` and in the Products navigation, the support mail link is correct, and screenshots resolve.

When asked to commit or publish, use a focused branch and commit. Never include unrelated working-tree changes.

Download definitions may supply `label` and `compactLabel` for a direct website download destination (`kind: 'website'`); App Store and GitHub defaults remain available.

Use optional `accentOnDark` to increase accent contrast in dark mode without changing the light theme.

WordsCut's optional hosted checkout URL comes from `VITE_WORDSCUT_CHECKOUT_URL` (Pages repository variable `WORDSCUT_CHECKOUT_URL`). An unset value renders a contact CTA while the paid release is in preparation. Set it only after pricing, purchase terms, licensing and actual customer delivery have been approved and tested. It is a public HTTPS URL, never an API key. WordsCut builds and releases are handled in the private application repository, not here.

A product with `publicPath` uses that canonical path for its overview, legal and support pages. Combine it with `directPages` to publish first-party-only documents there. Set `reloadDocument: true` on its portfolio card to enter the standalone document. A desktop product may set `hero.heroShot` to an editor capture. A product can set `support.primaryLink` with `href` and `label` to show a prominent action on its support page. Pricing plans accept an optional `cta` with `href` and `label` for hosted purchases.

For App Switch, the Pages variable `APP_SWITCH_CHECKOUT_URL` exposes an optional hosted purchase link after fulfilment is available. The native app reads the dedicated service URL from the static `/app-switch/licensing.json` manifest. The standalone `/app-switch/activate/` document handles the Stripe return and displays a code for the Mac app to verify. The License Manager defaults to manual recovery through support. Set its recovery section’s `data-email-recovery` to `enabled` only after an end-to-end delivery check on the dedicated licensing service.

The App Switch overview at `/app-switch/` is a standalone document, `app-switch/index.html`, built as a second Vite entry. It uses its own design kit from `public/app-switch/kit/`; do not edit those copied files. Product facts that change with a release come from `src/data/product-sites/appSwitch.js` through `scripts/app-switch-page.js`, which fills the `%AS_DOWNLOAD%`, `%AS_VERSION%` and `%AS_UNLIMITED_NOTE%` tokens at build time and fails the build if a token is left. Edit the tool counts, tool names and screen copy in the HTML itself, and match them to the app source. `staticOverview: true` stops `directPages` from writing that route and makes the in-app overview route hand over to the standalone page. The version history, support, privacy, terms and License Manager pages keep the shared product layout.
