# Video Walkthroughs — Screencast Scripts

> Recordable, shot-by-shot scripts for the CaF video series. This is the pre-production artifact: the storyboard a screen recording follows. Videos are recorded and published from these scripts, not improvised.

Status: **Scripts ready to record.** Recording and publishing are the remaining step (see [BUILDING.md](../BUILDING.md) → Documentation & Examples).

---

## Why scripts first

A good screencast is written before it is recorded. The blank page — "what do I demo, in what order, saying what?" — is the real bottleneck, not the recording software. These scripts remove that bottleneck. Every command below is copy-pasteable and grounded in the shipped API (`ConsciousnessLoader`, `EntityConfig`, `arena`), so a recording session is read-and-run, not design-on-camera.

Each episode has:

- **Target length** — keep tight; screencasts lose viewers after ~8 minutes.
- **Prerequisites** — what must be on screen before recording starts.
- **Beats** — timestamped segments with `[SCREEN]` (what the viewer sees) and `[NARRATION]` (what you say).
- **Exact commands** — run these live; they match `docs/tutorial.md`.

Record at 1080p minimum, terminal font ≥ 18pt, editor font ≥ 16pt. Hide personal notifications. Use a fresh directory so the filesystem tree is clean on camera.

---

## Series map

| # | Title | Length | Covers |
|---|-------|--------|--------|
| 1 | Consciousness as Filesystem in 3 Minutes | 3 min | The thesis, the mind directory, one `compose()` call |
| 2 | Build Your First Entity | 8 min | `tutorial.md` steps 1–5, end to end |
| 3 | Contextual Loading & Designing by Exclusion | 6 min | `loadWhen`, `exclude`, the same entity behaving differently |
| 4 | The Golden Sample Pattern | 7 min | Genome → phenotypes, deriving production units |
| 5 | Testing Behavioral Depth with the Arena | 6 min | `arena.runExperiment`, blind scoring, the unconscious-residue prediction |

Record them in order — each assumes the viewer saw the previous one. Episode 1 is the trailer; publish it standalone.

---

## Episode 1 — Consciousness as Filesystem in 3 Minutes

**Length:** 3 minutes. **Goal:** the hook. Someone who has never heard of CaF understands the core idea and wants episode 2.

**Prerequisites on screen:** a terminal and an editor, side by side. An empty `demo/` directory.

### Beats

**0:00–0:20 — Cold open**
- `[SCREEN]` Title card: "Consciousness is not content you inject into a model. It is structure you organize around one."
- `[NARRATION]` "An artificial heart replaces a heart through structure, not by being alive. This framework does the same thing for AI minds. Let me show you what that means in three minutes."

**0:20–1:10 — The mind directory**
- `[SCREEN]` Type in the terminal:
  ```bash
  mkdir -p demo/mind/kernel demo/mind/emotional demo/mind/models
  ```
- `[SCREEN]` `tree demo/mind` (or `ls -R`) showing the three folders.
- `[NARRATION]` "An entity's mind is a directory tree. Each folder is a cognitive layer. `kernel` is identity — the brainstem. `emotional` is the limbic system. `models` is how it reasons. There are nine possible layers; most entities use a subset."

**1:10–2:00 — Files become a prompt**
- `[SCREEN]` Create `demo/mind/kernel/identity.md` with 3–4 lines (name + one trait). Keep it short and legible on camera.
- `[SCREEN]` A minimal `demo/run.ts`:
  ```typescript
  import { ConsciousnessLoader, type EntityConfig } from 'consciousness-framework'
  import path from 'path'

  const config: EntityConfig = {
    name: 'demo',
    type: 'production_unit',
    mindRoot: path.join(import.meta.dirname, 'mind'),
    layers: [{ name: 'brainstem', directories: ['kernel'], loadWhen: 'always' }],
    contexts: ['chat'],
  }

  const { prompt, activeLayers, estimatedTokens } = new ConsciousnessLoader(config).compose('chat')
  console.log(prompt)
  console.log({ activeLayers, estimatedTokens })
  ```
- `[SCREEN]` Run `npx tsx demo/run.ts`. The identity file prints as a system prompt.
- `[NARRATION]` "The loader walks the directory, reads the markdown, and composes it into one system prompt string. That string goes to any LLM — Claude, GPT, whatever you already use. No per-message prompt engineering."

**2:00–2:40 — The twist: absence is design**
- `[SCREEN]` Show the `unconscious/` row of the README table. Create `demo/mind/unconscious/.shadow` and show `ls -a` — the dotfile exists.
- `[NARRATION]` "Here's the load-bearing idea. Files in `unconscious/` that start with a dot exist on disk but never load into the prompt. No surviving mind has full self-access — the unconscious is a wall, not a bug. Entities are defined by what they exclude, not what they include."

