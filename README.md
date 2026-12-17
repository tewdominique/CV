# Dominique Tew | CV

A personal architecture portfolio and CV built with MkDocs Material and
published to GitHub Pages. The site presents a concise profile, a current
architecture capability view (AS-IS), and a target role and company-fit view
(TO-BE), with self-contained architecture diagrams. An interactive career
timeline is published alongside it at
<https://tewdominique.github.io/CV/interactive/>.

## Run locally

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
mkdocs serve
```

Open the local URL printed by MkDocs, usually <http://127.0.0.1:8000/>.
To open the interactive portfolio from the local homepage, also start its Vite
server in a second terminal; the link switches to <http://localhost:5173/>.

To build the static site:

```powershell
mkdocs build --strict
```

## Interactive portfolio

The React and Vite application lives in `interactive-portfolio/`. It presents
a scrub-able career timeline, Operational / Functional / Technical experience
panels, and an evidence-linked Enterprise Architect skill wheel. Its suggested
1–5 ratings are drafts for review. Node.js 22.12 or newer is required; the
LLM-powered job-description matcher is not part of this static version.

```powershell
cd interactive-portfolio
npm ci
npm run dev
```

Run the app tests with `npm test` and create the static build with
`npm run build`. The build writes to `site/interactive/`; the Pages workflow
builds MkDocs first, then adds the interactive app to the same published site.

## Publish with GitHub Pages

The workflow in `.github/workflows/pages.yml` builds and deploys the site when
changes are pushed to `master`. In the repository settings, set **Pages →
Build and deployment → Source** to **GitHub Actions**. The published site is
available at <https://tewdominique.github.io/CV/>.

Update the pages in `docs/` and the source CV at
`docs/assets/Dom_CV_EA_focus_2026.pdf` when refreshing the résumé.
