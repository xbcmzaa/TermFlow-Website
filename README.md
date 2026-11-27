# TermFlow Website

Official website for **TermFlow** — a native macOS workspace for SSH, SFTP, RDP and VNC remote management.

- Framework: Astro + TypeScript + plain CSS
- Output: static site, no server runtime
- Target: GitHub Pages project site
- Public URL: `https://xbcmzaa.github.io/TermFlow-Website/`

## Local development

```bash
npm install
npm run dev      # http://localhost:4321/TermFlow-Website/
npm run build    # static output in dist/
npm run preview  # preview the production build
npm run check    # Astro type/diagnostics check
```

Node.js 22 or later is recommended.

## Pages

`/` · `/features/` · `/screenshots/` · `/download/` · `/documentation/` · `/changelog/` · `/license/` · `/privacy/` · `404.html`

## Screenshot slots

All product screenshots are real TermFlow window captures. Until a capture is supplied, the site renders a
correctly sized placeholder instead of a mock or a concept image.

- Put PNG files in `public/screenshots/` using the exact file names listed in
  `docs/TF_WEBSITE_01_ASSET_INVENTORY.md`.
- Standard: **2940 × 1674 px**, 1.756:1 (1470 × 837 pt at 2×), dark appearance, PNG.
- The build detects an existing file and replaces the placeholder automatically. No code change is needed.
- Never include real IPs, hostnames, usernames, email addresses, keys or credentials.
- Do not modify the app to stage a screenshot.

RDP and VNC slots must stay empty until real-device acceptance is complete.

## Deployment

Live at **https://xbcmzaa.github.io/TermFlow-Website/**.

Current publishing path: `dist/` is pushed to the `gh-pages` branch and GitHub Pages serves it
(Source = branch `gh-pages`, `/`). `public/.nojekyll` keeps the `_astro` asset directory intact.

The Actions workflow is kept at `.github/deploy.yml.disabled` because the deployment token does not
have `Workflows: write`; pushing any file under `.github/workflows/` is rejected. Once that permission
is granted, move it back to `.github/workflows/deploy.yml` and switch Pages Source to GitHub Actions.

See `docs/TF_WEBSITE_01_DEPLOYMENT.md` for the exact release commands.

## Content rules

- Do not describe unimplemented capabilities as supported.
- Do not invent versions, download links or release history.
- Do not add analytics, advertising or tracking scripts.
- TSAL is a custom source-available license, not an OSI-approved open source license.

## License

Website source in this repository is part of the TermFlow project. TermFlow's own code is licensed under
the TermFlow Source Available License (TSAL) 1.1. See the main repository's `LICENSE`,
`COMMERCIAL-LICENSING.md` and `THIRD_PARTY_NOTICES.md`.
