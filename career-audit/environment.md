# Career project baseline

Audited November 15, 2026. The active repository is `/home/xlcm/Desktop/career_update/phil-curran.github.io`. Use this checkout for subsequent phases.

## Git and local runtime

The checkout arrived on main at ebf6bcb with an empty staging area. The new local branch career-repositioning starts at that commit. Existing tracked edits affect index.html, App.jsx, the Chakra theme, Projects.jsx and Skills.jsx. The portfolio stylesheet and four handoff documents were untracked. They belong to the existing working draft.

Node 22.23.4, npm 10.9.9 and package-lock.json. Installed versions include React 18.3.1, Chakra UI 2.10.4 and Vite 5.4.20. The deploy workflow uses Node 18 and uploads dist to GitHub Pages on pushes to main or manual dispatch. The package also defines a gh-pages deployment script.

## Baseline checks

- npm run build passed and transformed 1,082 modules.
- The relocated checkout serves HTTP 200 on port 5174. Port 5173 was occupied at startup. Use the new preview for this audit.
- The package defines dev, build, preview, lint and deployment commands. There is no test script.
- npm run lint reported 7,410 errors and five warnings. Its scope includes legacy public courseware and source components. Scope a separate source-only lint baseline before using this count to assess new changes.

## Site and content

src/main.jsx mounts the Chakra provider. src/App.jsx manages section anchors and six hash-based case studies. The home introduction, skills lists, project metadata and detailed narratives live in separate React components. Styling combines portfolio.css and the Chakra theme. The résumé link opens a Drive document. The site has no shared career-data model or local résumé generator. The public directory also contains archived course materials and demos.

## Handoff coverage

Read AGENTS.md, 01_CODEX_START_PROMPT.md, CAREER_CONTEXT.md, CAREER_REPOSITIONING_PLAN.md and README.md at the repository root. The referenced README-first, target-role brief, evidence inventory, confidentiality supplement and source_docs folder were absent. A historical résumé exists inside the Redfin demo. Use the current source résumé to verify historical metrics and dates before reuse. Keep employer-specific evidence in the local audit until external-use clearance is recorded.
