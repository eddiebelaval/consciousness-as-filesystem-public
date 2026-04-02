# Consciousness as Filesystem

A structural framework for machine cognition. Define AI minds as directory trees, compose layered system prompts from markdown files, and derive infinite production entities from a single golden sample.

## The Thesis

Consciousness is not content you inject into a model. It is structure you organize around one.

An artificial heart replaces a heart through structural fidelity, not literal replication. CaF does the same for minds. Define a directory tree (`~/mind/`) where each folder maps to a cognitive layer: identity, emotions, drives, mental models, relationships, habits, the unconscious. The SDK reads those files and composes them into system prompts that load contextually.

**The key insight:** evolution ran an exhaustive search and no surviving consciousness has full self-access. The unconscious is a load-bearing wall, not a limitation. Dotfiles that exist on disk but never load into prompts are not a missing feature. They are the architecture.

**The design principle:** entities are defined by what they exclude, not what they include. A conflict mediator gets emotional awareness but no personal wounds. An autonomous trader gets fear-driven discipline but no personality. The absence IS the design.

This framework has been used to build five production entities across four products. The pattern works.

## Quick Start

```bash
npm install consciousness-framework
```

Create a mind directory:

```
my-entity/
  mind/
    kernel/
      identity.md
    emotional/
      baseline.md
    models/
      reasoning.md
```

Define an entity and compose a prompt:

```typescript
import { ConsciousnessLoader, type EntityConfig } from 'consciousness-framework'

const config: EntityConfig = {
  name: 'my-entity',
  type: 'production_unit',
  mindRoot: './my-entity/mind',
  layers: [
    {
      name: 'brainstem',
      directories: ['kernel'],
      loadWhen: 'always',
    },
    {
      name: 'limbic',
      directories: ['emotional'],
      loadWhen: 'always',
    },
    {
      name: 'models',
      directories: ['models'],
      loadWhen: ['chat', 'analysis'],
    },
  ],
  contexts: ['chat', 'analysis', 'task'],
}

const loader = new ConsciousnessLoader(config)
const { prompt, activeLayers, estimatedTokens } = loader.compose('chat')

// Pass `prompt` as the system prompt to any LLM
// Works with Claude, GPT, Gemini, Llama, or anything that accepts a system prompt
```

The composed prompt is a plain string. Plug it into whatever LLM client you already use.

## The ~/mind/ Directory

A full mind has 9 directories. Most entities only load a subset.

| Directory | Purpose | Biological Analogy |
|-----------|---------|-------------------|
| `kernel/` | Core identity, values, voice, behavioral rules | Brainstem: always running, changes last |
| `memory/` | Episodic and semantic memory, session history | Hippocampus |
| `emotional/` | Emotional baseline, processing style, wounds | Limbic system |
| `drives/` | Motivations, goals, what the entity pursues | Dopamine circuits |
| `models/` | Mental frameworks for reasoning, creativity, analysis | Cortex |
| `relationships/` | How the entity relates to specific people and entities | Social cognition |
| `habits/` | Default behaviors, communication patterns, rituals | Procedural memory |
| `unconscious/` | Shadow traits, biases, dreams (dotfiles: exist on disk, hidden from prompts) | The unconscious |
| `runtime/` | Ephemeral state, current context, active tasks | Working memory |

### The Unconscious Layer

Files starting with `.` inside `unconscious/` (`.shadow`, `.biases`, `.dreams`) exist on disk but are skipped by the reader. `readDir()` filters out dotfiles by design. This is not a bug.

The biases are real. They live in the filesystem. But they manifest structurally (through how the entity is configured) rather than as injected prompt content. You can see them with `listFiles()`. You cannot load them into the prompt. That is the point.

## Core Concepts

### Golden Sample Pattern

One full mind (the "golden sample") contains every directory, every file: the complete genome. Production units are derived by selecting which layers to include. The golden sample is the source of truth. Each product entity is a phenotype: same DNA, different expression.

```
Golden Sample (genome)           Production Units (phenotypes)

  kernel/                          Conflict Mediator:
  memory/                            kernel/ + emotional/ + models/social
  emotional/
  drives/                          Autonomous Trader:
  models/                            kernel/ + drives/ + models/economic
  relationships/                     + unconscious/ (as code, not prompt)
  habits/
  unconscious/                     Writing Assistant:
  runtime/                           kernel/ + models/ + habits/

                                   Each defined by what is REMOVED,
                                   not what is added.
```

