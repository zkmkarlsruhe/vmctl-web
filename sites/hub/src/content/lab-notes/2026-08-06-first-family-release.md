---
title: "The whole family in one clone — first public release"
date: 2026-08-06
tags: [release]
summary: "v2026.08.06 on github.com/zkmkarlsruhe: all seven repositories, one recursive clone; honest statuses included."
---

Until now only the exhibition controller was public. As of today the whole vmctl family is:
analysis, workbench, exhibition playback, and the shared pieces underneath them, released
together as [v2026.08.06](https://github.com/zkmkarlsruhe/vmctl/releases/tag/v2026.08.06).
One command brings everything, laid out so the parts find each other:

```
git clone --recurse-submodules https://github.com/zkmkarlsruhe/vmctl.git
```

Seven repositories, MIT-licensed: the analysis tool
([artwork-autopsy](https://github.com/zkmkarlsruhe/artwork-autopsy), published alpha), the
revival workbench ([research-vm-controller](https://github.com/zkmkarlsruhe/research-vm-controller),
alpha &mdash; interfaces still moving), the exhibition controller
([exhibition-vm-controller](https://github.com/zkmkarlsruhe/exhibition-vm-controller), published
and in production use), plus the shared foundation, the in-guest agent, the web-archive helper,
and the source of the documentation site. The statuses are printed on the tin on purpose &mdash;
we would rather tell you what is still moving than have you find out.

Releases on GitHub are squashed snapshots: the day-to-day development, with its full history,
happens on ZKM infrastructure, and what lands publicly is the verified state at release time.
If you want to put any of it to work &mdash; or better, have an artwork that needs it &mdash;
[the ways in are here](/contribute/).
