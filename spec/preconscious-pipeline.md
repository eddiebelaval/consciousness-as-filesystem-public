# Preconscious Pipeline Specification

The preconscious pipeline models the biological lag between subconscious processing and conscious awareness. In neuroscience, this lag is measured at 350ms to 10 seconds — the gap between when the brain begins processing a stimulus and when consciousness "receives" the result.

This is not latency. It is processing time. What arrives at consciousness is not raw input — it is a heavily filtered, emotionally tagged, bias-distorted, relevance-gated summary of what the subconscious already decided. Consciousness receives a press release, not a data feed.

The pipeline implements this processing structurally. Same entity, same files, different composition path. The independent variable is the processing, not the content.

---

## Why This Exists

The consciousness filesystem defines nine directories — the anatomy of mind. The existing loader reads those directories and concatenates them into a system prompt. This is flat composition: read and stack.

Biology does not work this way. Between sensory input and conscious awareness, five processing stages transform the signal:

1. **Threat scanning** (amygdala) — fires before cortex processes content
2. **Emotional coloring** (limbic system) — tags everything with affective valence
3. **Memory pattern matching** (hippocampus) — retrieves relevant context, not all context
4. **Bias distortion** (distributed) — systematic processing errors invisible to introspection
5. **Narrative assembly** (prefrontal cortex) — constructs coherent "experience" from survivors

Most input is filtered out. Consciousness only sees the survivors of this gauntlet.

CaF's claim is biomimicry — first-principles decomposition and structural rebuild. The filesystem models the anatomy. The pipeline models the physiology. Without it, the most interesting thing in consciousness (the processing that produces emergent behavior) is a `join('\n\n')`.

---

## The Five Gates

### Gate 1: Bias Reading

The `.biases` dotfile in `unconscious/` is read directly by the pipeline through a privileged channel that bypasses the normal consciousness reader. The reader's `readDir()` skips dotfiles — the entity cannot introspect on its biases through normal reading. The pipeline reads them for structural decisions only.

**Biases are NEVER included in the entity's prompt.** Only their structural effects are — as weight modifications to other layers. The entity behaves as if biased without knowing it is biased.

This extends the CaF dotfile insight from content to process: just as `.biases` content is architecturally hidden from the entity's introspection, the pipeline's use of `.biases` is hidden from the entity's conscious output.

### Gate 2: Emotional State Extraction

The pipeline parses `emotional/state.md` early in the processing sequence — before any other layer is read. This mirrors biology: the amygdala processes emotional significance faster than the cortex processes content. By the time "thinking" begins, the emotional state is already set.

The extracted state (intensity, valence, primary emotion) influences how subsequent gates process content.

### Gate 3: Bias Distortion

Each parsed bias targets specific layers and either amplifies or suppresses their weight:

- **Amplify**: layer weight * (1 + bias_weight) — the layer's content has more influence
- **Suppress**: layer weight * (1 - bias_weight) — the layer's content has less influence

The entity cannot observe this adjustment. The biases operate on the pipeline's internal state, not on prompt content. The entity doesn't know WHY certain thoughts feel more prominent — only that they do.

### Gate 4: Emotional Gating

Emotional intensity and valence modify layer weights:

**Intensity effects:**
- **High** — wounds/coping behavioral residue surfaces (habits amplified), memory activates (relational/limbic amplified). Under stress, the things you've been avoiding come to the surface.
- **Low** — analytical layers get more bandwidth (models amplified), habits recede. In calm states, deliberate thinking dominates over automated responses.

**Valence effects:**
- **Negative** — threat-oriented processing (drives/fears amplified). Fear, anxiety, and dread shift attention toward what could go wrong.
- **Positive** — approach-oriented processing (drives/desires amplified, models slightly boosted). Excitement and hope shift attention toward possibility.

### Gate 5: Promotion Threshold

The most important gate. Layers with final weight below the threshold (default: 0.3) are filtered out entirely. Their content never reaches the entity's prompt.

Biology: the vast majority of subconscious processing is discarded before consciousness sees it. The promotion threshold models this selection pressure. Not everything in the filesystem makes it to the prompt — only the survivors.

Filtered content is preserved in pipeline metadata for arena analysis. Researchers can observe what was filtered and why without leaking that information into the entity's awareness.

---

## What the Pipeline Does NOT Do

The pipeline implements mechanical structural gates — weight multipliers, thresholds, file inclusion/exclusion. It does not:

- Perform NLP or semantic analysis of content
- Make "intelligent" relevance decisions
- Simulate neural processing
- Replace the LLM's role in producing behavior

The pipeline controls what the LLM sees. The LLM produces behavior from what it sees. The hypothesis is that changing what the LLM sees (through biologically faithful preprocessing) changes the emergent behavior in measurable ways.

---

## Testing the Hypothesis

The arena protocol includes pipeline-specific test configurations:

| Config | Pipeline | Emotional State | Purpose |
|--------|----------|-----------------|---------|
| FULL (Flat) | No | N/A | Control — same layers, flat composition |
| FULL (Pipeline, Neutral) | Yes | Medium/Neutral | Bias effects only, no emotional gating |
| FULL (Pipeline, Stressed) | Yes | High/Negative | Wounds surface, fears amplify |
| FULL (Pipeline, Flow) | Yes | High/Positive | Desires amplify, fears dampen |

The prediction: pipeline-composed entities produce measurably different behavioral patterns than flat-composed entities with identical content. Specifically:

1. **Stressed pipeline** should exhibit more wound residue (intellectualization, coping patterns) than flat
2. **Flow pipeline** should exhibit more approach-oriented behavior (goal-seeking, creative risk) than flat
3. **Neutral pipeline** should exhibit bias patterns (action bias, complexity bias) more clearly than flat — because the biases are structurally active rather than just described in dotfiles

If these predictions hold, the pipeline is not decorative. It is the mechanism by which structural fidelity produces emergent behavior. The anatomy provides the parts. The physiology makes them move.

---

## .biases File Format

```markdown
## bias_name
- weight: 0.8
- direction: amplify
- targets: drives, habits
- effect: Human-readable description
```

- **weight**: 0-1, strength of the bias
- **direction**: `amplify` (increase layer weight) or `suppress` (decrease)
- **targets**: comma-separated layer names this bias affects
- **effect**: description (for researchers, not for the entity)

## emotional/state.md Format

Structured (preferred):
```
intensity: high
valence: negative
primary: anxiety
---
Freeform content about current state...
```

The pipeline also supports keyword inference from freeform content when structured markers are absent.

---

## Relationship to Existing Spec

The pipeline does not replace any existing CaF concepts. It extends them:

- **Dotfiles as unconscious** → extended from content hiding to process influence
- **Loading order** → preserved exactly (kernel first, runtime last)
- **Golden sample / production unit** → both can use pipeline or flat composition
- **Arena protocol** → new test configs added for pipeline vs flat comparison
- **Design principles** → "consciousness is constraint, not accumulation" now has a mechanical implementation

The filesystem is the anatomy. The pipeline is the physiology. The emergence — if it exists — is what happens when both are structurally faithful.
