# AGENTS.md: vmctl-web

Engineering rules for all vmctl repos: https://docs.vmctl.org/contributing/engineering/
(source: `vmctl-docs/contributing/engineering.md`). They apply here in full: size limits,
structure, code style, tests, workflow. This file adds only what is specific to this repo.

Static public websites (Astro workspaces in `sites/*`, shared theme in `shared/theme`).

## Gate

Run before every push. These are the commands of the CI `check` job; the pipeline is the authority.

```sh
npm ci
npm run build
python3 scripts/check_sizes.py
```

## Repo specifics

- Static output only: no external CDNs, web fonts or trackers. Everything is self-hosted.
- Project pages may name works and artists and show work images where the project presents them. No work disks, raw autopsy data, inventory numbers or unreleased per-work research in this repo.
