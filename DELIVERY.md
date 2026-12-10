# Basalt Athletic — Delivery Notes

## What this is

A client-ready demo website for a fictional Mumbai strength and conditioning
club, **Basalt Athletic**. Four static HTML pages, one small CSS/JS layer, no
build step. Every person, price, phone number, and account is invented for
demonstration.

## Live deployment

- **Live site:** https://tyagiisaab.github.io/basalt-athletic/
- **Repository:** https://github.com/TyagiiSaab/basalt-athletic
- **Pipeline:** `.github/workflows/deploy.yml` runs on every push to `main`
  (and on manual dispatch), uploads the repository root as a Pages artifact,
  and deploys it. Pages is configured with `build_type: workflow`.
- The first deployment completed successfully in 14 seconds, and all four page
  URLs plus CSS and imagery returned `200`.

To update the live site, commit and push to `main`; the workflow redeploys
automatically. No build step or secrets are involved.

## How to open

Double-click `index.html`, or run a local server from this folder:

```powershell
cd "C:\Users\DELL\Desktop\basalt-athletic"
python -m http.server 8130
```

Then open <http://localhost:8130>. A server is not required — the pages,
styles, scripts, and photography all work directly from the file system.

## Pages

| File | Contents |
|---|---|
| `index.html` | Hero, manifesto, numbers, three featured programmes, the studio, member quote, sample week, trial CTA |
| `training.html` | Five programmes in detail, weekly timetable with day tabs, three membership tiers, FAQ |
| `about.html` | Story, numbers, three principles, recovery band, ten facilities, three coaches |
| `contact.html` | Validated trial form, contact details, studio hours, offline-safe map panel, social links |

Shared: `css/styles.css` (tokens, type, header, footer, motion),
`css/components.css` (buttons, cards, timetable, plans, form, map, CTA),
`css/pages.css` (page layouts), `js/main.js` (header state, mobile nav, reveal,
timetable tabs, form validation).

## Design system

- **Palette:** bone `#f2eee5`, bone-2 `#e9e3d6`, ink `#151713`, clay `#b2542c`,
  clay-ink `#8e3d1c`, clay-soft `#d98a5f`, stone `#5f5b51`. No neon, no pure
  black, no red-and-black gym cliché.
- **Type:** Archivo for structure and UI; Instrument Serif italic for emphasis
  and pull quotes. Numbered sections, thin editorial rules, generous margins.
- **Layout:** 1280px max width with fluid gutters; asymmetric two-column
  sections; dense data rows rather than boxed cards wherever possible.

## Functional features

- Fixed header that turns solid on scroll, with a full-screen mobile menu,
  focus handling, and Escape-to-close.
- Scroll-reveal sections with a `prefers-reduced-motion` fallback.
- Timetable with seven keyboard-operable day tabs (`role="tablist"`, arrow /
  Home / End keys, `aria-selected`, hidden panels).
- Contact form with inline validation, focus to the first error, and a
  demo-only success message in a live region.
- Floating WhatsApp button on every page; WhatsApp, Instagram, Google Maps,
  phone, and email links throughout.
- Clear demo disclaimer in every footer.

## Fictional contact details

- Address: Basalt Athletic, 7 Mathuradas Mill Compound, NM Joshi Marg,
  Lower Parel, Mumbai 400013
- Phone: +91 22 4890 2100 · WhatsApp: +91 98200 67421
- Email: train@basaltathletic.in · Instagram: @basalt.athletic
- Map: Google Maps link for Mathuradas Mill Compound (the studio is fictional)

All of the above are placeholders. Replace them before any real use.

## Membership and programmes (all invented)

| Tier | Price | Notes |
|---|---|---|
| Off-peak | ₹7,500 / month | Weekdays 06:00–16:00, all group sessions, recovery room |
| House | ₹12,500 / month | All hours, seven days, one guest pass per quarter |
| Private | ₹4,800 / session | 1:1, sold in packs of ten, written programme |

Trial: ₹1,500 for two coached sessions, adjusted against the first month.
Programmes: Strength, Engine, Hybrid, Mobility, Private — capped at 6–8 people.

## Verification (run 2026-12-10)

Automated audit via `scripts/validate.js` (headless Chrome, file://):

- 4 pages checked; 89 links resolved; 0 broken local links.
- 13 image instances checked across pages (8 unique files); 0 broken.
- 0 console errors / uncaught exceptions.
- One `<h1>` per page; 0 unlabelled form fields.
- Timetable: Mon panel visible on load, Wed tab switches panels and updates
  `aria-selected`.
- Form: empty submit marks 5 fields invalid and focuses the name field; a valid
  submit shows the demo success message.
- `AUDIT_PROBLEMS: 0`.

Screenshots via `scripts/capture.js` at desktop (1440px) and mobile
(390px @2x): `screenshots/index-desktop.png`, `training-desktop.png`,
`about-desktop.png`, `contact-desktop.png`, `index-mobile.png`,
`training-mobile.png`, plus `menu-mobile.png`.

Accessibility measures in place:

- Skip-to-content link on every page.
- Visible focus rings on all interactive elements, tuned for light and dark
  sections.
- Keyboard-operable navigation, tabs, and FAQ disclosures.
- Labels tied to inputs; errors inline; status region with `aria-live`.
- Decorative SVG icons and map furniture marked `aria-hidden`.
- Reduced-motion handling.
- Text colours chosen to clear WCAG AA on bone and ink; the clay accent is used
  for emphasis, not small body copy on cream.
- A full axe / Lighthouse pass is still recommended before production.

## Imagery

Generated imagery was unavailable, so eight free-licence **Pexels**
photographs were downloaded into `assets/` (no hotlinks). A desaturate / sepia
grade unifies the set; daylight shots get a heavier grade so they sit beside
the darker interior work.

Pexels photo IDs: `6390225` (hero), `36877065` (studio), `16779446` (strength),
`6389080` (conditioning), `4804327` (mobility), `35495086` (recovery),
`39100209` (detail), `6389867` (floor).

Replace with the studio's own photography before any real launch; keep the
same aspect ratios (hero 3:2 or wider, programme stills 5:4, portraits 4:5).

## Known limitations

- The trial form does not send or store anything; it is a front-end demo only.
- The map is a drawn, offline-safe panel with a working Google Maps link, not a
  live embedded map.
- Google Fonts load from a CDN when online; offline the site falls back to
  Helvetica/Arial and Georgia.
- Contact details, prices, coaches, and social accounts are fictional.
- No backend, CMS, booking system, payments, or analytics.
- GitHub Actions prints a Node 20 deprecation annotation (actions forced onto
  Node 24). It does not affect the deployment.

## Suggested next steps

1. Swap in the real logo, photography, and contact details.
2. Connect the form to email/CRM and add spam protection.
3. Add a live booking system if sessions are to be reserved online.
4. Replace the drawn map with an embedded map once a real address exists.
5. Run Lighthouse and axe, then fix any remaining contrast or semantics issues.
