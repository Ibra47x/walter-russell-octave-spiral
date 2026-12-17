# Release checklist

This project is prepared for a focused public source repository. Creating a public GitHub repository or publishing the site is a separate, deliberate action.

## Before making the repository public

- [ ] Confirm the maintainer or project name used in the MIT notice.
- [ ] Review every row in `ASSET-CREDITS.md`; add source links, terms, and permission records where available.
- [ ] Confirm whether the source-derived dataset and transcribed descriptions can be redistributed under a separate license.
- [ ] Remove or replace any image or source-derived material that should not be redistributed.
- [ ] Review third-party names, quotations, and visual references; do not imply affiliation with Walter Russell’s publishers or other rights holders.
- [ ] Review the Git history and exported file list for credentials, private files, and unrelated Replit workspace content.
- [ ] Create the repository with the app directory as its root; do not publish the surrounding Replit monorepo by accident.
- [ ] Run `pnpm install --frozen-lockfile`, `pnpm typecheck`, `pnpm test`, and `BASE_PATH=./ pnpm build`.
- [ ] Confirm GitHub Pages or another host uses the repository’s base path before enabling automated deployment.

## Before tagging a release

- [ ] Verify the app on desktop and mobile.
- [ ] Confirm all seven table plates and five other archival plates load.
- [ ] Recheck the displayed 121-versus-125 discrepancy and historical-science disclaimer.
- [ ] Update the release notes with the exact source and asset changes.

The repository includes a build-and-integrity workflow. It does not publish the site automatically.
