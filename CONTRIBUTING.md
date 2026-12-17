# Contributing

Thanks for helping improve the atlas. Useful contributions include reproducible bug reports, accessibility fixes, clearer source citations, browser compatibility improvements, and tests that protect the historical chart geometry.

## Before opening a change

1. Keep Russell’s historical claims clearly labeled as historical, not scientific consensus.
2. Preserve the source chart’s record order and curve geometry. Put alternate interpretations in a separately labeled view.
3. Do not add images or transcribed material without recording its source and license scope in `ASSET-CREDITS.md`.
4. Do not add secrets, credentials, private user data, or generated build output.

## Verify changes

Use Node.js 22.12 or newer and pnpm 10.26.1:

```sh
pnpm install
pnpm typecheck
pnpm test
BASE_PATH=./ pnpm build
```

For interface changes, include a before/after screenshot or short screen recording in the pull request. Keep screenshots focused on the interface; do not imply that a visualization validates the historical theory.

## Report a bug

Include the browser and device, the steps to reproduce, what you expected, and what happened. For a chart discrepancy, cite the exact source plate or record instead of silently changing the model.
