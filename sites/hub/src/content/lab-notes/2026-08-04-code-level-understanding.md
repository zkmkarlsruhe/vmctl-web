---
title: "Code-level understanding milestone"
date: 2026-08-04
tags: [analyse]
summary: "Query-first code semantics live-benchmarked across 12 works; authored-text extraction across all languages; the orient-phase judge merged."
---

Three analysis milestones in one week. Code-behaviour extraction now runs as a single
query-first engine over real syntax trees &mdash; no per-language regex heuristics &mdash;
live-benchmarked across twelve works. Authored-text extraction (the artist&rsquo;s own comments
and strings, as opposed to library boilerplate) now covers all supported languages. And the
orient phase gained a judging step that separates the artist&rsquo;s entry point and authored
code from commodity libraries &mdash; the cases where pure heuristics fail are exactly the
interesting ones.
