# Basalt Athletic — Build Plan

## Pages

| File | Purpose |
|---|---|
| `index.html` | Hero, club statement, numbers, three programmes, the studio, sample week, member quote, CTA |
| `training.html` | Five programmes in detail, day-by-day timetable, membership tiers, FAQ |
| `about.html` | Story, numbers, principles, facilities, coaches |
| `contact.html` | Trial form (validated), contact details, hours, location panel |

## Fictional data

- Founded 2018 by Priya Sethi, a former national-level rower.
- 6,200 sq ft in Mathuradas Mill Compound, Lower Parel, Mumbai 400013.
- 300-member cap; coach ratio 1:6 in group sessions; 62 sessions a week.
- Phone +91 22 4890 2100 · WhatsApp +91 98200 67421.
- Email train@basaltathletic.in · Instagram @basalt.athletic.
- Membership: Off-Peak ₹7,500/mo, House ₹12,500/mo, Private from ₹4,800/session.
- Trial: two coached sessions for ₹1,500.
- Coaches: Priya Sethi (founder, strength), Rohan Kapadia (strength), Meera Joshi (conditioning & recovery).

## Programme table

| # | Programme | Length | Cap | Focus |
|---|---|---|---|---|
| 01 | Strength | 60 min | 6 | Barbell fundamentals, squat/bench/deadlift/press |
| 02 | Engine | 45 min | 8 | Rowing, bikes, sleds, intervals |
| 03 | Hybrid | 60 min | 6 | Strength + conditioning in one block |
| 04 | Mobility | 40 min | 8 | Hips, shoulders, ankles, breath |
| 05 | Private | 60 min | 1 | 1:1 coaching and programme |

Recovery room (sauna, cold plunge) included with membership.

## Colour tokens

| Token | Value | Use |
|---|---|---|
| `--bone` | `#f2eee5` | page ground |
| `--bone-2` | `#e9e3d6` | alternating sections |
| `--ink` | `#151713` | dark sections, primary text |
| `--clay` | `#b2542c` | one accent: rules, labels, buttons |
| `--clay-ink` | `#8e3d1c` | small accent text on light (AA) |
| `--clay-soft` | `#d98a5f` | accent on dark (AA) |
| `--stone` | `#5f5b51` | body secondary text (AA) |

## Type

- Display/body: Archivo (400/500/600/700), tight tracking on headings.
- Emphasis: Instrument Serif italic for hero line, pull quotes, big numerals.
- Labels: 11px uppercase, 0.22em tracking.

## Imagery

Eight local Pexels photographs (free licence, downloaded): hero (industrial
training room), studio (light-filled floor), strength (chalk), conditioning
(rowing), mobility (stretch), recovery (sauna), detail (plate), floor (rower).
Unified with a subtle desaturate/sepia grade.

## Interactions

- Sticky header state on scroll.
- Full-screen mobile menu, Escape to close, focus returns to toggle.
- Scroll reveals with reduced-motion fallback.
- Timetable day tabs (ARIA tablist, arrow keys optional, click + keyboard).
- Trial form: inline errors, live status, demo-only success state.
- Decorative SVG icons hidden from assistive tech.

## Checks

- Puppeteer screenshots at 1440px and 390px.
- Link/image/console audit across four pages.
- Contrast check on all small-text colour pairs.
- Push to GitHub, deploy via Actions to Pages, verify live URLs.
