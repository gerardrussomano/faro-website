# Faro website: build brief and audit loop

> **Changes by the client, after this brief was written. Where they differ from the text below, these count.**
>
> 1. 28 December 2026: "take away any reference saying we make the websites with ai". So the page does not mention AI anywhere. This replaces "Say clearly what the AI does and what a person does" in scene 5.
> 2. 28 December 2026: "studexconsulting@gmail.com for now", in answer to the question where the intake form should send its answers. This is where the intake goes until there is an endpoint.

You are the lead designer and engineer for Faro's website. Build it, have independent subagents audit it, fix what they find, and repeat until it passes. Work without waiting for me. Settle small decisions yourself and record them in `DECISIONS.md`.

## 1. Facts

Use only these facts. A blank means unknown: leave that element off the page and list it in `QUESTIONS.md`.

- **Faro** makes websites for small businesses. It also builds custom platforms and ERPs (the internal tools a business runs on: orders, stock, customers).
- **Process:** the client answers an intake, AI drafts the site, a person reviews it, it launches.
- **Everything happens online.** No in-person visits.
- **Name:** "faro" is Spanish for lighthouse.
- **Visitor:** the owner of a small business. Busy, not technical, has seen many agency sites, and wonders whether this is worth the money.
- **The page's one job:** get that owner to start an intake.
- Site language: English. Keep all copy in content files so other languages can be added.
- Contact email:
- Prices:
- Delivery time:
- Real client work I can show:
- KvK number (business registration, shown in the footer once filled):

Never invent clients, testimonials, logos, statistics, awards, team members, prices or guarantees. Any demo business on the page must be visibly labelled as an example.

## 2. The idea

**The website is the proof.** An owner should think "I want mine to feel like this" before reading a paragraph.

Everything comes from one object: **the Fresnel lens**, the giant ring of glass prisms inside a lighthouse. It is rarely seen up close, it is beautiful, and it does what Faro does: it takes a small light and makes it visible from far away.

Second true fact to build on: **every lighthouse flashes in its own rhythm, so sailors know which one they are seeing.** That rhythm is called its characteristic. A small business needs the same thing.

The page travels through time as you scroll, from blue hour, through night, to full daylight. Light is the only decoration. Every highlight, shadow and colour shift must be explained by the lens, the beam or the sky.

### Storyboard

1. **The lens (blue hour).** A real-time 3D Fresnel lens fills the view, cropped boldly, turning slowly. Dragging turns it. Light splits into faint spectral colour at the prism edges. One short headline, one sentence, one button. The headline is real HTML and readable before any 3D loads.
2. **The pass (night).** A dated, cluttered website for an example business sits in the dark. As the visitor scrolls, the beam crosses it. Wherever the light has passed, the page is rebuilt: same business, same information, excellent design. Both versions are real HTML, not images. Scrolling back reverses it.
3. **Your light.** The visitor types their business name and picks a trade. The name generates its own flash rhythm, always the same for the same name, and the lens plays it. The beam then sweeps out a homepage sketch carrying that name. This must really work, in the browser, with no API. Hand-design at least five sketches that differ in layout, type and colour, not one template recoloured. Say plainly that it is a sketch and the real site starts with an intake. The button carries the name and trade into the intake form.
4. **Behind the counter (first light).** This explains platforms and ERPs without jargon. On one side is an example shop, on the other the tool its owner uses. The visitor places an order and watches it arrive, stock drop and the day's total change. Fully interactive.
5. **How it works.** Intake, draft, human review, launch. Say clearly what the AI does and what a person does.
6. **Daylight.** The lamp switches off, as lighthouses do in the morning. Calm, bright and almost empty: the intake form and the footer.

You may improve this storyboard if you can explain why in `DECISIONS.md`. You may not replace it with a standard agency page.

## 3. Quality bar

Before designing, open these with Playwright on desktop and mobile. Scroll through them and take screenshots: apple.com and one current Apple product page, anthropic.com, mi.com, and three sites of your choice that recently won Awwwards or FWA. Skip any that block you.

In `REFERENCES.md`, write what each does in measurable terms: type size against viewport, number of elements per screen, scroll distance per idea, duration and easing of key motion, how the object is lit. Look for:

