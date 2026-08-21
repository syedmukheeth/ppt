# CollegeOS — Presentation Preparation

Everything you need for the pitch, in one file.
Deck lives at `index.html` (37 slides). Run sheet for keys is in `RUN.md`.

---

## 0. The pitch in one sentence

> "Today, college information is everywhere. CollegeOS brings the college experience together, and Microsoft gives that experience an institutional identity."

If you forget everything else, this is the pitch.

### The emotional sequence you are engineering

```
"That's a problem."
   → "That's happening in our college."
      → "Oh, they solved it."
         → "Wait, this can become our college?"
            → "Microsoft identity too?"
               → "Only 10 colleges?"
                  → "₹30K/year?"
                     → "Let's discuss."
```

You are not presenting slides. You are walking a director through a problem they already live with, then showing them the thing you built.

---

## 1. Timing — 22 minutes + Q&A

| Section | Slides | Target | Do not |
|---|---|---|---|
| Problem | 1–5 | 3 min | Do not rush. The pauses are the product. |
| Product | 6–8 | 4 min | Do not list features. |
| **Live demo** | 9–19 | **10 min** | Do not show twenty screens. Show one student's story. |
| Microsoft + AI | 20–29 | 4 min | Do not promise licence counts. |
| Cohort + offer + close | 30–37 | 2 min | Do not say "thank you". |

Press `T` when you start speaking. The timer turns amber at 22 minutes.

---

## 2. Design system

You did not pick colours and fonts to look nice. You picked them so a director sitting 4 metres from a projector can read every word, and so the deck does not look like a student project.

### Colour

| Token | Hex | Where it is used | Why |
|---|---|---|---|
| Canvas | `#05070C` | every slide background | Near-black with a blue bias. Pure black on a projector crushes to a dead hole and shows every dust mark; this reads as depth. |
| Surface | `#10151F` → `#080B12` | card gradients | Two steps of elevation only. More steps = visual noise. |
| Line | `#212837` / `#2C3548` | borders, diagram strokes | Visible on a projector, invisible on a laptop — deliberately calibrated to the weaker medium. |
| Text | `#EEF1F7` | headlines and body | Off-white, not `#FFF`. Pure white on near-black vibrates and tires the eye within minutes. |
| Muted | `#9AA3B6` | supporting copy | ~7:1 contrast. Readable, clearly secondary. |
| Dim | `#69738A` | footnotes, HUD | Deliberately quiet. Legal footnotes should not compete. |
| **Accent** | `#6E8BFF` | one idea per slide | Electric indigo. Close enough to Microsoft's blue to feel adjacent, far enough to stay yours. |
| Accent 2 | `#A78BFA` | gradients only, never text alone | Adds dimension on the wordmark and progress bar. |
| Amber | `#F5B851` | the 70.5% attendance warning, timer overrun | The only "problem" colour in the deck. Because it appears once, it lands. |
| Green | `#56D98A` | eligibility, the inclusion ticks | Only for things that are true and good. |

**The rule:** one accent per slide. If everything is highlighted, nothing is.

### Type

| Role | Family | Weight | Why |
|---|---|---|---|
| Display — headlines, stats, card titles | **Space Grotesk** | 400–700 | Geometric with slight character. Reads as a modern product company, not a template. |
| Body — ledes, notes, lists | **Inter** | 300–600 | Designed for screens. Holds up at small sizes on a bad projector. |
| Labels — kickers, diagrams, URLs, HUD | **JetBrains Mono** | 400–500 | Monospace signals "system / technical". Wide letter-spacing turns labels into structure, not decoration. |

Three families, three jobs. Never mix roles.

Sizes are fluid (`clamp()`), so the deck fits 1366×768, 1440×810 and 1920×1080 without a single slide overflowing — verified.

> **Fonts load from Google Fonts.** If the pitch room has no internet, the deck falls back to Segoe UI / system fonts and still looks correct — but the demo needs internet anyway, so treat wifi as a hard requirement and carry a hotspot.

### Motion

- Slides: 560ms, ease-out, 22px rise. Fast enough not to wait, slow enough to feel intentional.
- Reveals: content appears blurred → sharp, one press at a time. Use it to control what they are looking at while you speak.
- Diagrams: connector lines draw themselves in 1.1s when the slide lands.
- Grain: 3.5% noise over everything. Kills projector colour banding.
- `prefers-reduced-motion` is respected — everything becomes instant.

---

## 3. Slide-by-slide script

`→` = press the right arrow. Where a slide has reveals, each `→` shows one more element — that is deliberate; do not click ahead of your own sentence.

Press `S` any time to see these notes on your screen.

