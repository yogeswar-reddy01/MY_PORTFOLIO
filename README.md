# Portfolio
Needs Node 20+. Run `npm install`, then `npm run dev`. Check `npm run build` before deploying.
Deploy: push to GitHub and import the repo in Vercel. Set `NEXT_PUBLIC_SITE_URL` to the deployed origin for canonical social metadata, `sitemap.xml`, and `robots.txt`.
Edit portfolio content in `lib/data.ts`. Case-study decision and next-step fields currently marked `TODO` need your input.
For a real trace, replace `traces` in `lib/data.ts`, add measured step durations if available, and set `isSample` to false.
