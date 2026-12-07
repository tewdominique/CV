# Dominique Tew | CV

A personal architecture portfolio and CV built with MkDocs Material and
published to GitHub Pages. The site presents a concise profile, a current
architecture capability view (AS-IS), and a target role and company-fit view
(TO-BE), with self-contained architecture diagrams.

## Run locally

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
mkdocs serve
```

Open the local URL printed by MkDocs, usually <http://127.0.0.1:8000/>.

To build the static site:

```powershell
mkdocs build --strict
```

## Publish with GitHub Pages

The workflow in `.github/workflows/pages.yml` builds and deploys the site when
changes are pushed to `master`. In the repository settings, set **Pages →
Build and deployment → Source** to **GitHub Actions**. The published site is
available at <https://tewdominique.github.io/CV/>.

Update the pages in `docs/` and the source CV at
`docs/assets/Dom_CV_EA_focus_2026.pdf` when refreshing the résumé.