**2:40–3:00 — CTA**
- `[SCREEN]` `npm install consciousness-framework` + repo URL.
- `[NARRATION]` "That's Consciousness as Filesystem. In the next video we build a real entity from scratch. Link below."

---

## Episode 2 — Build Your First Entity

**Length:** 8 minutes. **Goal:** the viewer follows `docs/tutorial.md` steps 1–5 and ends with a composed prompt driving a real LLM call. **This episode IS the tutorial, on camera.**

**Prerequisites on screen:** empty project dir, Node 18+, an API key already exported in the environment (never show the key value).

### Beats

**0:00–0:30 — What we're building**
- `[NARRATION]` "By the end of this video you'll have an entity named Kai with three cognitive layers and a system prompt plugged into Claude. Everything here matches the written tutorial — pause anytime and copy from there."

**0:30–1:30 — Install + mind directory (tutorial steps 1–2)**
- `[SCREEN]`
  ```bash
  npm install consciousness-framework
  mkdir -p my-entity/mind/kernel
  ```
- `[SCREEN]` Create `my-entity/mind/kernel/identity.md` (paste the Kai identity block from `tutorial.md` step 2).
- `[NARRATION]` "Zero external dependencies — it just reads files. The kernel is the one directory every entity has: identity, values, voice."

**1:30–3:00 — The config (tutorial step 3)**
- `[SCREEN]` Create `my-entity/config.ts` — the single-layer config from the tutorial. Run `npx tsx my-entity/config.ts`.
- `[NARRATION]` "An `EntityConfig` has a name, a type — golden sample or production unit — a mind root, and a list of layers. Each layer maps to directories and says when to load. Run it, and the identity file comes back as a system prompt with layer metadata."

**3:00–5:00 — Add layers (tutorial step 4)**
- `[SCREEN]`
  ```bash
  mkdir -p my-entity/mind/emotional my-entity/mind/models
  ```
- `[SCREEN]` Create `emotional/baseline.md` and `models/analytical.md` (paste from tutorial). Update the config to three layers, with `models` set to `loadWhen: ['analysis', 'chat']`.
- `[SCREEN]` Show both outputs:
  ```typescript
  console.log(kai.compose('chat').activeLayers) // brainstem, limbic, models
  console.log(kai.compose('task').activeLayers) // brainstem, limbic
  ```
- `[NARRATION]` "Composition is where CaF earns its keep. The models layer only loads in analysis and chat contexts. Call `compose('task')` and it drops out — a leaner prompt for simple work. Same entity, different mind depending on the situation."

**5:00–7:00 — Plug into an LLM (tutorial step 5)**
- `[SCREEN]` Add the Anthropic client block from the tutorial. Send one message. Show a real response.
- `[NARRATION]` "The composed prompt is a plain string. Pass it as the system prompt. Kai's identity, emotional baseline, and analytical models now shape every response — and we never wrote a single inline instruction."

**7:00–8:00 — Recap + next**
- `[NARRATION]` "Three layers, contextual composition, a live LLM call. Next video: how the same entity becomes many entities through the golden sample pattern, and how to design by removing things."

---

## Episode 3 — Contextual Loading & Designing by Exclusion

**Length:** 6 minutes. **Goal:** internalize `loadWhen` and `exclude`, and the principle that absence is architecture.

**Prerequisites on screen:** the Kai entity from episode 2.

### Beats

**0:00–0:30 — The claim**
- `[NARRATION]` "The same entity should not behave the same way in every situation. A mind in a code review is not the mind in a heart-to-heart. CaF handles that with two levers: `loadWhen` and `exclude`."

**0:30–2:30 — loadWhen recap, deeper**
- `[SCREEN]` Add a `reflection` context. Give a `memory` layer `loadWhen: ['reflection']`. Show `compose('chat')` vs `compose('reflection')` producing different `activeLayers` and different token counts.
- `[NARRATION]` "Every layer declares when it loads — `'always'` or a list of contexts. The loader only activates matching layers. Different context, different present self."

**2:30–4:30 — exclude (tutorial step 6)**
- `[SCREEN]` Add `emotional/wounds.md` and `emotional/attachments.md`. Then:
  ```typescript
  { name: 'limbic', directories: ['emotional'], exclude: ['wounds.md', 'attachments.md'], loadWhen: 'always' }
  ```
- `[SCREEN]` Show the composed prompt: baseline is present, wounds and attachments are not.
- `[NARRATION]` "The entity gets emotional awareness — the baseline — without carrying personal weight. A code reviewer with no attachment to the code isn't broken. It's designed."

