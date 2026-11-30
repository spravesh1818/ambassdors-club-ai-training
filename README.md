# DiploTech AI Training: slide site

Plain HTML, CSS and JavaScript, with no build step on your machine.

- `src/index.html`: the hub page (workshop overview, learning outcomes, programme, trainer, toolkit, safeguards, optional skills, prompt library)
- `src/day1.html`, `day2.html`, `day3.html`: one 2-hour deck per day, following the workshop brief (Day 1 foundation and prompting, Day 2 research and data, Day 2 in two sessions: `day2.html` is Session 1, `day3.html` is Session 2; lower-priority parts sit at the end of each deck marked "If time")
- `src/pack.html` and `src/assets/tourism-2025.csv`: the exercise pack. Every scenario, document and dataset the hands-on exercises use, built on real public facts (checked November 2026); added events and negotiating positions are marked as practice scenarios
- `src/assets/trainer.webp`: trainer photo, from nevasce.com
- `skills/`: two Claude skills (infographic, video), offered as optional extras. The workflow zips them into `downloads/` on the site
- `src/assets/site.css`, `site.js`: shared styles and slide controls. Change colours in `:root`.

Open any file directly in a browser to preview it.

## How the password works

On every push to `main`, GitHub Actions (`.github/workflows/deploy.yml`) encrypts every page in `src/` with the `SITE_PASSWORD` repository secret and publishes only the encrypted pages to GitHub Pages, along with the shared assets and the skill ZIPs. One login unlocks all pages for 30 days ("Remember me").

Menus in ChatGPT, Gemini, NotebookLM and Claude change often. The day before each session, a trainer should click through every settings path shown in that day's slides. Before Day 1, open the Google Vids video for demo 7 in its own browser tab, sign in to Suno and ElevenLabs, save one generated song and one voice clip as offline backups, and prepare the trainer's own cloned voice for demo 6. Before Day 2 Session 2, a trainer should also upload both skills to a Claude account and run a full test render of a video. This confirms that ffmpeg works in Claude's code environment on your plan.

## One-time setup

1. Create a **private** repo and push this folder to it. If the repo is public, anyone can read `src/index.html` and the password protects nothing.
2. Go to **Settings → Secrets and variables → Actions → New repository secret**. Name it `SITE_PASSWORD` and give it a long passphrase.
3. Go to **Settings → Pages → Source: GitHub Actions**.
4. Push again, or open **Actions → Deploy encrypted site → Run workflow**.

To change the password, update the secret and re-run the workflow.
