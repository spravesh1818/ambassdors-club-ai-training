# DiploTech AI Training: slide site

Plain HTML, CSS and JavaScript, with no build step on your machine.

- `src/index.html`: the hub page (trainer, the three days, toolkit, pre-work checklist, skill downloads, prompt library)
- `src/day1.html`, `day2.html`, `day3.html`: one 2-hour slide deck per day (arrow keys, swipe or the on-screen buttons): Day 1 ChatGPT, Day 2 Gemini and NotebookLM, Day 3 Claude and skills
- `src/assets/trainer.webp`: trainer photo, from nevasce.com
- `skills/`: two Claude skills (infographic, video) used on Day 3. The workflow zips them into `downloads/` on the site
- `src/assets/site.css`, `site.js`: shared styles and slide controls. Change colours in `:root`.

Open any file directly in a browser to preview it.

## How the password works

On every push to `main`, GitHub Actions (`.github/workflows/deploy.yml`) encrypts every page in `src/` with the `SITE_PASSWORD` repository secret and publishes only the encrypted pages to GitHub Pages, along with the shared assets and the skill ZIPs. One login unlocks all pages for 30 days ("Remember me").

Menus in ChatGPT, Gemini, NotebookLM and Claude change often. The day before each session, a trainer should click through every settings path shown in that day's slides. Before Day 3, a trainer should also upload both skills to a Claude account and run a full test render of a video. This confirms that ffmpeg works in Claude's code environment on your plan.

## One-time setup

1. Create a **private** repo and push this folder to it. If the repo is public, anyone can read `src/index.html` and the password protects nothing.
2. Go to **Settings → Secrets and variables → Actions → New repository secret**. Name it `SITE_PASSWORD` and give it a long passphrase.
3. Go to **Settings → Pages → Source: GitHub Actions**.
4. Push again, or open **Actions → Deploy encrypted site → Run workflow**.

To change the password, update the secret and re-run the workflow.
