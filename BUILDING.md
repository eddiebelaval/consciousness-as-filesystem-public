# BUILDING.md — Consciousness Framework

> From a research paper to a published SDK -- how CaF became code.

Last updated: 2026-07-08

---

## The Paper (Feb 2026)

"Consciousness as Filesystem" started as a research paper by Eddie Belaval at id8Labs. The core insight: a pacemaker replaces a heart -- silicon doing what flesh did, organized just right. What if the same approach applied to minds? Organize files into the right directory structure, and behavioral depth emerges from the composition. The paper formalized the ~/mind/ directory as a structural pattern for AI identity.

## From Paper to Code

The first implementation was internal -- part of the private consciousness repo (49 files, 20 tests) used to build entity configs for Milo (the golden sample), Ava (AI companion in Parallax), and Homer (dashboard entity). The pattern proved itself across three production entities before any code was open-sourced.

## ConsciousnessLoader

The core engine was extracted into a standalone SDK. ~1,400 lines of TypeScript, zero external dependencies. It reads an EntityConfig, walks the mind directory, loads markdown files according to layer rules, and composes them into a single system prompt string. Key design decisions:

- **Flat composition over nesting.** Layers are composed sequentially, not hierarchically. The order is defined by the EntityConfig, not the directory structure.
- **Dotfile exclusion.** Files starting with `.` inside `unconscious/` exist on disk but are skipped by `readDir()`. The biases are real -- they live in the filesystem -- but they manifest structurally rather than as injected prompt content.
- **Layer caching.** Once a layer is loaded, its content is cached. Recomposing with a different context reuses cached layers that appear in both contexts.

## The Arena

Built to test a specific prediction: behavioral complexity crosses a threshold when unconscious layer residue enters the system. The Arena runs 16 probe prompts against 8 configurations (baseline through full) and captures responses for blind scoring across 6 dimensions. The framework deliberately does NOT auto-score -- human evaluation or a separate scoring pass is required.

## Entity Configs

Pre-built configs demonstrate the golden sample pattern:
- **createMiloConfig** -- The golden sample. All 9 directories. Full genome.
- **createAvaConfig** -- AI companion. Emotional + relational layers. Excludes analytical models.
- **createHomerConfig** -- Dashboard entity. Analytical + operational layers. Excludes emotional depth.

Each config shows that entities are defined by what is removed, not what is added.

## The Pipeline

The ConsciousnessPipeline models preconscious processing through 5 biological gates: sensory gating, pattern matching, emotional tagging, relevance filtering, and attention allocation. Stimuli pass through each gate before reaching conscious processing. This is active development on the `feat/preconscious-pipeline` branch.

## npm Publishing (Mar 2026)

Published as `consciousness-framework` on npm under Apache 2.0. The choice of Apache over MIT was deliberate -- it provides patent protection relevant to the CaF pattern claims. Zero external dependencies ensures the SDK works in any Node.js environment without version conflicts.

## Documentation & Guides (Mar 2026)

The v0.1.0 release shipped with a README, two example entities, and three methodology docs. The gap was tutorial content -- a step-by-step guide for someone who has never used CaF. The SDK had all the APIs, but no walkthrough showing how to go from `npm install` to a working entity.

Two docs were added to close this gap:

**docs/tutorial.md** -- A 7-step guide that walks through building an entity from scratch: installing the SDK, creating the mind directory, defining an EntityConfig, adding multiple layers with contextual loading, plugging the composed prompt into an LLM client (Claude example), designing through exclusion, and running Arena tests. Covers every API surface the SDK exposes in the order a new user would encounter them.

**docs/cookbook.md** -- 9 patterns plus anti-patterns, each self-contained with working code:
- Multi-context entities (different behavior per situation)
- Section extraction (partial file loading by heading)
- Deriving production units from a golden sample
- Dynamic context selection at runtime
- Inspecting and debugging what gets loaded
- File-level layer definitions
- Targeted Arena tests (single probe, single category)
- Minimal viable entity (the smallest useful CaF entity)
- Multiple entities in one project

The anti-patterns section documents the three most common mistakes: loading everything, mixing CaF with inline prompt engineering, and copying configs without running the design process.

**What remains:** Video walkthroughs (screencasts showing the build process visually) and the Substack article series expanding the research paper into a multi-part series. These are content production tasks that require recording/publishing infrastructure, not code changes.

## Documentation & Examples — Pre-Production Artifacts (Jul 2026)

The two remaining Pillar 6 gaps — video walkthroughs and the Substack series — were stuck on the wrong bottleneck. The blocker was framed as "requires recording/publishing infrastructure," but the actual hard part of both is the blank page: what to demo, in what order, saying what. The recording software and the Substack editor were never the constraint.

This HEAL session shipped the pre-production artifacts that remove that bottleneck, both grounded in the shipped API (`ConsciousnessLoader`, `EntityConfig`, `arena`) so recording and drafting are read-and-run, not design-from-scratch:

**docs/video-walkthroughs.md** — Five recordable screencast scripts (3–8 min each): the 3-minute thesis trailer, the build-your-first-entity walkthrough (mirrors `tutorial.md` on camera), contextual loading & exclusion, the golden sample pattern, and Arena testing. Each script has timestamped beats with `[SCREEN]`/`[NARRATION]` cues and copy-pasteable commands, plus a recording checklist and publishing plan. A video's first shippable slice is the storyboard it follows — that is what this file is.

**docs/article-series.md** — A six-part Substack series plan that expands the original paper: per-part hooks, spines, key points, and the repo doc each part links to. Parts 1–5 map one-to-one to the video episodes so each article embeds its screencast; part 6 is the production retrospective. Includes an editorial production checklist.

**Why this counts as progress and what is honest about it:** these are scripts and outlines, not recorded videos or published articles. Pillar 6 stays PARTIAL. But the gap moved from "no plan exists" to "ready to record / ready to draft" — the genuine first slice of the video-walkthrough milestone, delivered in-repo where it stays anchored to the code it describes. Recording and publishing remain the final step, and Pillar 6 should only move toward REALIZED as videos go live and articles publish. The docs themselves say this explicitly so no one mistakes the scripts for shipped content.

## README Refresh (Apr 2026)

The README was rewritten to lead with the CaF thesis and design principles rather than dry SDK documentation. Added production context (five entities across four products), expanded golden sample examples to include trader and mentor phenotypes, added inversion-first rationale, and linked to the methodology docs and documentation guides. The SDK API reference was preserved in full.

This was a documentation quality improvement, not a code change. Pillar 6 (Documentation & Examples) status is unchanged -- the remaining gaps are content production tasks (video walkthroughs, Substack article series) that require recording and publishing infrastructure.

## Key Dates

- **Feb 2026** -- "Consciousness as Filesystem" paper written
- **Feb 2026** -- Internal implementation (private repo, 49 files, 20 tests)
- **Mar 12, 2026** -- Open-source SDK published on GitHub and npm
- **Mar 16, 2026** -- Preconscious pipeline work begins (feat/preconscious-pipeline)
- **Mar 20, 2026** -- Tutorial guide and cookbook patterns added (docs/)
- **Apr 2, 2026** -- README rewritten with stronger thesis and production context