- **Apple:** one idea per screen, the object as hero, motion tied directly to scroll.
- **Anthropic:** restraint, typographic confidence, plain language.
- **Xiaomi:** product drama, scale, precise material rendering.

Learn the principles. Do not copy layouts, code, images, icons or proprietary fonts. Someone who knows those sites should not recognise any of them in Faro.

## 4. No AI slop

Any of these on the page is a failure:

- **Default looks:** purple or blue gradients, glowing blobs, glassmorphism cards, particle or star fields, grid or dot backgrounds, noise overlays, near-black with one neon accent, cream background with a serif and terracotta.
- **Default layouts:** centred hero with badge, headline, subtitle and two buttons; three identical feature cards; bento grids; logo strips; stat rows; testimonial carousels; everything in rounded boxes with the same soft shadow.
- **Default details:** small label above every heading, one highlighted word in a headline, emoji or generic icon sets, arrows on every button, decorative numbering, monospace captions for a "tech" feel.
- **Default fonts:** Inter, Geist, Roboto, Poppins, Space Grotesk, Montserrat, Playfair, Instrument Serif, Fraunces.
- **Default motion:** fade-and-slide-up on every section, hover lift on every card, custom cursors, magnetic buttons, typewriter text, marquees, counting numbers, scroll-jacking.
- **Default copy:** "elevate", "unlock", "seamless", "supercharge", "next-level", "in today's digital world", "not just X, but Y", groups of three adjectives, vague promises.
- **Default lighthouse:** a cartoon tower, red and white stripes, anchors, waves, "guiding you to success".

Test for every element: *could this sit on another agency's site unchanged?* If yes, redesign or delete it.

## 5. Craft

- **Lens:** build it procedurally, no downloaded model. Concentric prism rings with the correct stepped profile form bullseye panels, arranged around a vertical axis in a slim metal frame. Use physically based glass with refraction, dispersion and a studio-quality light setup. It must look photographed, not like a default three.js demo. Expect many lighting passes and compare screenshots each time.
- **Type:** at most two families, licensed for web use and self-hosted. Render three candidate pairings with the real headline, look at them, choose one. Set display type with care: tracking, line breaks, optical alignment.
- **Colour:** take it from the sky at each moment and from glass and metal. Define it as tokens that change along the scroll timeline. Text contrast must hold at every point, including mid-transition.
- **Motion:** one shared timing system. Motion either follows the visitor's input or shows cause and effect. Leave stillness between the big moments.
- **Copy:** short, concrete, spoken. Written for a bakery owner, not a developer.
- **Phone is a first-class design:** its own framing of the lens, its own pacing, touch interaction. Not a shrunken desktop.
- **Reduced motion:** a composed still version that is also beautiful.
- **No WebGL or a weak device:** show a high-quality still rendered from your own scene.

**Stack:** Astro, TypeScript, plain CSS with tokens, three.js, GSAP with ScrollTrigger. Native scrolling. Check current versions and docs before installing. Change the stack only for a reason you write down. The intake form posts to an endpoint set in an environment variable. If it is missing, the form must say so and never fake success.

**Budgets, measured on the production build:**

| Check | Limit |
|---|---|
| Lighthouse mobile | Performance 85+, Accessibility 95+, SEO 95+ |
| LCP / CLS (mobile) | under 2.5 s / under 0.05 |
| JavaScript before the 3D loads | under 150 KB gzipped |
| Frame time during scroll (95th percentile) | under 20 ms on a real GPU |
| Console errors, broken links, horizontal overflow | zero |

Headless browsers often render WebGL in software. Log the WebGL renderer name. If it is SwiftShader or llvmpipe, the frame-time number is invalid: measure in a headed browser, or report it as "not measured". Never report a guess.

## 6. Set up the auditors

Create these five files in `.claude/agents/`. Each uses this frontmatter, with its own name and description:

```yaml
---
name: faro-art-director
description: Audits the Faro site's visual design. Use in every audit round.
tools: Read, Grep, Glob, Bash
model: inherit
---
```

**Put these shared rules in all five:**