### SECTION 1 — THE PROBLEM (slides 1–5)

**Slide 1 — "Where does a student go when they need something?"**

> "Before I show you CollegeOS, I want you to think about a normal student for a moment."
> "They want to check attendance. Where do they go?"

*Pause. Count to two.*

> "They need previous question papers?" … "Notes?" … "Results?" … "Placement opportunities?" … "College notices?"
> "Is all of that available to them in one place?"

**Do not answer for them.** `→`

**Slide 2 — The fragmented map**

> "The problem isn't that colleges don't have technology."
> "They have websites. They have ERP systems. They have WhatsApp groups. They have Excel sheets. They have PDFs. They have different portals."
> "The problem is that the student experiences all of them as separate worlds."

`→`

**Slide 3 — The student's week** (5 reveals)

Reveal one day per press, while you say the day. Then:

> "None of these are difficult problems individually. But together, they create friction every single day."
> "And that's where we started."

**Slide 4 — Student / Faculty / College** (3 reveals)

> "So we stopped looking at this as a website problem. We started looking at it as a college experience problem."

**Slide 5 — "What if the college had one digital layer?"**

Say nothing for three seconds. `→` reveals the four lines. Read them slowly. `→`

### SECTION 2 — THE PRODUCT (slides 6–8)

**Slide 6 — COLLEGEOS**

> "That's what CollegeOS is."
> "It combines the public college website, the college's content management layer and role-based student, faculty and administrative experiences into one platform."

**Slide 7 — Architecture**

> "The public sees the college. The college controls its content. Students and faculty get their own experiences. And the information belongs to one connected platform."

Do not narrate the diagram box by box.

**Slide 8 — "Let me show you."**

Stop talking. `→`

### SECTION 3 — THE LIVE DEMO (slides 9–19)

The six words: **LOOK → CHANGE → LOGIN → BREAK → ASK → CLOSE**

**Slide 9 — LIVE: homepage** *(the real site, inside the deck)*

Scroll slowly: hero → programmes → departments → admissions → placements → campus → footer.

> "This is the public experience."
> "But the interesting part isn't just how it looks. It's what the college can control behind it."

**Slide 10 — LIVE: department page + dark mode**

Open one department page. Show the section rail. Toggle dark mode. Move on — do not linger.

**Slide 11 — LIVE: make it their college** ← *the strongest moment in the deck*

> "Can I use your college as an example?"

Change: college name → logo → primary colour → accent colour. Save. Refresh.

**Then stop talking. Let them look.**

> "Same platform. Different institution."
> "The college doesn't need a developer every time it wants to change its identity."

**Slide 12 — "What does a student actually see?"** → then log in.

**Slide 13 — LIVE: student login → dashboard**

> "This is not a generic dashboard. This is the student's view of their college."

Attendance → **88.5% overall, then Computer Networks at 70.5% with a warning.**

> "The student doesn't just see an attendance percentage. They can see where they actually need to take action."

Then results. Then resources. Then placements — 5 of 6 eligible.

**Slide 14 — The four numbers**

> "The system turns academic data into something the student can act on."

**Slide 15 — Resources & placements**

> "The objective is simple: information that belongs to the institution shouldn't disappear inside someone's WhatsApp chat."
> "There may be six drives in the system, but this particular student is eligible for five."

**Slide 16 — Faculty**

> "We don't want to give faculty another system to maintain. We want to reduce the scattered work they're already doing."

Move on quickly.

**Slide 17 — Placement officer**

> "Instead of managing placement information across spreadsheets, documents and messages, the placement workflow becomes part of the institution's digital system."

**Slide 18 — LIVE: /admin → access denied**

Still logged in as the student, type `/admin` in the address bar.

> "And this isn't just a hidden button. The access control is enforced at the application and server level."

**No RBAC lecture.** One sentence, then move.

**Slide 19 — The college controls its own platform**

Show CMS, departments, notices, admissions, enquiries, branding.

> "The website shouldn't become a developer dependency."

Then submit the contact form and show it arriving in admin.

> "A student or parent enquiry doesn't just disappear into an email. It becomes part of the college workflow."

### SECTION 4 — MICROSOFT + AI (slides 20–29)

**Slide 20 — "But there is one more problem."** → "Who is the student's digital identity?"

Microsoft enters *here*, not at the start. They now understand what CollegeOS is, so identity reads as the missing piece rather than a vendor pitch.

**Slide 21 — Too many identities**

> "We realised that connecting the college experience isn't complete if every student still has a different login everywhere."
> "A modern college should be able to give every student and faculty member an institutional digital identity."

**Slide 22 — student@college.ac.in** (3 reveals)

