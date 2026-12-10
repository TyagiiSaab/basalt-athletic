# Basalt Athletic

A four-page demo website for a fictional strength and conditioning club in Lower Parel, Mumbai.

Static HTML, CSS, and JavaScript. No build step, no dependencies, no framework. Photography is stored locally in `assets/`, so the site works offline apart from the Google Fonts request.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — hero, manifesto, numbers, three programmes, the studio, a member quote, sample week, trial CTA |
| `training.html` | Five programmes, the live weekly timetable, membership tiers, FAQ |
| `about.html` | Story, principles, facilities list, coaches |
| `contact.html` | Trial form with validation, contact details, hours, and a drawn map panel |

## Run locally

```bash
python -m http.server 8130
```

Then open <http://localhost:8130>.

## Structure

```
assets/        locally stored photography
css/           styles.css (tokens, shell), components.css, pages.css
js/main.js     header state, mobile nav, scroll reveal, timetable tabs, form validation
.github/       GitHub Pages deployment workflow
brief.md       design direction
plan.md        page map and fictional data
DELIVERY.md    handover notes
```

## Deploy

Pushing to `main` triggers `.github/workflows/deploy.yml`, which publishes the repository root to GitHub Pages.

## Note

Everything on the site is fictional: the studio, coaches, prices, phone numbers, and social accounts. It is a demonstration piece, not a real business.