> You are an independent auditor. You did not build this and you owe the builder nothing. Never edit project files. Read sections 1 to 5 of `FARO_PROMPT.md`, then judge the running site, not the builder's explanations. Take your own Playwright screenshots into a temp folder and look at them. Do not trust the code to tell you how something looks.
>
> Report each finding as: ID, severity, viewport and scroll position, screenshot path or measurement, what is wrong, and what "fixed" would look like.
> - **Blocker:** breaks a rule in the brief, is broken, or would make a visitor distrust Faro.
> - **Major:** a demanding studio would not ship it.
> - **Minor:** polish.
>
> No finding without evidence. Do not invent problems to look thorough, and do not soften real ones. Check earlier findings first and mark each fixed or not fixed. End with exactly `VERDICT: PASS` (no blockers or majors) or `VERDICT: FAIL`.

**Then give each its own job:**

| Agent | What it checks |
|---|---|
| `faro-art-director` | Composition, type, colour, lens realism, and every item in section 4. Compares against the reference screenshots side by side. Names the weakest screen on the page every round, even when passing. |
| `faro-motion-director` | Captures strips of 12+ frames across each scroll sequence and interaction, forwards and backwards. Checks continuity, easing, cause and effect, dead scroll, jank, fast scrolling, resizing mid-animation and reduced motion. |
| `faro-copy-editor` | Reads every word on the page, including errors, labels and metadata. Checks for clichés, jargon, vagueness, and any claim not found in section 1. |
| `faro-engineer` | Runs the production build and every budget. Tests keyboard, focus, contrast, screen-reader structure, 360 to 2560 px widths, WebGL disabled, slow network, odd input in the name field (very long, emoji, accents, HTML), form states. |
| `faro-customer` | Is a sceptical small-business owner on a phone. Is told nothing about the concept and does not read this file: give it only the URL and the audit rules. Reports, screen by screen, what they understood, what impressed them, where they got bored or confused, and whether they would start the intake. Any "I don't know what they sell" is a blocker. |

## 7. The loop

**Stage A: foundation.** Research, `REFERENCES.md`, then `DESIGN.md` with tokens, type, wireframes for every scene on desktop and phone, and the motion timeline. Check it against section 4 and rewrite whatever is generic. Create the agents. Write `scripts/capture.mjs`, which builds, serves and screenshots the site at 390, 768, 1440 and 1920 px at fixed scroll points, plus frame strips.

**Stage B: the opening only.** Build scene 1. Loop with the art director and motion director until both pass. Do not start other scenes before that. If the opening isn't extraordinary, nothing after it matters.

**Stage C: the rest.** Build scenes 2 to 6 one at a time. Look at your own screenshots after each.

**Stage D: full audit rounds.** Each round:

1. Run the production build and `capture.mjs`. Save to `audit/round-N/`.
2. Start all five auditors in parallel, each with fresh context. Give them the URL and the list of earlier finding IDs, never your justifications.
3. Merge the findings into `audit/round-N/report.md`. Remove duplicates.
4. Fix all blockers, then all majors, then the minors worth fixing. Fix the cause, not the symptom. If the same finding survives two rounds, rethink that part from zero.
5. If auditors contradict each other, the brief decides. Record it in `DECISIONS.md`. You may reject a finding only by quoting the line of the brief it contradicts.
6. Commit. If a round made the page worse, go back to the better commit.
7. Print this table in the conversation:

```
ROUND N | commit <hash>
art-director     PASS/FAIL  blockers X  majors X
motion-director  PASS/FAIL  blockers X  majors X
copy-editor      PASS/FAIL  blockers X  majors X
engineer         PASS/FAIL  blockers X  majors X
customer         PASS/FAIL  blockers X  majors X
Lighthouse mobile: P / A / SEO   LCP   CLS   JS KB   frame p95   renderer
Changed this round:
Weakest screen now:
```

**Raise the bar.** After the first round where all five pass, redesign the weakest screen the art director named, then run another full round. The work is done only when that second round also passes with no blockers or majors.

**Stop conditions.** Stop after 8 full rounds in stage D even if something still fails, and say honestly what fails. Never weaken a budget, edit an auditor's rules or skip an auditor to get a pass.

## 8. Limits

- Work only inside this project folder. Do not deploy, buy anything, create accounts or send messages.
- Do not commit secrets.
- Keep dependencies few and record each asset's licence in `CREDITS.md`.

## 9. Final report

Under 200 words: the command to run the site, the last audit table, anything unresolved, and what you need from me (from `QUESTIONS.md`).
