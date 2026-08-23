# CollegeOS: presentation preparation

Everything you need for the pitch, in one file.
Deck lives at `index.html` (36 slides). Run sheet for keys is in `RUN.md`. The deck has no speaker-notes panel, so this file is the script.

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

## 1. Timing: 22 minutes + Q&A

| Section | Slides | Target | Do not |
|---|---|---|---|
| Problem | 1-4 | 3 min | Do not rush. The pauses are the product. |
| Product | 5-6 | 2 min | Do not list features. |
| **Demo and proof** | 7-25 | **9 min** | One screen, one sentence. Do not narrate every tile. |
| Microsoft | 26-30 | 3 min | Do not promise licence counts or discount percentages. |
| Offer and close | 31-36 | 3 min | Say the price once. Say thank you once, at the very end. |

---

## 2. Design system

You did not pick colours and fonts to look nice. You picked them so a director sitting 4 metres from a projector can read every word, and so the deck does not look like a student project.

### Colour

Warm sand on ink. The point of the palette is that it does not look like a startup deck: no blue-to-violet gradient, no glow, one warm accent used once per slide.

| Token | Hex | Where it is used | Why |
|---|---|---|---|
| Stage | `#06070A` | every slide background | Near-black with a faint warm cast. Pure black on a projector crushes to a dead hole; this reads as depth. |
| Surface | `#0D0F14` / `#12151C` | cards, screenshot chrome | Two steps of elevation only. More steps is visual noise. |
| Line | `#232A33` / `#333B47` | hairlines, borders, diagram strokes | Visible on a projector, near-invisible on a laptop. Calibrated to the weaker medium on purpose. |
| Text | `#F2EEE6` | headlines and body | Warm off-white, not `#FFF`. Pure white on near-black vibrates and tires the eye within minutes. |
| Muted | `#A9A398` | supporting copy | 8:1 contrast. Readable, clearly secondary. |
| Dim | `#847D71` | footnotes, HUD, screenshot urls | 4.9:1, which clears AA at the small mono sizes these use. Do not use it for body copy. |
| **Accent** | `#D8A24A` | one idea per slide | Sand and brass. Institutional rather than SaaS, and it is the colour a college crest is more likely to carry than azure. |
| Accent 2 | `#EBC98A` | rare, for a lighter brass tint | Used sparingly; never as text on its own. |
| Data | `#2E8FFF` | diagrams only | Blue survives where it genuinely reads as "system". It never appears as a brand colour. |
| Warn | `#C75F3E` | the one problem state | Terracotta, not red. Appears once, so it lands. |
| OK | `#6FBF8B` | eligibility and inclusion ticks | Only for things that are true and good. |

**The rule:** one accent per slide. If everything is highlighted, nothing is.

`collegeAccent` in `assets/config.js` overrides `--accent` at runtime, so setting a college brand colour there repaints the whole deck. If you use their colour, check it against `#06070A` first: below about 4.5:1 it will disappear on a weak projector.

### Type

| Role | Family | Weight | Why |
|---|---|---|---|
| Display: headlines, card titles, rail entries | **Fraunces** | 400-600 | A serif with low stroke contrast, so it survives a bad projector where a Didone would not. Serif headlines read institutional and considered. Almost no pitch deck uses them, which is exactly the point. |
| Body: ledes, lists, captions | **Inter** | 300-600 | Designed for screens. Holds up at small sizes in a badly lit room. |
| Labels: kickers, diagrams, urls, HUD | **JetBrains Mono** | 400-500 | Monospace signals "system". Wide letter-spacing turns labels into structure rather than decoration. |

Three families, three jobs. Never mix roles.

Sizes are fluid (`clamp()`), verified with every reveal shown at 1280x720, 1366x768 and 1920x1080 without a single slide overflowing.

> **Fonts load from Google Fonts.** With no internet the display stack falls back to Georgia and the body to Segoe UI. That was tested: nothing overflows, and the deck still reads as deliberate. The demo needs internet anyway, so treat wifi as a hard requirement and carry a hotspot.

### Screens

The thirteen product screenshots sit inside a browser chrome frame: three dots and the url of the page being shown, drawn by `deck.js` from each figure's `data-url`. The urls use `{{collegeDomain}}`, so they carry the college you set in config. This is what stops them reading as pasted images.

### Motion

- Slides: 420ms, ease-out, an 18px rise. No zoom: the subtle scale-in is a generated-deck tell.
- Reveals: one press at a time, 420ms. Use it to control what they are looking at while you speak.
- Diagrams: connector lines draw themselves when the slide lands.
- `prefers-reduced-motion` is respected. Everything becomes instant.

