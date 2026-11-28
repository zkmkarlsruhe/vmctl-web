# vmctl-web

> **Made with and by AI.** The code, tests and documentation were written by AI agents. Verified by automated tests, a CI merge gate and a conservator in the loop. [How this was made](https://vmctl.org/how-this-was-made/)

The public websites for the **vmctl** family of born-digital-art conservation tools.
One Astro workspace builds all four sites — static output, no runtime, no external
CDNs or web fonts (everything self-hosted).

## Sites

| Site | Workspace | What it is |
|---|---|---|
| `vmctl.org` | `sites/hub/` | Family front door — plain-language landing, three-pillar split, `/story` origin essay, `/contribute`, Lab Notes |
| `autopsy.vmctl.org` | `sites/autopsy/` | artwork-autopsy — the Analyse pillar's reader home (reading path, 6 chapters) |
| `research.vmctl.org` | `sites/research/` | Research VM Controller (rvmc) — the Revive pillar's reader home (reading path, 9 chapters + papers) |
| `exhibition.vmctl.org` | `sites/exhibition/` | Exhibition VM Controller (evmctl) — the Exhibit pillar's reader home (reading path, 6 chapters) |

`docs.vmctl.org` is its own repo/pipeline ([`vmctl-docs`](../vmctl-docs)).

**Audience is art historians / conservators, not engineers** — every term of art is
explained on first use. The information layers: the hub routes, each pillar subdomain
is the in-depth home for the interested reader, docs.vmctl.org is the technical
reference.

## Layout

```
shared/
  theme/           # @vmctl/theme — ZKM design base (styles/base.css), Astro
                   # components (Masthead, Footer, Fonts); fonts/ holds the ZKM
                   # house font where licensed (see below)
  figures/         # master figure pool; sites copy what they use into public/
sites/
  hub/ autopsy/ research/ exhibition/   # one Astro project each
```

Each site layers its own accent (hub blue `#14506b`, autopsy teal `#0f7d91`, research
indigo `#3b4fa0`, exhibition green `#2f6f57`; docs amber) and its own mark in its
`src/layouts/Base.astro`.

## Build

```bash
npm ci
npm run build                          # all sites -> dist/{hub,research,exhibition,autopsy}
npm run build -w @vmctl/site-hub       # one site
```

## ZKM house font

The sites are set in ZKMSerendipity, the licensed ZKM house font. The font files
(`shared/theme/fonts/ZKMSerendipity-*.woff`) are **not part of the public repository**.
`shared/theme/components/Fonts.astro` emits an `@font-face` only for the files present
at build time; without them the build still succeeds and the sites fall back to a
system font stack (`--serif` / `--sans` in `shared/theme/styles/base.css`).

## Conventions

- Tone: measured, academic, plain-language; British spelling; HTML entities (`&mdash;`, `&rsquo;`, …).
- Zero assumed knowledge: every term of art gets a plain-language explanation on first use.
- Sites cross-link with absolute family URLs (`https://vmctl.org`, `https://research.vmctl.org`, …).
- Old flat `.html` URLs 301-redirect to the Astro directory URLs (nginx-default.conf).

## Deploy

GitLab CI (`.gitlab-ci.yml`): build-check (npm ci + build) → kaniko image
(`Dockerfile`: node build → nginx with all four docroots) → gitops pin
(`MuTech/fleet/gitops/vmctl.docker/vmctl-web`); Portainer redeploys on the pin commit.

## Framing (important)

The vmctl family is a **ZKM Open-Source project (MIT)**, led by Marc Schütze as head
researcher and stewarded at ZKM | Center for Art and Media Karlsruhe for long-term
continuity. It builds on the MIT-licensed exhibition-vm-controller (lineage preserved).

**Lineage:** the **exhibition-vm-controller (evmctl)** is the exhibition-origin tool the
family builds on — also ZKM Open Source, but additionally **DFG/ERC-funded and
team-credited**, with its own DOIs. Those funding/DOI/team credits are evmctl-specific
and stay on the `exhibition.vmctl.org` site; the rest of the family carries the plain
"ZKM Open Source, MIT" line. `sites/exhibition/` is the *site about* evmctl — not the
evmctl code repo (<https://github.com/zkmkarlsruhe/exhibition-vm-controller>).

## Made with and by AI

**The code, the tests and the documentation in this repository were written by AI agents, directed
by one conservator at ZKM.** Not assisted, not autocompleted. The full statement is at
[vmctl.org/how-this-was-made](https://vmctl.org/how-this-was-made/).

**How it is verified.**

- **Automated tests.** Every change runs the test suite in CI, on synthetic bytes rather than lucky
  fixtures.
- **A CI merge gate.** A change reaches `main` only when its full pipeline is green.
- **A conservator in the loop.** A conservator sets every task, checks the results against real
  artworks and decides what ships.
- **Evidence, not assertions.** Facts are extracted deterministically and carry their evidence.
  Coverage is reported honestly, including where a walk only got halfway. Formats we
  reverse-engineer are written down, so a finding can be re-derived by someone who does not trust
  us.

**Why.** Media-art conservation has an enormous surface and a tiny workforce: every work is a
different decade, a different runtime, a different undocumented format. Covering that by hand, at
the pace works are decaying, is not something a one-person team does. The comparison is not
"AI-written tool vs. hand-written tool". It is "this tool vs. no tool", while the disks keep
failing.

**Limits.** Generated code still carries generated blind spots, so anything these tools assert
about an artwork is a starting point for a conservator, never a verdict.
