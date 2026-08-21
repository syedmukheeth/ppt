# CollegeOS deck — run sheet

## Open it

Double-click `index.html`.

Better (recommended for the real pitch, so the embedded live site behaves like a normal browser tab):

```bash
npx --yes serve E:\LPPT -l 4321
```

then open `http://localhost:4321`.

## Before every pitch — edit ONE file

`assets/config.js`

| Field | What it does |
|---|---|
| `collegeName` | the name on the climax slide ("What would ___ look like with CollegeOS?") |
| `collegeDomain` | used in `student@…` identity slides |
| `collegeAccent` | one hex colour, repaints the entire deck |
| `demoUrl` | the live CollegeOS site the demo slides embed |
| `showCommercials` | `false` removes the cohort, price and why-price slides entirely |
| `cohortSize`, `price`, `pricePeriod` | the commercial numbers |
| `talkMinutes` | timer turns amber past this |

Save, refresh. Nothing else to edit.

## Keys

| Key | Action |
|---|---|
| `→` `space` `PgDn` | next (reveals step-by-step where a slide has steps) |
| `←` `PgUp` | back |
| `↓` `↑` | skip a whole slide (ignore steps) |
| `O` | overview grid — click any slide to jump |
| `S` | speaker notes drawer |
| `T` | start / stop the talk timer |
| `B` | blackout — use it right before the demo |
| `F` | fullscreen |
| digits then `Enter` | jump to slide number |
| `Home` / `End` | first / last |
| `?` | keyboard help panel |
| click | next (disabled on demo slides so you can use the live site) |

URL carries the position: `#/12`. Refresh keeps your place.

## The demo slides

Five slides embed the live product: homepage, departments, branding, student login, access denied.
They are real iframes — you click inside them exactly as rehearsed.

- The site loads one slide ahead, so it is already warm when you arrive.
- Every demo slide has **Open in new tab** in the top right. Use it if the frame is slow, if in-frame login misbehaves, or if you'd rather present from a real tab.
- If the frame fails to load in 9 seconds, the slide swaps to a fallback card with the link — no dead air.

**Rehearse the in-frame login once on the actual pitch wifi.** Some browsers restrict cross-site cookies inside iframes; if login doesn't stick in the frame, present that act via the new-tab button.

## Demo map — memorize these six words

```
LOOK  →  CHANGE  →  LOGIN  →  BREAK  →  ASK  →  CLOSE
```

## Pacing (22 min)

| Section | Slides | Target |
|---|---|---|
| Problem | 1–5 | 3 min |
| Product | 6–8 | 4 min |
| Live demo | 9–19 | 10 min |
| Microsoft + AI | 20–29 | 4 min |
| Cohort + offer + close | 30–37 | 2 min |

Press `T` when you start talking.

## Never say

- "We're replacing your ERP." → "We're connecting the digital experience around your existing systems."
- "Microsoft gives us 20,000 free A3 licences." → "Student Use Benefit eligibility and entitlement will be confirmed under the institution's Microsoft education agreement."
- "All your data will be in India." → not until tenant/data-residency is actually configured.
- "The AI will answer anything." → "The assistant helps users access institutional information, with controls around what it can use."
- "Only 10 spots left!" → "We're opening an initial 10-college founding cohort."

## Deploying it (optional)

It is plain static files. `vercel deploy` from `E:\LPPT`, or drop the folder into any static host. No build step.