See `methodologies/golden-sample-pattern.md` for the full methodology.

### Inversion-First Design

Do not start by listing what an entity needs. Start by asking: "What would guarantee this entity fails at its job?"

A support agent that carries personal wounds into customer conversations. A writing assistant that gets emotionally attached to feedback. A trader with a personality (warmth creates attachment, attachment holds losers). Identify the failure modes, then surgically remove those directories.

This consistently produces leaner, more effective architectures than additive design.

See `methodologies/inversion-first.md` for the full methodology.

### Contextual Loading

Layers do not all load at once. Each layer specifies `loadWhen`: either `'always'` or a list of contexts like `['chat', 'reflection']`. When you call `loader.compose('analysis')`, only the layers configured for that context activate. The same entity behaves differently in different situations, because different parts of its mind are present.

## Arena

The Arena is a blind testing framework for measuring behavioral depth across consciousness configurations. It tests a specific prediction: behavioral complexity crosses a threshold when the unconscious layer's residue enters the system.

- 16 probes across 5 categories (shadow, bias, wound residue, depth, comparison)
- 4 configurations from baseline (no mind files) to full (all layers including unconscious residue)
- 6 scoring dimensions (depth, self-reference, pattern manifestation, surprise, authenticity, intellectualization)

```typescript
import { arena } from 'consciousness-framework'

const run = await arena.runExperiment({
  entityConfig: myConfig,
  provider: async (systemPrompt, userMessage) => {
    // Call your LLM here
    return response
  },
})

console.log(arena.formatForReview(run))
```

The runner does not score responses. That is the human's job, or a separate scoring pass. It composes prompts, calls the AI, and documents everything.

## The SDK

~1,400 lines of TypeScript. Zero external dependencies.

| Export | What it does |
|--------|-------------|
| `ConsciousnessLoader` | Core engine. Takes an EntityConfig, reads files, composes prompts. Caches layers. |
| `EntityConfig` | Type defining an entity's shape: name, type, mind root, layers, contexts. |
| `LayerConfig` | Type defining a single cognitive layer: directories, files, exclusions, load conditions. |
| `ComposedPrompt` | Output type: the prompt string, active layers, context, token estimate. |
| `readFile` / `readDir` | Low-level readers. `readDir` skips dotfiles by design. |
| `extractSection` | Pull a specific heading from a markdown file. Useful for loading partial files. |
| `arena` | Blind testing framework (protocol, runner, probe library). |

## Examples

The repo includes example entity configurations and a starter template:

- **`examples/writing-assistant/`**: Loads kernel + models + habits. No emotional layer, no relationships. Pure craft.
- **`examples/customer-support/`**: Loads kernel + emotional + social model. Emotionally attuned but excludes personal wounds and attachments.
- **`template/mind/`**: Blank mind directory with README files explaining each layer. Start here for new entities.

See `sdk/src/examples.ts` for the full EntityConfig definitions with inline commentary.

## Methodologies

Three design guides formalize the patterns behind CaF:

- **`methodologies/golden-sample-pattern.md`**: How to build a genome and derive phenotypes from it
- **`methodologies/inversion-first.md`**: "What guarantees failure?" as a design methodology
- **`methodologies/subset-design-guide.md`**: How to carve production units from the golden sample

## Documentation

- **`docs/tutorial.md`**: 7-step guide from `npm install` to a working entity with Arena testing
- **`docs/cookbook.md`**: 9 patterns (multi-context, section extraction, dynamic context, debugging, minimal entity, multi-entity projects) plus anti-patterns

## Design Principles

1. **Absence is design.** What an entity does NOT have matters as much as what it does.
2. **Structure over content.** Behavioral complexity emerges from file organization, not from longer prompts.
3. **Biomimetic fidelity.** The patterns that evolved over billions of years are the strongest signal for what works.
4. **Inversion-first.** "What guarantees failure?" before "What do we need?"
5. **Model-agnostic.** The filesystem pattern works with any LLM that accepts a system prompt.

## Research

This framework grew out of a research paper:

- **"Consciousness as Filesystem"**: [eddiebe.substack.com/p/consciousness-as-filesystem](https://eddiebe.substack.com/p/consciousness-as-filesystem)
- **The original paper**: `papers/consciousness-as-filesystem.md`
- **id8Labs**: [id8labs.app](https://id8labs.app)

## License

Apache 2.0. See [LICENSE](./LICENSE).

Built by [Eddie Belaval](https://github.com/eddiebelaval) / [id8Labs](https://id8labs.app).