> "This is where Microsoft 365 becomes part of the CollegeOS vision."
> "Instead of CollegeOS becoming another username and password, we can use the college's Microsoft identity as the authentication layer."

**Slide 23 — Sign-in flow** — say this one slowly, the distinction matters:

> "The student signs in using the official college identity. Microsoft handles authentication. CollegeOS handles the college experience and permissions."

**Slide 24 — Microsoft is not the product**

> "We're not trying to build another Microsoft. We're building the college-specific experience on top of an institutional productivity and identity ecosystem."

**Slide 25 — The future college** → "One college. One digital experience."

**Slide 26 — Roadmap** (3 reveals)

> "We're starting with identity because that's the foundation. Then we'll connect the services that actually matter to the college."

**Slide 27 — Ask your college**

> "Instead of asking students to search through multiple places, what if they could simply ask their college?"

**Hand them the phone.** "Ask it something." Let them type. Do not hover.

**Slide 28 — AI with a rule**

> "The goal isn't to put a generic chatbot on a college website. The goal is to make institutional information easier to access."

**Slide 29 — The whole system** — one sentence, then move.

### SECTION 5 — THE CLOSE (slides 30–37)

**Slide 30 — "What would [their college] look like with CollegeOS?"**

Set `collegeName` in `assets/config.js` before the meeting so their name is on the screen.

> "Everything you've seen can be adapted around the institution's actual structure and workflows."

Then stop.

**Slide 31 — Founding cohort**

> "We don't want to onboard hundreds of colleges and then discover that every institution has a different workflow. We want to work closely with a small initial group. So we're opening the first rollout to 10 colleges."

**Slide 32 — The offer** (8 reveals — let the inclusions stack up while you stay quiet)

**Slide 33 — Why this price**

> "This isn't a ₹30,000 website redesign. It's an annual CollegeOS platform subscription."
> "The website is only the public layer. Behind it is the CMS, student experience, faculty experience, administration and the ongoing platform."
> "Microsoft licensing, where required, would be separately quoted based on the institution's licensing arrangement."

Do not defend the price. Explain what they are buying, then stop.

**Slide 34 — The comparison** — never attack their ERP.

> "We don't need to throw away what already works. We need to connect the experience around it."

**Slide 35 — Not "replace your ERP"** — this kills the biggest objection before they raise it.

**Slide 36 — The next step** — six steps, starting with one college.

**Slide 37 — Close**

> "Your college already has the information. CollegeOS brings the experience together."

**Then stop talking.** Whoever speaks first after the close, loses.

---

## 4. Objection handling

Rehearse these out loud. One or two sentences each — long answers read as nervous.

**"Why do we need this? We already have a website."**
> "You have a website for the public. What you don't have is a single place where a student can answer their five daily questions. That's the layer we're adding."

**"We already have an ERP."**
> "Good — keep it. We're not replacing your ERP. CollegeOS is the experience layer around your existing systems. Where integration is useful, we integrate."

**"Why ₹30,000?"**
> "It's an annual platform subscription, not a website project. Website, CMS, student experience, faculty experience, administration, plus maintenance and updates for the year."

**"How does Microsoft SSO work?"**
> "The student clicks 'Continue with Microsoft'. Microsoft Entra ID authenticates them over standard OAuth 2.0 / OpenID Connect. CollegeOS receives the verified identity and applies the role and permissions. We never handle their password."

**"What about our student data?"**
> "College data belongs to the college. Access is role-enforced at the server, not hidden in the UI — you saw that with the /admin test. Hosting, backup and data-handling terms get written into the agreement before onboarding."
> Do **not** promise data residency in India until the tenant is actually configured.

**"What if the AI gives wrong information?"**
> "The assistant is designed to answer from college information, with controls around what it can use and what it's allowed to answer. We don't want a model inventing college policy — that's a product rule, not an afterthought."

**"What happens if you disappear?"**
> "Fair question. The content and data stay the college's. We'd agree an export and handover clause in the contract, and the founding cohort gets that in writing."

**"Why should we be one of the first 10?"**
> "Because the first ten shape the product. Your workflows get built in rather than worked around, and you get direct access to us instead of a support queue."

**"Can we see it with our own data?"**
> "Yes — that's exactly what the onboarding step is. We start by understanding your current systems, then configure around them."

---

## 5. Five things you must never say