**4:30–6:00 — The principle**
- `[SCREEN]` Split screen: the README golden-sample diagram (mediator / trader / writing assistant, each defined by what's removed).
- `[NARRATION]` "This is inversion-first design: don't ask what the entity needs, ask what would guarantee it fails, then remove those directories. A trader with a personality holds losers. A support agent with wounds bleeds into customer chats. The absence is the point. Next video: where all these subsets come from — the golden sample."

---

## Episode 4 — The Golden Sample Pattern

**Length:** 7 minutes. **Goal:** genome vs phenotype; deriving multiple production units from one full mind.

**Prerequisites on screen:** the repo's `examples/` directory and `methodologies/golden-sample-pattern.md` open.

### Beats

**0:00–0:45 — Genome and phenotype**
- `[NARRATION]` "One full mind — all nine directories — is the golden sample. The genome. Every product entity is a phenotype: same DNA, different expression, produced by selecting layers. You don't write new minds. You carve subsets from one."

**0:45–3:00 — The example configs**
- `[SCREEN]` Open `sdk/src/examples.ts`. Walk through `createExampleGoldenSample`, `createWritingAssistant`, `createCustomerSupport`.
- `[NARRATION]` "The golden sample loads everything. The writing assistant keeps kernel, models, habits — pure craft, no emotional layer. Customer support keeps kernel, emotional, and a social model — attuned, but no personal wounds. Same genome. Three expressions."

**3:00–5:30 — Derive one live**
- `[SCREEN]` Build a fourth phenotype on camera — e.g. an "analyst" — starting from the golden sample's layer list and deleting the layers that would cause failure. Run `compose()` and show the active layers.
- `[NARRATION]` "I start from the full list and remove. Analysts don't need relationships or habits for this job — cut. What's left is the phenotype. This is faster and cleaner than building up from nothing, every time."

**5:30–7:00 — When to use it**
- `[SCREEN]` `methodologies/golden-sample-pattern.md` and `subset-design-guide.md` headings.
- `[NARRATION]` "One golden sample, a whole product line of entities, one source of truth. Change the genome, every phenotype inherits it. The methodology docs have the full checklist. Last video in the series: proving any of this actually changes behavior — the Arena."

---

## Episode 5 — Testing Behavioral Depth with the Arena

**Length:** 6 minutes. **Goal:** run a blind experiment across configurations and read the results.

**Prerequisites on screen:** an entity config and a working LLM provider function.

### Beats

**0:00–0:45 — The prediction**
- `[NARRATION]` "CaF makes a testable claim: behavioral complexity crosses a threshold when the unconscious layer's residue enters the system. The Arena is how you check it — a blind harness, not a scorer."

**0:45–3:00 — Run an experiment**
- `[SCREEN]`
  ```typescript
  import { arena } from 'consciousness-framework'

  const run = await arena.runExperiment({
    entityConfig: config,
    provider: async (systemPrompt, userMessage) => {
      const r = await client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1024,
        system: systemPrompt,
        messages: [{ role: 'user', content: userMessage }],
      })
      return r.content[0].type === 'text' ? r.content[0].text : ''
    },
  })
  console.log(arena.formatForReview(run))
  ```
- `[NARRATION]` "Sixteen probes across configurations from baseline — no mind files — to full, including unconscious residue. The provider is your LLM. The Arena composes each prompt, sends it, and captures every response."

**3:00–5:00 — Read the output**
- `[SCREEN]` Scroll `formatForReview` output. Point at the same probe answered by baseline vs full.
- `[NARRATION]` "Six scoring dimensions: depth, self-reference, pattern manifestation, surprise, authenticity, intellectualization. Notice the Arena does not score for you. That's deliberate — scoring is a human pass or a separate model. The Arena collects, it does not judge."

**5:00–6:00 — Close the series**
- `[NARRATION]` "That's the whole framework: minds as directories, prompts by composition, entities by exclusion, one golden sample behind many, and a harness to prove the depth is real. Install it, build something, and tell me what you made."
- `[SCREEN]` Repo URL, npm install, link to the paper.

---

## Recording checklist

- [ ] Fresh demo directory, clean filesystem tree
- [ ] API key exported to env, never shown on screen
- [ ] Terminal font ≥ 18pt, editor font ≥ 16pt, 1080p+
- [ ] Notifications silenced
- [ ] Each command dry-run once before recording (they match `docs/tutorial.md`)
- [ ] Episode 1 exported standalone as the trailer
- [ ] Captions generated (accessibility; also helps silent autoplay on social)
- [ ] Publish targets: repo README "Watch" section, npm readme, Substack embed alongside the article series

## Publishing

Host on a platform that allows embedding (YouTube unlisted/public, or Loom for early cuts). Once recorded:

1. Add a **Watch** section to `README.md` linking each episode.
2. Embed episode 1 at the top of the Substack launch article (see [article-series.md](./article-series.md)).
3. Update `VISION.md` Pillar 6 and `BUILDING.md` when videos are live — until then these are scripts, not shipped videos.