---

## 3. Slide-by-slide script

`→` = press the right arrow. Where a slide has reveals, each `→` shows one more element. That is deliberate. Do not click ahead of your own sentence.

36 slides. Two of them are the live product; everything else in the demo section is a screenshot, so the only things that can fail on stage are the two you chose.

### SECTION 1: the problem (slides 1-4)

**Slide 1: "Where does a student go when they need something?"** (1 reveal)

> "Before I show you anything, think about one ordinary student in your college."
> "They want to check their attendance. Where do they go?"

*Pause. Count to two.*

`→` reveals the list.

> "Question papers? Notes? Results? Placements? Notices?"
> "Is all of that in one place for them?"

**Do not answer for them.**

**Slide 2: where the student actually goes** (6 reveals)

One place lands per press. Say the need, then where they go, then press again.

> "Attendance? An Excel sheet the class in charge forwards on WhatsApp."
> "Notes? A group chat, somewhere above message 400."
> "Question papers? A senior's phone."
> "Results? A different portal, with a different password."
> "Notices? A PDF someone screenshotted."

The last press draws the lines between them.

> "Every one of these problems already has a solution. The college paid for most of them."
> "None of them live in the same place, so the student is the one holding it together."

**Slide 3: it is not only the student** (4 reveals)

One card per press. Read the role line, then one or two of the points under it. Do not read all ten.

> Student, looking for information: "Five things to find, five different places."
> Faculty, keeping the records: "Attendance goes into a register, then Excel, then WhatsApp. The list of students below 75% is made by hand. Internal marks typed twice, once in a sheet and once on the university portal."
> The college, waiting on someone else: "One notice on the website means calling the developer. A small update waits days. And an enquiry nobody follows up is a seat the college does not fill."

**The faculty card is the one that lands with a director. Slow down there.** If a HOD or senior faculty member is in the room, stop and ask: "Is that how it works here?" Their example beats anything on the slide.

Last press:

> "This is not one person's problem. It is how the college runs."

**Slide 4: "What if the college had one digital layer?"** (1 reveal)

Say nothing for three seconds. `→` reveals the four lines. Read them slowly.

### SECTION 2: the product (slides 5-6)

**Slide 5: COLLEGEOS** (1 reveal)

> "That is what CollegeOS is."
> "The public website, the college's own control panel, and role-based experiences for students, faculty and administration. One platform."

**Slide 6: the new college experience** (no reveals)

> "The public sees the college. The college controls its content. Students, faculty and admin each get their own view."

Do not narrate the diagram box by box. One sentence, then move.

### SECTION 3: the demo (slides 7-25)

**Slide 7: "Let me show you."**

Stop talking. `→`

**Slide 8: LIVE homepage** *(real site, inside the deck)*

Scroll slowly: hero → programmes → departments → admissions → placements → campus → footer.

> "This is the public experience."
> "The part that matters is what the college can control behind it."

**Slide 9: "What does a student actually see?"**

One line, then move into the screenshots.

**Slides 10 to 14: the student portal** (1 reveal each)

No live login. These are real screens captured beforehand. One screen, one sentence, press, move. Ninety seconds for all five.

**Slide 10, dashboard.** Let them read it for two seconds before you speak.

> "Same student. Attendance, CGPA, drives, notices. One screen, one login."
> "And the first thing the college tells them is the thing they needed to know: they are below 75% in one subject."

**Slide 11, attendance.** Callback to the register-Excel-WhatsApp line from slide 3.

> "Subject by subject. 239 of 270 classes. One subject short, marked in red."
> "The list your faculty makes by hand every month is just the first screen the student sees."

**Slide 12, results.**

> "Every semester, every grade, the CGPA. No second portal, no password reset."

**Slide 13, placements.** The eligibility number is the point, not the company names.

> "Nine drives are open. The system has already worked out that this student qualifies for one."
> "Nobody filtered that list by hand, and no student found out after the form closed."

**Slide 14, notices.**

> "The same notice that used to arrive as a screenshot. Now it has a date, a tag and a source."

**Slide 15: "Now the same thing, for the faculty member."** (1 reveal)

> "Register, then Excel, then WhatsApp. That was the old week."

**Slides 16 to 20: the faculty portal** (1 reveal each)

This is the section a HOD will judge you on. Do not rush it.

**Slide 16, faculty dashboard.**

> "Six classes, fifty students, seven shortages. Nobody counted them by hand."
> "Registers not started: zero. The college can see that mid-semester, not at the end."

**Slide 17, my classes.**

> "Every class in one list. Next to each one: how many are marked, how many are short."

**Slide 18, marking attendance.** The payoff for slide 3.

