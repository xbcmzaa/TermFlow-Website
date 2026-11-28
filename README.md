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

`/` · `/features/` · `/download/` · `/documentation/` · `/changelog/` · `/license/` · `/privacy/` · `404.html`

The site is localized to Simplified Chinese (`lang="zh-CN"`). TermFlow and the protocol abbreviations
SSH / RDP / VNC / Telnet stay unchanged.

## Screenshot slots

Four reserved slots, sized **2940 × 1674 px** (1.756:1). Drop PNGs into `public/screenshots/` with the
exact names in `docs/TF_WEBSITE_01_SCREENSHOT_SLOTS.md`; the build swaps the slot for the image.
Connect-type names are SSH, RDP, VNC, Telnet and serial; SFTP is the file panel inside an SSH session.

## Theme
The site ships light and dark palettes. On first visit the theme follows `prefers-color-scheme`;
the header toggle stores an explicit choice in `localStorage` (`tf-theme`) and applies it before paint
via an inline head script. Light tokens live in the `[data-theme="light"]` block of
`src/styles/global.css`; dark is the default `:root` palette.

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
