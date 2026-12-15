# H.O. Abalos BuildTech website

Company website for H.O. Abalos BuildTech Integrated Inc., built from the company profile.

- `site/` – the website (plain HTML, CSS and JS, no build step). Open `site/index.html` or run `npm run serve`.
- Playwright CLI – [microsoft/playwright-cli](https://github.com/microsoft/playwright-cli) (`@playwright/cli`): drive a browser from the terminal (open, click, fill, snapshot, screenshot). Its agent skill is in `.claude/skills/playwright-cli`. Example: `npm run serve` then `npx playwright-cli open http://localhost:4173` and `npx playwright-cli screenshot`.
- `tests/` – Playwright checks on desktop and phone: no script errors, project filter, scroll-built tower, before/after slider, contact email, and full-page screenshots in `screenshots/`.
- `vendor/` – design and tooling repos, added as git submodules:
  - `taste-skill` – [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill): agent skill for art direction and design taste.
  - `vercel-agent-skills` – [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills), which holds the `web-design-guidelines` skill (UI, accessibility and UX review).
  - `awesome-design-skills` – [bergside/awesome-design-skills](https://github.com/bergside/awesome-design-skills): 68 DESIGN.md / SKILL.md style files.
  - `screenshot-to-code` – [abi/screenshot-to-code](https://github.com/abi/screenshot-to-code): turns a screenshot into HTML/Tailwind code. It is a separate app; see its README to run it (needs an AI API key).
- `.claude/skills/` – `playwright-cli`, plus links to `taste-skill` and `web-design-guidelines`, so Claude Code picks them up in this repo.

## Setup

```sh
git clone --recurse-submodules https://github.com/hoabiagent/hoabi-website.git
cd hoabi-website
npm install
npx playwright install chromium
npm test
```

If you cloned without `--recurse-submodules`, run `git submodule update --init`.

## Photo upscaling

`tools/upscale.py` runs [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) (`RealESRGAN_x4plus` weights, loaded with `spandrel` on CPU) over the photos extracted from the company profile and saves sharper WebP files (max 1600px, hero 2400px):

```sh
pip install torch spandrel pillow numpy
curl -L -o /tmp/esr/RealESRGAN_x4plus.pth https://github.com/xinntao/Real-ESRGAN/releases/download/v0.1.0/RealESRGAN_x4plus.pth
python tools/upscale.py <source-jpg-folder> site/img
```

## Hosting

The site is published with GitHub Pages by `.github/workflows/pages.yml`, which deploys the `site/` folder on every push to `main` that changes it (or run it by hand from the Actions tab). One-time setup: Settings → Pages → Source: **GitHub Actions**. On a free GitHub plan the repository must be public for Pages to work.

Live address: https://hoabiagent.github.io/hoabi-website/ (a custom domain can be added later under Settings → Pages → Custom domain).