> "Classes conducted goes in once, at the top. Attendance per student below it. The percentage is calculated as it is typed."
> "Marks are the same screen, second tab. Nothing is entered twice, and nothing is forwarded to anyone."

If asked about editing after submission, do not promise a workflow you have not built. Say: "Edit rules and lock dates are exactly what we would set up with you during onboarding."

**Slide 19, faculty notices.**

> "Register for the FDP by 10 July. Submit internal marks by 15 July."
> "The deadline reaches the person who has to act on it, instead of travelling through a WhatsApp chain from the HOD office."

**Slide 20, my students.**

> "Real accounts on the college domain, not a list that gets forwarded around."

That line is the bridge into the Microsoft section later. Say it and move.

**Slide 21: "And the placement cell, in one season view."** (1 reveal)

> "The numbers management asks for, without anyone building a sheet first."

**Slides 22 and 23: the placement officer portal** (1 reveal each)

**Slide 22, dashboard.**

> "Seventeen placed of thirty-eight eligible. Nine drives open, one closing this week."

**Slide 23, placement cell.** The management slide of the whole demo.

> "Placement rate, highest package, average package, the full pipeline from applied to offered, department by department."
> "This is the page a NAAC report gets built from, and it is already built."

**Slide 24: the admin panel** (3 reveals)

Let the screen sit first. Then one question per press, and answer it in one line.

> "Who updates the website? Your own staff, from this screen."
> "And if you want a change? You make it here. No developer to call, no bill, no waiting."
> "Where do admission enquiries go? Into this list, with a status, instead of one person's inbox."

This is the direct answer to the college card on slide 3. Say it plainly; the screen is doing the arguing.

**Slide 25: LIVE, make it their college** ← *the strongest moment in the deck*

> "Can I use your college as an example?"

Change: college name → logo → primary colour → accent colour. Save. Refresh.

**Then stop talking. Let them look.**

> "Same platform. Your institution."
> "The college does not need a developer every time it wants to change its own identity."

### SECTION 4: Microsoft (slides 26-30)

**Slide 26: one more problem, identity** (2 reveals)

Microsoft enters *here*, not earlier. They now know what CollegeOS is, so identity reads as the missing piece rather than a vendor pitch.

> "Every student already has five logins. None of them belong to the college."
> "Personal Gmail, a WhatsApp number, an ERP account, separate portal logins."

`→`

> "We help the college set up Microsoft 365, so every student and staff member gets an official college account."
> "The identity belongs to the institution, not to a personal inbox."

**Slide 27: what the college email unlocks** (4 reveals)

This is the slide students care about, and the one a director can repeat to parents.

> "Included with the account: Word, Excel, PowerPoint, Outlook, Teams, and a terabyte of OneDrive."
> "On top of that, the free student programmes: GitHub Student Pack with Copilot, JetBrains and Autodesk licences, Figma, Canva, Notion."
> "And education pricing on laptops and software from the major brands."

**Do not quote a discount percentage.** Vendor education pricing changes by brand, model and country, and anyone who buys hardware will know the real number better than the slide does. If pressed: "It varies by vendor, and I would rather you check the current figure than take mine."

**Slide 28: sign-in flow** (no reveals)

Say this one slowly, the distinction matters:

> "The student signs in with the official college identity. Microsoft handles authentication. CollegeOS handles the college experience and the permissions."

**Slide 29: Microsoft is not the product**

> "We are not trying to build another Microsoft. We build the college-specific experience on top of an institutional identity and productivity layer."

**Slide 30: the future college**

> "One college. One digital experience."

### SECTION 5: the offer and the close (slides 31-36)

**Slide 31: "What would [their college] look like with CollegeOS?"** (1 reveal)

Set `collegeName` in `assets/config.js` before the meeting so their name is on the screen.

> "Everything you have seen can be shaped around your actual departments and workflows."

Then stop.

**Slide 32: founding cohort** (4 reveals)

The slot row does the work: ten slots, two lit.

> "The founding cohort is ten colleges. Two are already on board, so eight are open."
> "We are not trying to sign a hundred colleges and then find out every one of them works differently. Ten is the number we can actually build around."
> "After ten, the next college waits for the following cycle."

The scarcity is real, so state it flatly and stop. Do not add pressure on top of a true number, and never say "spots" or "hurry". If they ask who the two are, name them only with permission; otherwise: "I would rather not name them before they have launched."

Keep `cohortOnboarded` in `assets/config.js` current and the slot row follows.

**Slide 33: the offer** (8 reveals)

Let the inclusions stack up while you stay quiet. Say the price once, then stop.

**Slide 34: why this price**