| ❌ Never | ✅ Instead |
|---|---|
| "We're replacing your ERP." | "We're connecting the digital experience around your existing systems." |
| "Microsoft gives us 20,000 free A3 licences." | "Student Use Benefit eligibility and entitlement will be confirmed under the institution's Microsoft education agreement." |
| "All your data will be in India." | Say nothing about residency until the tenant configuration is confirmed. |
| "The AI will answer anything." | "The assistant helps users access institutional information, with appropriate controls around what it can use." |
| "Only 10 spots left!" | "We're opening an initial 10-college founding cohort." |

Every Microsoft slide already carries the footnote: *Licensing, Student Use Benefit and eligibility subject to Microsoft's education licensing terms and the institution's agreement.* Do not contradict your own slide.

---

## 6. Seven power lines — memorise these, not the deck

1. "The problem isn't that colleges don't have technology. The problem is that the experience is fragmented."
2. "A student shouldn't need five different places to answer five basic college questions."
3. "WhatsApp is good for conversation. CollegeOS is where institutional information can live."
4. "The college shouldn't need a developer every time it wants to update its own website."
5. "We're not trying to replace everything that already works. We're connecting the experience around it."
6. "Microsoft gives the institution the identity and productivity layer; CollegeOS gives it the college-specific experience."
7. "We're not selling a website. We're providing the CollegeOS platform for the institution."

---

## 7. Three-day preparation plan

### Day 1 — Story

- Read this file end to end, once, silently.
- Then present slides 1–19 **out loud, standing up**, with the deck open. Not in your head. Out loud.
- Fix anything you stumble on by changing the *slide*, not by memorising harder.
- Evening: full run 1–37, out loud, timed. Expect 30+ minutes the first time. That's normal.

### Day 2 — Demo

Run the demo sequence until it is muscle memory:

```
HOMEPAGE → DEPARTMENT → DARK MODE → BRANDING CHANGE → STUDENT LOGIN
→ ATTENDANCE → RESULTS → RESOURCES → PLACEMENTS → FACULTY
→ PLACEMENT OFFICER → /admin DENIED → CMS → CONTACT FORM → AI
```

- Do it **three times**. Third time, no notes.
- **Log in inside the iframe at least once** — if the browser blocks the in-frame session, you'll use the "Open in new tab" button on that slide instead. Find that out today, not in the meeting.
- Time the demo alone. If it exceeds 10 minutes, cut screens, not sentences.

### Day 3 — Nerves

- Morning: full presentation standing, no notes, only the six demo words on a piece of paper.
- Afternoon: someone plays director and fires the section 4 objections at you at random.
- Evening: **do not touch the deck.** Re-reading it the night before makes you perform it. You want to talk, not recite.

Last time went badly because you were performing a presentation. This time you are walking someone through a problem they already have.

---

## 8. Pitch-day checklist

**The night before**

- [ ] `assets/config.js` → set `collegeName`, `collegeDomain`, and `collegeAccent` (their brand colour, if you can find it)
- [ ] Decide `showCommercials` — `true` shows cohort + price; `false` removes those three slides for a first meeting
- [ ] Confirm with your founder that ₹30,000 and the 10-college cohort are approved to say out loud
- [ ] Full run, out loud, under 25 minutes
- [ ] Laptop charged. Charger packed.

**Thirty minutes before**

- [ ] Open the deck, press `F` for fullscreen
- [ ] Walk to slide 9 and back so the live site is already warmed in the frame
- [ ] Log in as the student once so the session is live
- [ ] Phone ready for the AI moment, screen bright, notifications off
- [ ] Hotspot on standby
- [ ] Close every other tab, mute notifications, set laptop to never sleep

**In the room**

- [ ] Press `T` when you start
- [ ] `B` blacks the screen — use it when you want them looking at you, not the wall
- [ ] `?` shows the controls if you blank
- [ ] Speak to the director, not the projector
- [ ] After the close: silence. Let them respond first.

---

## 9. If something breaks

| Problem | Do this |
|---|---|
| Live site slow or blank in the frame | Click **Open in new tab** on that slide. Keep talking while it loads. |
| In-frame login won't stick | Present the login act from a real browser tab, alt-tab back to the deck. Rehearse this once. |
| No internet at all | Demo is dead — do not fake it. Say: "I'd rather show you the live product than a screenshot; can we do a 20-minute follow-up call where I walk you through it?" Then pitch slides 1–8 and 20–37 and book the follow-up. That is a better meeting than a broken demo. |
| Projector washes out the colours | Press `F` for fullscreen; the dark canvas and off-white text are already tuned for weak projectors. Do not switch to a light theme mid-pitch. |
| You lose your place | `O` for the overview grid, click the slide you want. |
| They jump ahead ("what's the price?") | Answer in one line — "₹30,000 a year for the platform" — then: "Can I show you what that includes? It'll take four minutes." Get back to the demo. |
