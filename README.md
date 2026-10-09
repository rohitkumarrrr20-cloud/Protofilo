# CH Rohit Kumar — Portfolio

A responsive, single-page portfolio built with Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion. The production build is a static export for Vercel or GitHub Pages.

## Setup

Use Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) while the development server is running.

## Editing portfolio content

Edit `src/data/content.ts` to update the portfolio copy, skills, tools, education, certifications, workshops, project placeholders, contact details, or social profile URLs. No component edits are needed for content changes.

- Keep `showPhone: false` to omit the phone number from the rendered page. Set it to `true` to display it.
- Replace the LinkedIn, GitHub, TryHackMe, and HackTheBox URL placeholders when those profile URLs are available.
- Add certificate verification URLs to the corresponding `verifyUrl` fields.
- Add real project details and a GitHub URL when ready; the current project cards are clearly labelled placeholders.
- Replace `siteUrl` with the deployed canonical site URL for correct sitemap and Open Graph URLs.

## Resume

Add the resume PDF at `public/resume.pdf`. The hero's **Download Resume** link points to this file.

## Production build

```bash
npm run typecheck
npm run build
```

The static site is written to `out/`.

## Deploy to Vercel

1. Import the repository into Vercel.
2. Keep the framework preset as **Next.js** and the build command as `npm run build`.
3. Deploy. The static export is generated in `out/`.
4. Set `siteUrl` in `src/data/content.ts` to the final public URL and redeploy.

## Deploy to GitHub Pages

1. Push the project to a GitHub repository.
2. In **Settings → Pages**, set the source to **GitHub Actions**.
3. Add the workflow below as `.github/workflows/deploy.yml`.
4. Push to the `main` branch. The workflow exports the static site and publishes `out/`.
5. Set `siteUrl` in `src/data/content.ts` to the GitHub Pages URL and redeploy.

The Next.js config detects the repository name in GitHub Actions and applies the correct base path for project sites. Repositories named `username.github.io` are treated as user or organization sites and use the root path. For a project site, set `siteUrl` to the full deployed URL including the repository path (for example, `https://username.github.io/repository-name`).
