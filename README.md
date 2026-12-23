# Yogeswar’s portfolio

## Run locally

Use Node 22 or 24. Run `npm ci`, then `npm run dev`. Open http://localhost:3000.
Check the production build with `npm run build`.

## Deploy to Vercel

For a personal portfolio, use a Vercel Hobby account. From the repository root run:

```sh
npm run deploy
```

This runs the Vercel CLI via npx. On the first run, sign in when prompted, select your personal scope, and confirm the correct project and Next.js defaults. For an existing project, select that project when linking. Repeat the same command for future production releases.

Use the printed production URL. The build uses Vercel’s production domain for Open Graph, canonical links, sitemap and robots. For a custom domain or when system environment variables are disabled, set `NEXT_PUBLIC_SITE_URL` to the full public origin with https in the project settings, then redeploy. Check `/sitemap.xml`, `/robots.txt`, `/opengraph-image` and `/resume.pdf` on that domain before sharing. Local builds default to http://localhost:3000.

## Editing checklist

Keep private draft details out of public pages. Empty optional fields in `lib/data.ts` are hidden until filled.

- TODO — Add confirmed wording to `profile.gap` for Feb–Sep 2025.
- TODO — Add approved volumes/day, users and team sizes to each job’s `scale`. Never disclose client details.
- TODO — Paste each public Microsoft Learn credential sharing URL into `certificates[].url` for AI-900 and PL-300.
- TODO — Confirm exact project roles and build periods. Current labels describe work and GitHub creation months. Confirm the Core and Working knowledge grouping.
- TODO — Add optional `demo` URLs for RAG-LLM-Eval, Tenglish, YouTube and Resume Screening if available. The RAG walkthrough is an illustrative local example. Confirm any personal debugging stories before replacing documented failure modes.
- TODO — Supply résumé ranking quality and batch size if measured. The card currently describes output per file.
- Replace `public/resume.pdf` to update the PDF. The original résumé lists four projects. The Tenglish audit is additional portfolio work.

The contact form opens the visitor’s mail app. It does not store submissions. Cmd/Ctrl+K opens the command palette.

## Evidence

Project creation dates come from GitHub. The RAG baseline uses the repository's offline sample. The YouTube averages come from `evaluation/ragas_results.json` with missing values excluded. The Tenglish figures use its README and distinguish full-corpus from evaluation-sample results.

The updates strip uses the public GitHub API, excluding forks, archived repositories, the profile and portfolio. Next.js refreshes the homepage on requests after the hourly cache expires. Update the offline snapshot in `components/Updates.tsx` when needed.
