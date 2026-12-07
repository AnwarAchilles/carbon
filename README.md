<p align="center">
  <a href="https://github.com/AnwarAchilles/orphic/blob/main/LICENSE"><img alt="license" src="https://img.shields.io/badge/license-MIT-3fb950"></a>
</p>

<p align="center">
  <img src="snapshot-1.png" alt="Orphic" width="100%">
  <img src="snapshot-2.png" alt="Orphic" width="100%">
</p>

<h1 align="center">Carbon</h1>

<p align="center">A static dark dashboard template. It is plain HTML, CSS and JS built on <b>Exura CSS + Exura JS</b>, with dummy data only: no server and no build step. It combines the admin dashboard look (home, records, forms) with the team workspace look (pipeline, KPI, payouts, notifications…).</p>


## Pages

| File | What it shows |
|---|---|
| `index.html` | Admin home: greeting, summary cards with bars, needs attention, quick actions, recent |
| `workspace.html` | Member home: profile hero, stats, to-do, KPI progress rows, account details, team list |
| `analytics.html` | Team KPI: stats, daily bar chart (Sundays hatched), stage funnel, scored member table, grade filter |
| `pipeline.html` | Activity/deal list: avatar, stage progress bar, flags, status chip; scope tabs, member/status filters, search |
| `table.html` | Records: stats & table as **ExuraJS modules**, search, status tabs, add/edit modal, delete confirm |
| `members.html` | Member admin: approval flow rows, level badges, sticky action column, **team tree** view |
| `team.html` | Team lead view: nested team list, sign-ups sent |
| `payouts.html` | Commission: period note, totals, numeric table with footer, paid/unpaid chips |
| `notifications.html` | Inbox: label chips, unread dots, expandable cards, mark all as read |
| `api.html` | API keys with scopes, MCP activity card with tabs, help `<details>` |
| `docs.html` | Docs card: sticky header, Preview/Markdown tabs, table of contents with scroll spy, copy |
| `form.html` | Form components: tabs, fieldsets, 12-column grid, inputs, password eye, chips & buttons |
| `profile.html` | Change password (validated), profile photo, account details |
| `login.html`, `register.html`, `terms.html`, `404.html` | Public pages: sign in, sign up (+ "done" state), long terms document, not found |

## Assets

- `assets/exura/exura.css`, `assets/exura/exura.js`: Exura 1.1.0, unmodified.
- `assets/app.css`: every `.ax-*` component, grouped by page. Colors and fonts come from CSS variables in `:root`; the accent color is `--color-primary: #15E289` (APEX green).
- `assets/app.js`:
  - shared: `toast()`, `Modal.open/close/confirm()`, `firstInvalid()`, mobile sidebar, tabs (`data-tabs` / `data-pane-of`), password eye;
  - generic attributes: `data-toast`, `data-confirm="Title|Text|OK"`, `data-delete="Name"`;
  - a declarative list filter: `data-filter`, `data-filter-search`, `data-filter-select="key"`, `data-filter-tag="key"`, `data-filter-count`, `data-filter-empty`;
  - per-page init chosen by `<body data-page="…">`.
- `assets/logo.svg`, `assets/favicon.svg`: the Carbon mark (hexagon).
- The Inter / JetBrains Mono fonts and Boxicons 2.1.4 load from a CDN.

## Notes

- An ExuraJS module (`Exura.module(function name(){…})`) only comes alive after its function is called, e.g. `demostats();`.
  Push data with `name.state.set('key', value)`: `{{key}}` is escaped, `{{{key}}}` is raw HTML.
- The sidebar is repeated on every page. If you change the menu, copy it to all pages.
- Open `index.html` directly in a browser, or serve the folder with any static server.

© 2026 Anwar Achilles
