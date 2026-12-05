# Faheem.dev — Portfolio

Personal portfolio of Muhammad Faheem (AI Research Engineer), served at
[faheemgurkani.github.io](https://faheemgurkani.github.io) through GitHub Pages.

## Layout

| Path | What it is |
|---|---|
| `v2/retro-brutalist-portfolio/` | **Live site.** Next.js 16 static export with React 19, Tailwind 4 and pnpm. |
| `legacy/v1/` | Previous version, kept for reference. Not built or deployed. |
| `.github/workflows/deploy.yml` | Builds v2 and deploys it to GitHub Pages. |

## Develop

```bash
cd v2/retro-brutalist-portfolio
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # refreshes public/data/*.json, then exports to out/
```

The build reads `GITHUB_TOKEN` from the environment or from `.env.local`. With the token it bakes
GitHub stats, projects and the contribution calendar into `public/data/` as fallbacks for
the live in-browser fetches. Without it, the existing JSON is kept.

Most content (profile, experience, education, certifications, publications) lives in
`v2/retro-brutalist-portfolio/lib/portfolio-data.ts`.

## Deploy

Pushing to `main` does **not** deploy. Run the workflow by hand:

```bash
gh workflow run "Deploy Portfolio"
```

A 6-hour scheduled run also rebuilds the site so the baked GitHub and blog data stays fresh.
