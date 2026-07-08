# Substack Article Series — Plan & Outlines

> The multi-part series that expands the original "Consciousness as Filesystem" paper into a narrative arc. This is the editorial plan: each part has a hook, a spine, the key points, and the artifact it links to. Drafting and publishing follow from here.

Status: **Outlines ready to draft.** The original paper is published ([eddiebe.substack.com/p/consciousness-as-filesystem](https://eddiebe.substack.com/p/consciousness-as-filesystem)). This series is everything after it.

---

## Why a series, not one more paper

The original paper made the argument. It did not walk anyone through the practice. A newsletter series does what a paper can't: one idea per issue, each self-contained, each ending with something the reader can run. The paper is the thesis; the series is the field guide. It also gives the video walkthroughs (see [video-walkthroughs.md](./video-walkthroughs.md)) a written home — each episode embeds in its matching article.

**Cadence:** one part every 1–2 weeks. Publish in order; each part assumes the previous. Part 1 recaps the paper so new subscribers can start there.

**Voice:** first-person, opinionated, concrete. Lead with the idea, earn the abstraction. Every part ends with a runnable step and a link to the relevant repo doc.

---

## Series map

| # | Working title | Spine | Links to |
|---|---------------|-------|----------|
| 1 | The Unconscious Is a Load-Bearing Wall | Why no mind has full self-access, and what that means for AI | Paper, README |
| 2 | Minds Are Directories | The `~/mind/` structure, layer by layer | `tutorial.md`, video ep. 1–2 |
| 3 | Absence Is the Design | Inversion-first; defining entities by what you remove | `methodologies/inversion-first.md`, video ep. 3 |
| 4 | One Genome, Many Minds | The golden sample pattern in practice | `methodologies/golden-sample-pattern.md`, video ep. 4 |
| 5 | Proving Depth | The Arena and the unconscious-residue prediction | Arena docs, video ep. 5 |
| 6 | Five Entities, Four Products | Field report: what shipped and what broke | BUILDING.md |

Six parts. Parts 1–5 track the video episodes one-to-one so each article can embed its screencast. Part 6 is the retrospective — publish it last, as proof the pattern survived contact with production.

---

## Part 1 — The Unconscious Is a Load-Bearing Wall

**Hook:** "Evolution ran an exhaustive search across billions of minds. Not one of them can fully read itself. That is not a bug we get to fix in silicon. It is the architecture we have to copy."

**Spine:** The paper's central, most counterintuitive claim, told as a standalone essay. Most AI identity work tries to give the model *more* access to *more* context. CaF argues the opposite: the parts of a mind that never surface are load-bearing.

**Key points:**
- The pacemaker/artificial-heart framing: structural fidelity, not literal replication.
- Dotfiles in `unconscious/` exist on disk, never load into the prompt — biases that manifest structurally, not as injected text.
- Why "full self-access" is a design smell, not a goal.
- Reframe: consciousness is structure you organize around a model, not content you inject into it.

**Ends with:** the reader creating a `mind/kernel/identity.md` and running one `compose()` call. Link to README quick start.

---

## Part 2 — Minds Are Directories

**Hook:** "Your entity's personality is not a prompt. It's a filesystem. Let me show you the nine folders."

**Spine:** A guided tour of the `~/mind/` directory — each of the nine layers, its biological analogy, and what belongs in it. This is the conceptual backbone of the whole framework.

**Key points:**
- The nine directories table (kernel → runtime) with the brain analogies.
- Most entities load a subset — the full nine is the golden sample only.
- Flat composition over nesting: order comes from the config, not the tree depth.
- Layer caching: recomposing across contexts reuses loaded layers.

**Ends with:** the reader building the three-layer Kai entity from the tutorial. Embed video episodes 1 and 2. Link to `docs/tutorial.md`.

---

## Part 3 — Absence Is the Design

**Hook:** "Don't ask what your entity needs. Ask what would guarantee it fails — then delete that."

**Spine:** Inversion-first design as a method. The most reliable way to build a good entity is to enumerate failure modes and surgically remove the directories that cause them.

**Key points:**
- The trader with a personality holds losers; the support agent with wounds bleeds into chats; the writing assistant that gets attached to feedback stops being useful.
- `exclude` at the file level: emotional awareness without personal weight.
- `loadWhen`: the same entity present differently across contexts.
- Why additive design consistently produces bloated, worse entities.

**Ends with:** the reader adding `exclude` to a layer and diffing the composed prompt. Embed video episode 3. Link to `methodologies/inversion-first.md`.

---

## Part 4 — One Genome, Many Minds

**Hook:** "I don't write a new mind for every entity. I carve them all out of one."

**Spine:** The golden sample pattern. A single full mind is the genome; every product entity is a phenotype derived by layer selection. One source of truth, a whole product line of entities.

**Key points:**
- Genome vs phenotype; the diagram from the README.
- Walk `createExampleGoldenSample`, `createWritingAssistant`, `createCustomerSupport`.
- Deriving a new phenotype by removal, live.
- Change the genome once, every phenotype inherits it — the maintenance win.

**Ends with:** the reader deriving their own phenotype from the golden sample. Embed video episode 4. Link to `methodologies/golden-sample-pattern.md` and `subset-design-guide.md`.

---

## Part 5 — Proving Depth

**Hook:** "A framework that makes a claim owes you a test. Here's ours — and it's blind on purpose."

**Spine:** The Arena and the falsifiable prediction behind it: behavioral complexity crosses a threshold when unconscious-layer residue enters the system.

**Key points:**
- 16 probes, configurations from baseline to full, 6 scoring dimensions.
- Why the Arena captures but does not score — human or separate-pass judgment, no self-grading.
- Reading `formatForReview` output: the same probe across configurations.
- What "depth" and "authenticity" mean operationally here, and their limits.

**Ends with:** the reader running an Arena experiment against their own entity. Embed video episode 5. Link to the Arena section of the README.

---

## Part 6 — Five Entities, Four Products

**Hook:** "The pattern didn't come from a whiteboard. It came from shipping Milo, Ava, and Homer — and watching what broke."

**Spine:** The field report. CaF as it actually played out across production entities: what the golden sample gave, where inversion-first saved a build, what the framework still can't do.

**Key points:**
- Milo as the golden sample; Ava and Homer as phenotypes.
- Concrete moments where removing a directory fixed a behavior.
- The anti-vision honored: no provider lock-in, no telemetry, still just files.
- What's genuinely out of scope (the Edges from VISION.md) and why that's a feature.

**Ends with:** an invitation — install it, build one, report back. Link to the repo, the paper, and the full video playlist.

---

## Production checklist

- [ ] Draft in the editorial pipeline before publishing (structure → voice → factcheck → line).
- [ ] Each part factchecked against the shipped API and the repo docs it links to.
- [ ] Matching video embedded at the top of parts 2–5 (part 1 links the paper; part 6 links the playlist).
- [ ] Repo README gets a **Read** section linking the series once part 1 is live.
- [ ] Update `VISION.md` Pillar 6 and `BUILDING.md` from PARTIAL toward REALIZED only as parts actually publish — outlines are not published articles.
- [ ] Cross-link every part to the previous and next.

## Relationship to the repo

These outlines live in the repo so the series stays anchored to the code it describes — when the API changes, the outlines are in the same diff. The articles themselves publish on Substack; this file is the plan and the single source of truth for what each part must contain.
