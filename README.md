# Ximena Macavilca — AI Career Portfolio

[IS117 Review 4 — Improve](https://ximenamacavilca12.github.io/ai-career-portfolio/#improve)

[IS117 Review 3 — Build A/B](https://ximenamacavilca12.github.io/ai-career-portfolio/#build) · [Project first](https://ximenamacavilca12.github.io/ai-career-portfolio/a.html) · [Résumé first](https://ximenamacavilca12.github.io/ai-career-portfolio/b.html)

[Review 4 — Improve and Hand Off](https://ximena-ai-career-research.creamcedar20.chatgpt.site/integrated-build.html#improve-and-hand-off) · [Navigation feedback](https://github.com/XimenaMacavilca12/ai-career-portfolio/issues/1) · Run `node tests/navigation.mjs` to verify the shared links. See the IS117 Improve record for the reported retry and follow-up.

[Review 3 — Integrated Build](https://ximena-ai-career-research.creamcedar20.chatgpt.site/integrated-build.html) · [Page source](dist/integrated-build.html)

## Final website

**[Open the final portfolio](https://claude.ai/artifact/MUDvPrcsDAmgetp3jfZejh)** · source in [`final/`](final/)

This is my finished portfolio: a 3D lamplit room with a bookshelf of my work.

- **Top shelf:** my projects. The blue books are the newest (GapLab, DJ Quote Site, Brand Studio, Bench & Bolt).
- **Bottom shelf:** companies and roles I researched for AI forward-deployed work.
- **The window:** my current and past employment.
- **On phones**, it opens as a simple scrolling page with every project, my career research, employment and contact details.

Each book shows a preview of the site, what I did, the skills it took and a link to the live project.

Run it locally:

```sh
python3 -m http.server 3000 --directory final
```

Then open <http://localhost:3000>. The 3D room loads three.js from a CDN, so it needs an internet connection.

The research website below (`dist/`) stays as it was: it is the career research that led to this final site.

---

## Research website

[Visit the website](https://ximena-ai-career-research.creamcedar20.chatgpt.site)

A personal career-research and project portfolio exploring AI forward-deployed engineering, AI solutions architecture, and AI business analysis. Built for Information Systems coursework and early-career planning at NJIT, with expected graduation in January 2029.

## Pages

| File | Purpose |
| --- | --- |
| `dist/index.html` | Career research, employer sources, skills roadmap, and background |
| `dist/projects.html` | Summaries of 14 public GitHub repositories and the Nest team project |
| `dist/personas.html` | Hypothetical Google and Accenture employer personas and Agile traceability |
| `dist/consulting-plan.html` | Review 2 Plan: two evidence routes, layout/tool comparisons, five selected stories, React concept draft, checks, privacy, and measurement |
| `dist/consulting-backlog.html` | Earlier 12-story Agile backlog retained as supporting work |
| `dist/review2-plan.json` | The five selected Review 2 stories and acceptance checks |
| `dist/consulting-backlog.json` | Downloadable backlog with persona links |
| `dist/agile.html` | Retained educational login/registration/dashboard example; removed from navigation |

The personas are fictional planning tools informed by cited employer examples, not real employees or validated employer interviews. Backlog stories remain proposed unless supported by delivery evidence. Employer descriptions are dated research, not promises of future openings or personal eligibility. Project summaries distinguish exercises, unfinished work, and team contributions.

## Run locally

Requires Python 3. No package installation or build is required.

```sh
git clone https://github.com/XimenaMacavilca12/ai-career-portfolio.git
cd ai-career-portfolio
python3 -m http.server 3000 --directory dist
```

Open <http://localhost:3000>. Stop with **Ctrl+C**.

The site uses HTML, CSS, and browser JavaScript. Fonts load from Google Fonts with local fallbacks. Roadmap checkboxes use browser-local storage and do not sync between devices. No account system or backend is implemented.

## Editing and validation

Edit files in `dist/` directly. Keep persona references, story IDs, tasks, and acceptance criteria consistent between `consulting-plan.html`, `personas.html`, and `consulting-backlog.json`.

With Node.js available, check JavaScript syntax:

```sh
node --check dist/app.js
node --check dist/agile.js
node --check dist/consulting-plan.js
```

Review links, keyboard navigation, mobile layout, filters, and downloads in a browser. Earlier environment checks verified internal links and backlog consistency; they do not replace visual review.

## Hosting

This is a source snapshot of the existing Sites-hosted portfolio. Pushing here does **not** automatically update the live website. Publish through the existing Sites workflow or configure hosting separately. This repository contains no hosting credentials, uploaded résumé, or local browser data.

Snapshot exported November 18, 2026, from portfolio source commit `2c4b22b785b3fcb4df37028fda2db2d8fc53be10`.

## Feedback and attribution

Use GitHub Issues for feedback. Include the page, expected behavior, actual behavior, and relevant story ID when applicable.

Third-party projects and employer sources remain owned by their respective authors and are linked for reference. Team contributions and tool assistance should be credited accurately.

## Review 2 — Plan

[Direct Plan link](https://ximena-ai-career-research.creamcedar20.chatgpt.site/consulting-plan.html)

The Plan was revised December 1, 2026 against the Review 2 assignment. It documents two hiring-manager evidence routes, two layouts, static/React tool choices, five selected stories with checks, T-shirt story specifications and a future group-project slot, real professional profiles, a React component/state explanation draft, keyboard/phone/privacy procedures, and a task-timing measurement plan. The previous backlog remains available; no implementation story is marked complete by this documentation update.

Peer review is deferred at the learner’s request. At Ximena’s request, the T-shirt project is the featured case study for now; the group project will be added later. The learner must watch the assigned documentary and revise the concept draft in her own words; viewing is not claimed. Public résumé publication is planned, with privacy review required. Full career reflection and eligibility assessment belong privately in Canvas.

### Planned collaboration example

A teammate will review one website, open a useful GitHub issue, and retry the revised experience. The portfolio case study will link the real issue, response, change, before/after evidence, and reviewer outcome while separating reviewer and implementer contributions. No such review is claimed yet. Professor confirmation is needed to count this as the assigned group project; the T-shirt project remains the featured example.

### Simplified planning checks

The Plan includes a short keyboard, phone, privacy, and link checklist; a stopwatch/spreadsheet task-timing plan; and a concise record of reviewing AI suggestions. These are plans, not recorded human-test results. The five story details can be expanded individually.

### Résumé destination

Ximena selected her [LinkedIn profile](https://www.linkedin.com/in/ximenamacavilca) as the portfolio résumé. The homepage and Plan link directly to it. A separate HTML résumé or PDF is not planned for this iteration. Public profile visibility and phone readability should be checked before claiming that access checks passed.