> "This is not a website redesign. It is the annual CollegeOS platform."
> "The website is the public layer. Behind it: the control panel, the student experience, the faculty experience, administration, and the platform through the year."

Do not defend the price. Explain what they are buying, then stop.

**Slide 35: the comparison.** Never attack their ERP.

> "We do not need to throw away what already works. We need to connect the experience around it."

**Slide 36: where we go from here** (1 reveal)

The ask. Make saying yes small.

> "Your college already has the information. Let us bring it together."
> "This week: a forty-five minute session with your team, to map what you already run."
> "Then: one department configured on CollegeOS, with your branding and your data."
> "After that: you see it working with real students, before the college commits to anything further."
> "What we need from you is one person to talk to, one department to start with, and your domain for the identity setup."
> "Two of ten colleges are on board. We would like yours to be one of the next."

`→` reveals the signature line. Say thank you once, then **stop talking**. Whoever speaks first after the ask, loses.

### The screenshots

Thirteen screens live in `assets/shots/`. Student: `dashboard`, `attendance`, `results`, `placements`, `notices`. Faculty: `faculty-dashboard`, `faculty-classes`, `faculty-register`, `faculty-notices`, `faculty-students`. Placement officer: `po-dashboard`, `po-cell`. Admin: `admin-cms`. All `.png`.

If a file is missing, the slide shows a dashed box naming it instead of a broken image. Recapture at a wide window and the same zoom each time, so the set looks like one system. Two known fixes before the next pitch: the department row reading "chemical;" on the placement cell screen, and the mixed `@veritas.edu` / `@mukheeth.edu` domains across the demo data.

---

## 4. Objection handling

Rehearse these out loud. One or two sentences each. Long answers read as nervous.

**"Why do we need this? We already have a website."**
> "You have a website for the public. What you don't have is a single place where a student can answer their five daily questions. That's the layer we're adding."

**"We already have an ERP."**
> "Good, keep it. We're not replacing your ERP. CollegeOS is the experience layer around your existing systems. Where integration is useful, we integrate."

**"Why ₹30,000?"**
> "It's an annual platform subscription, not a website project. Website, CMS, student experience, faculty experience, administration, plus maintenance and updates for the year."

**"How does Microsoft SSO work?"**
> "The student clicks 'Continue with Microsoft'. Microsoft Entra ID authenticates them over standard OAuth 2.0 / OpenID Connect. CollegeOS receives the verified identity and applies the role and permissions. We never handle their password."

**"What about our student data?"**
> "College data belongs to the college. Access is role-enforced at the server, not hidden in the UI. You saw that with the /admin test. Hosting, backup and data-handling terms get written into the agreement before onboarding."
> Do **not** promise data residency in India until the tenant is actually configured.

**"What if the AI gives wrong information?"**
> "The assistant is designed to answer from college information, with controls around what it can use and what it's allowed to answer. We don't want a model inventing college policy. That is a product rule, not an afterthought."

**"What happens if you disappear?"**
> "Fair question. The content and data stay the college's. We'd agree an export and handover clause in the contract, and the founding cohort gets that in writing."

**"Why should we be one of the first 10?"**
> "Because the first ten shape the product. Your workflows get built in rather than worked around, and you get direct access to us instead of a support queue."

**"Can we see it with our own data?"**
> "Yes, that is exactly what the onboarding step is. We start by understanding your current systems, then configure around them."

---

## 5. Five things you must never say

| ❌ Never | ✅ Instead |
|---|---|
| "We're replacing your ERP." | "We're connecting the digital experience around your existing systems." |
| "Microsoft gives us 20,000 free A3 licences." | "Student Use Benefit eligibility and entitlement will be confirmed under the institution's Microsoft education agreement." |
| "All your data will be in India." | Say nothing about residency until the tenant configuration is confirmed. |
| "The AI will answer anything." | "The assistant helps users access institutional information, with appropriate controls around what it can use." |
| "Only 10 spots left!" | "The founding cohort is ten colleges. Two are on board, eight are open." |

Every Microsoft slide already carries the footnote: *Licensing, Student Use Benefit and eligibility subject to Microsoft's education licensing terms and the institution's agreement.* Do not contradict your own slide.

---

## 6. Seven power lines. Memorise these, not the deck

1. "The problem isn't that colleges don't have technology. The problem is that the experience is fragmented."
2. "A student shouldn't need five different places to answer five basic college questions."
3. "WhatsApp is good for conversation. CollegeOS is where institutional information can live."
4. "The college shouldn't need a developer every time it wants to update its own website."
5. "We're not trying to replace everything that already works. We're connecting the experience around it."
6. "Microsoft gives the institution the identity and productivity layer; CollegeOS gives it the college-specific experience."
7. "We're not selling a website. We're providing the CollegeOS platform for the institution."

