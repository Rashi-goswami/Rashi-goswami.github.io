# MEMORY_ — Rashi Goswami's portfolio

A monochrome, pixel-night personal portfolio built with Astro and Markdown content collections. Hosted for free with GitHub Pages.

## Requirements

- Node.js 22 or newer
- npm
- Git

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Astro (usually http://localhost:4321).

## Publish a new writeup, note or side quest

1. Create a `.md` file in one of:
   - `content/writeups/`
   - `content/notes/`
   - `content/sidequests/`
2. Add frontmatter at the top:

```yaml
---
title: "Your entry title"
description: "A short summary shown in the journal."
published: 2026-12-22T22:30:00+05:30
category: "CTF"
tags: ["Linux", "Security"]
---
```

3. Write the body in Markdown below the second `---`.
4. Save, commit and push to `main`:

```bash
git add .
git commit -m "Add: your entry title"
git push
```

GitHub Actions rebuilds and deploys the website automatically.

### Timestamps

The journal displays the `published` date from each Markdown file in India Standard Time. Set it to the date/time you want displayed. If you revise an entry later, add an `updated` field to its frontmatter. Git commit timestamps are not substituted for the publication date.

## Add a project

Create a Markdown file in `content/projects/`:

```yaml
---
title: "Project name"
description: "What it does."
published: 2026-12-22T22:30:00+05:30
category: "CYBERSECURITY"
tags: ["Python", "Security"]
stack: ["Python", "Linux"]
status: "In progress"
repo: "https://github.com/your-user/your-repository"
demo: "https://example.com"
---
```

The project card and detail page will link to the repository automatically. `repo` and `demo` are optional.

## Deploy to GitHub Pages

1. Create a public GitHub repository named `memory-portfolio` under `Rashi-goswami`.
2. Upload/push the contents of this project to the repository's `main` branch.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. Open the **Actions** tab and wait for `Deploy MEMORY_ to GitHub Pages` to finish.
6. Your site should be available at:

   `https://rashi-goswami.github.io/memory-portfolio/`

The workflow in `.github/workflows/deploy.yml` handles future deployments.

### If you choose a different repository name

Update `base` in `astro.config.mjs` to `"/your-repository-name"` and update the public URL in this README. For a special repository named `Rashi-goswami.github.io`, set `base: "/"`.

## Personal details to review before publishing

- The portfolio does not publish your phone number or email address. Add a public contact method only if you want one.
- The Biteezy project currently links to your GitHub profile because the exact repository URL was not supplied. Replace `repo` in `content/projects/biteezy.md` with the actual repository URL.
- Replace the sample writeup, note and sidequest content with your own entries or delete those example files.
- Your resume is included at `public/assets/resume.pdf` and linked from the homepage. Replace that file whenever your resume changes.
