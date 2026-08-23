# CollegeOS deck: run sheet

## Open it

Double-click `index.html`.

Better (recommended for the real pitch, so the embedded live site behaves like a normal browser tab):

```bash
npx --yes serve E:\LPPT -l 4321
```

then open `http://localhost:4321`.

## Before every pitch, edit ONE file

`assets/config.js`

| Field | What it does |
|---|---|
| `collegeName` | the name on the climax slide ("What would ___ look like with CollegeOS?") |
| `collegeDomain` | used in `student@…` identity slides |
| `collegeAccent` | one hex colour, repaints the entire deck |
| `demoUrl` | the live CollegeOS site the demo slides embed |
| `showCommercials` | `false` removes the cohort, price and why-price slides entirely |
| `cohortSize`, `cohortOnboarded`, `price`, `pricePeriod` | the commercial numbers; `cohortOnboarded` lights the slot row on the cohort slide |
| `presenterName`, `presenterEmail`, `presenterPhone` | the signature line on the closing slide; leave any of them empty to hide it |

Save, refresh. Nothing else to edit.

## Keys

| Key | Action |
|---|---|
| `→` `space` `PgDn` | next (reveals step-by-step where a slide has steps) |
| `←` `PgUp` | back |
| `↓` `↑` | skip a whole slide (ignore steps) |
| `O` | overview grid, click any slide to jump |
| `B` | blackout, use it right before the demo |
| `F` | fullscreen |
| `Home` / `End` | first / last |
| click | next (disabled on demo slides so you can use the live site) |

URL carries the position: `#/12`. Refresh keeps your place.

## The demo slides

Two slides embed the live product: the homepage (8) and the branding change (25). Everything else in the demo is a screenshot from `assets/shots/`, so there is no login to perform on stage.
They are real iframes, so you click inside them exactly as rehearsed.

- The site loads one slide ahead, so it is already warm when you arrive.
- Every demo slide has **Open in new tab** in the top right. Use it if the frame is slow, if in-frame login misbehaves, or if you'd rather present from a real tab.
- If the frame fails to load in 9 seconds, the slide swaps to a fallback card with the link, so there is no dead air.

**Rehearse the in-frame login once on the actual pitch wifi.** Some browsers restrict cross-site cookies inside iframes; if login doesn't stick in the frame, present that act via the new-tab button.

## Demo map: memorize these words

```
LOOK  →  PROVE  →  MAKE IT THEIRS  →  ASK
```

LOOK is the live homepage (slide 8). PROVE is the fourteen portal and admin screenshots (10-24). MAKE IT THEIRS is the live branding change (25). ASK is the closing slide (36).

## Pacing (22 min)

| Section | Slides | Target |
|---|---|---|
| Problem | 1-4 | 3 min |
| Product | 5-6 | 2 min |
| Demo and proof | 7-25 | 9 min |
| Microsoft | 26-30 | 3 min |
| Offer and close | 31-36 | 3 min |

## Never say

- "We're replacing your ERP." → "We're connecting the digital experience around your existing systems."
- "Microsoft gives us 20,000 free A3 licences." → "Student Use Benefit eligibility and entitlement will be confirmed under the institution's Microsoft education agreement."
- "All your data will be in India." → not until tenant/data-residency is actually configured.
- "The AI will answer anything." → "The assistant helps users access institutional information, with controls around what it can use."
- "Only 10 spots left!" → "The founding cohort is ten colleges. Two are on board, eight are open."

## Deploying it (optional)

It is plain static files. `vercel deploy` from `E:\LPPT`, or drop the folder into any static host. No build step.
