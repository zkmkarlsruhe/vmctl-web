---
title: "artwork-autopsy begins"
date: 2026-06-23
tags: [analyse]
summary: "Automated understanding: tear a bundle apart, list what it is, what it needs, every host it calls — before a VM ever boots."
---

First commit of **artwork-autopsy**, the analysis module. Given an unknown bundle &mdash; a zip,
a disc image, a loose folder &mdash; it reads the work end to end: what it is, where it begins,
what runtime and era of machine it needs, and every network host it reaches for. The dependency
that kills a work is usually the one not visible in its files &mdash; a server it quietly calls,
a URL it assembles at run time. Finding those before a VM ever boots is the point.
