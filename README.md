# Faro

The website of Faro. One page, built with Astro. Needs Node 22.23.4 or newer.

```bash
npm install && npm run build && npm run preview
```

Then open http://localhost:4321. While working on it, use `npm run dev`.

- `src/content/en.ts`: every word on the page. `src/content/facts.ts`: email, KvK and privacy link, left out while empty.
- `.env.example`: copy it to `.env` and set where the intake form sends its answers. Until then the form opens an email to `facts.intakeEmail`.
- `QUESTIONS.md`: what is still needed before launch. `DECISIONS.md`: what was chosen, and why. `CREDITS.md`: licences.
- `.github/workflows/pages.yml`: tests, builds and publishes the site on GitHub Pages after every push to `main`. In the repository's settings, Pages has to have GitHub Actions as its source. For a domain of its own, change `SITE_URL` there.
- `audit/`: the reports of every audit round.
- `node --test scripts/*.test.mjs` runs the tests.