---

## 7. Three-day preparation plan

### Day 1: story

- Read this file end to end, once, silently.
- Then present slides 1-25 **out loud, standing up**, with the deck open. Not in your head. Out loud.
- Fix anything you stumble on by changing the *slide*, not by memorising harder.
- Evening: full run 1-36, out loud, timed. Expect 30+ minutes the first time. That's normal.

### Day 2: demo

Run the demo sequence until it is muscle memory:

```
HOMEPAGE → STUDENT SCREENS → FACULTY SCREENS → PLACEMENT SCREENS
→ ADMIN PANEL → LIVE BRANDING CHANGE
```

- Do it **three times**. Third time, no notes.
- **Log in inside the iframe at least once.** If the browser blocks the in-frame session, you'll use the "Open in new tab" button on that slide instead. Find that out today, not in the meeting.
- Time the demo alone. If it exceeds 10 minutes, cut screens, not sentences.

### Day 3: nerves

- Morning: full presentation standing, no notes, only the six demo words on a piece of paper.
- Afternoon: someone plays director and fires the section 4 objections at you at random.
- Evening: **do not touch the deck.** Re-reading it the night before makes you perform it. You want to talk, not recite.

Last time went badly because you were performing a presentation. This time you are walking someone through a problem they already have.

---

## 8. Pitch-day checklist

**The night before**

- [ ] `assets/config.js` → set `collegeName`, `collegeDomain`, and `collegeAccent` (their brand colour, if you can find it)
- [ ] Decide `showCommercials`. `true` shows cohort + price, `false` removes those three slides for a first meeting
- [ ] Confirm with your founder that ₹30,000 and the 10-college cohort are approved to say out loud
- [ ] Full run, out loud, under 25 minutes
- [ ] Laptop charged. Charger packed.

**Thirty minutes before**

- [ ] Open the deck, press `F` for fullscreen
- [ ] Walk to slides 8 and 25 and back, so both live frames are already warmed
- [ ] Log in as the student once so the session is live
- [ ] Phone ready for the AI moment, screen bright, notifications off
- [ ] Hotspot on standby
- [ ] Close every other tab, mute notifications, set laptop to never sleep

**In the room**

- [ ] `B` blacks the screen, use it when you want them looking at you, not the wall
- [ ] Speak to the director, not the projector
- [ ] After the close: silence. Let them respond first.

---

## 9. If something breaks

| Problem | Do this |
|---|---|
| Live site slow or blank in the frame | Click **Open in new tab** on that slide. Keep talking while it loads. |
| In-frame login won't stick | Present the login act from a real browser tab, alt-tab back to the deck. Rehearse this once. |
| No internet at all | Demo is dead, do not fake it. Say: "I'd rather show you the live product than a screenshot; can we do a 20-minute follow-up call where I walk you through it?" Then pitch slides 1-7 and 26-36 and book the follow-up. That is a better meeting than a broken demo. |
| Projector washes out the colours | Press `F` for fullscreen; the dark canvas and off-white text are already tuned for weak projectors. Do not switch to a light theme mid-pitch. |
| You lose your place | `O` for the overview grid, click the slide you want. |
| They jump ahead ("what's the price?") | Answer in one line, "₹30,000 a year for the platform", then: "Can I show you what that includes? It'll take four minutes." Get back to the demo. |

---

## 10. Where the tier-3 detail comes from

Used only to keep slide 3 honest. Do not quote these on stage.

- Minimum attendance rules, the 75% bar and paid condonation between 65% and 74%: [PixelVolt, minimum attendance in Indian colleges](https://pixelvoltapps.in/blogs/minimum-attendance-in-college-india)
- Condonation process and the HOD paperwork behind it: [University of Calicut, condonation of shortage of attendance](https://uoc.ac.in/index.php/student-zone/how-to-apply/14-sample-data-articles/782-condonation-of-shortage-of-attendance)
- What happens when attendance records fail a student at exam time: [Deccan Herald, students protest denial of exam admit cards](https://www.deccanherald.com/india/karnataka/bengaluru/students-protest-denial-of-exam-admit-cards-733405.html)
- IQAC collecting AQAR evidence department by department, and how long manual compilation takes: [Criteria-wise NAAC documentation guide](https://bgcglobal.in/criteria-wise-naac-documentation-guide/)
- The data NAAC asks for, including attendance and internal assessment records: [NAAC assessment and accreditation](http://naac.gov.in/index.php/en/assessment-accreditation)
