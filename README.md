# Ch Rohit Kumar — Portfolio

A responsive personal portfolio built with plain HTML, CSS, and vanilla JavaScript. It has no package manager, dependencies, or build step. The site source is in `site/`; all portfolio content is editable in one file: [`site/data.js`](site/data.js).

## Run locally

Open `site/index.html` in a browser. No server or installation is required.

## Edit the content

Update `site/data.js` to change the portfolio text, competencies, internship, experience, project, skills, certifications, education, interests, contact information, section labels, or social links.

- The LinkedIn profile is set in `social.linkedinUrl`; set `social.githubUrl` if you want to add a GitHub profile.
- Set a project's `githubUrl` and `demoUrl` to turn its visible placeholders into links.
- Add your resume PDF at `site/assets/resume.pdf`. The **Download Resume** button already points there.

The site starts in dark mode. Visitors can switch to light mode with the theme button. The layout adapts to mobile screens, and animations respect the device's reduced-motion preference.

## Deploy to GitHub Pages

1. Push the repository to GitHub.
2. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. Ensure **Settings → Actions → General → Workflow permissions** allows the workflow to deploy Pages.
4. Push to the `main` branch, or run **Deploy static portfolio to GitHub Pages** from the **Actions** tab.

The workflow publishes the contents of `site/` directly. It does not install dependencies or run a build. The published address for this repository is `https://rohitkumarrrr20-cloud.github.io/Protofilo/`.
