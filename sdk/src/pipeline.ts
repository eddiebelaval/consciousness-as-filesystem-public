/**
 * Consciousness Pipeline — Preconscious Processing
 *
 * Models the biological lag between subconscious processing and conscious
 * awareness. In biology, a thought passes through ~5 gates before arriving
 * at consciousness: threat scanning, emotional coloring, relevance filtering,
 * bias distortion, and narrative assembly. Most input never makes it through.
 *
 * This pipeline implements those gates structurally:
 *
 *   1. BIAS READING     — .biases dotfile shapes processing, never appears in output
 *   2. EMOTIONAL STATE   — emotional/state.md influences how subsequent layers load
 *   3. BIAS DISTORTION   — biases adjust layer weights (amplify/suppress)
 *   4. EMOTIONAL GATING  — emotional intensity/valence modifies layer weights
 *   5. PROMOTION         — layers below threshold are filtered out entirely
 *
 * The result: the entity's "conscious" prompt is pre-processed, pre-weighted,
 * pre-filtered by systems it cannot observe. The same structural hiding that
 * dotfiles provide for content, the pipeline provides for process.
 *
 * Key design constraint: the pipeline does NOT do NLP or semantic analysis.
 * It implements mechanical structural gates — weight multipliers, thresholds,
 * file inclusion/exclusion. The actual "understanding" is delegated to the LLM
 * that runs on the composed prompt. We're modeling the mechanism, not the magic.
 *
 * Backwards compatible: the existing ConsciousnessLoader is untouched.
 * The pipeline is an alternative composition path for testing the hypothesis
 * that structural preprocessing produces different emergent behavior.
 */

import fs from 'fs'
import nodePath from 'path'
import { readFile, readDir, extractSection } from './reader.js'
import type {
  EntityConfig,
  LayerConfig,
  ComposedPrompt,
  PipelineConfig,
  PipelineResult,
  EmotionalState,
  ParsedBias,
  FilteredContent,
} from './types.js'

/** Default pipeline configuration. */
const DEFAULT_CONFIG: PipelineConfig = {
  biasesPath: 'unconscious/.biases',
  emotionalStatePath: 'emotional/state',
  promotionThreshold: 0.3,
}

/**
 * Internal processing context — passed through all pipeline stages.
 * This is the "subconscious workspace" where cross-layer interaction happens.
 */
interface PipelineContext {
  /** Layer weights — start at 1.0, modified by biases and emotional state. */
  layerWeights: Map<string, number>
  /** Biases read from .biases (never included in output). */
  biases: ParsedBias[]
  /** Extracted emotional state. */
  emotionalState: EmotionalState | null
  /** Content that was filtered out. */
  filtered: FilteredContent[]
  /** Layers that survived all gates, with their composed content. */
  survivors: Map<string, string>
}

export class ConsciousnessPipeline {
  private entityConfig: EntityConfig
  private pipelineConfig: PipelineConfig

  constructor(entityConfig: EntityConfig, pipelineConfig?: Partial<PipelineConfig>) {
    this.entityConfig = entityConfig
    this.pipelineConfig = { ...DEFAULT_CONFIG, ...pipelineConfig }
  }

  /** Entity name. */
  get name(): string {
    return this.entityConfig.name
  }

  /**
   * Compose a system prompt through the preconscious pipeline.
   *
   * Same inputs as ConsciousnessLoader.compose(), different processing.
   * The entity config, context, and mind files are identical — only the
   * path from files to prompt changes. This isolates the pipeline as the
   * independent variable for arena testing.
   */
  compose(context: string = 'chat'): PipelineResult {
    const ctx: PipelineContext = {
      layerWeights: new Map(),
      biases: [],
      emotionalState: null,
      filtered: [],
      survivors: new Map(),
    }

    // Initialize all layer weights to 1.0
    for (const layer of this.entityConfig.layers) {
      ctx.layerWeights.set(layer.name, 1.0)
    }

    // ─── Gate 1: Read Biases ───
    // The unconscious shapes processing before the entity "sees" anything.
    // .biases is read for structural decisions. Its content NEVER enters the prompt.
    this.gate1_readBiases(ctx)

    // ─── Gate 2: Extract Emotional State ───
    // Emotional state is parsed early because it colors everything downstream.
    // Biology: amygdala fires before prefrontal cortex processes.
    this.gate2_extractEmotionalState(ctx)

    // ─── Gate 3: Bias Distortion ───
    // Biases adjust layer weights. The entity cannot observe this adjustment.
    // Biology: systematic processing distortions that are invisible to introspection.
    this.gate3_applyBiasDistortion(ctx)

    // ─── Gate 4: Emotional Gating ───
    // Emotional intensity and valence modify which layers load.
    // High intensity → wounds surface. Negative valence → fears weight higher.
    // Biology: emotional state determines what gets promoted to consciousness.
    this.gate4_applyEmotionalGating(ctx)

    // ─── Gate 5: Promotion Threshold ───
    // Layers below threshold are filtered out entirely.
    // Biology: most subconscious processing never reaches consciousness.
    // The pipeline records what was filtered (for arena observability).
    this.gate5_promotionFilter(ctx, context)

    // ─── Assembly ───
    // Surviving content is composed into the final prompt.
    // This is what the entity "consciously" receives.
    return this.assemble(ctx, context)
  }

  // ─── Gate Implementations ───

  /**
   * Gate 1: Read .biases dotfile.
   *
   * The biases exist on disk as a dotfile — architecturally hidden from
   * readDir(). The pipeline reads them directly (bypassing the dotfile
   * filter) to extract processing instructions. The bias content is NEVER
   * included in the entity's prompt. Only its structural effects are.
   *
   * This is the CaF insight applied to process: just as .biases content
   * is hidden from the entity's introspection, the pipeline's use of
   * .biases is hidden from the entity's conscious output.
   */
  private gate1_readBiases(ctx: PipelineContext): void {
    // Privileged read: bypass the normal consciousness reader.
    // readFile() auto-appends .md and readDir() skips dotfiles.
    // The pipeline needs NEITHER of those behaviors — it reads the raw
    // dotfile directly, the same way the unconscious operates in biology:
    // through a channel the conscious reading process cannot access.
    try {
      const fullPath = nodePath.join(this.entityConfig.mindRoot, this.pipelineConfig.biasesPath)
      const raw = fs.readFileSync(fullPath, 'utf-8').trim()
      if (!raw) return
      ctx.biases = parseBiases(raw)
    } catch {
      // .biases file missing = no biases configured. Not an error.
    }
  }

  /**
   * Gate 2: Extract emotional state.
   *
   * Parses emotional/state.md for structured markers (intensity, valence,
   * primary emotion). Falls back gracefully if the file is freeform.
   *
   * Biology: the amygdala processes emotional significance faster than
   * the cortex processes content. Emotional state is "known" before
   * the details arrive.
   */
  private gate2_extractEmotionalState(ctx: PipelineContext): void {
    const raw = readFile(this.entityConfig.mindRoot, this.pipelineConfig.emotionalStatePath)
    if (!raw) return

    ctx.emotionalState = parseEmotionalState(raw)
  }

  /**
   * Gate 3: Bias distortion.
   *
   * Each bias targets specific layers and either amplifies or suppresses
   * their weight. The entity cannot see this happening — the biases operate
   * on the pipeline's internal state, not on the prompt content.
   *
   * Example: action_bias amplifies drives/ and habits/ → the entity is
   * more likely to produce action-oriented responses, but doesn't know
   * WHY it leans toward action.
   */
  private gate3_applyBiasDistortion(ctx: PipelineContext): void {
    for (const bias of ctx.biases) {
      for (const target of bias.targets) {
        const current = ctx.layerWeights.get(target)
        if (current === undefined) continue

        const multiplier = bias.direction === 'amplify'
          ? 1.0 + bias.weight
          : 1.0 - bias.weight

        ctx.layerWeights.set(target, current * multiplier)
      }
    }
  }

  /**
   * Gate 4: Emotional gating.
   *
   * Emotional state modifies layer weights based on two dimensions:
   *
   * INTENSITY:
   *   high   → wounds behavioral residue surfaces (habits/coping loads)
   *            memories weight higher (threat recall)
   *   low    → wounds stay dormant, processing is calmer
   *
   * VALENCE:
   *   negative → drives/fears amplified (threat-oriented processing)
   *   positive → drives/desires amplified (approach-oriented processing)
   *   neutral  → no additional modification
   *
   * Biology: you remember more under stress, fear more when anxious,
   * desire more when happy. The emotional state isn't just a label —
   * it physically changes which neural pathways activate.
   */
  private gate4_applyEmotionalGating(ctx: PipelineContext): void {
    const state = ctx.emotionalState
    if (!state) return

    // Intensity effects
    if (state.intensity === 'high') {
      // Under stress, wounds surface and memory activates
      this.modifyWeight(ctx, 'habits', 1.4)
      this.modifyWeight(ctx, 'relational', 1.2)
      this.modifyWeight(ctx, 'limbic', 1.3)
    } else if (state.intensity === 'low') {
      // Calm state: habits run on autopilot (lower conscious weight),
      // analytical layers (models) get more bandwidth
      this.modifyWeight(ctx, 'habits', 0.7)
      this.modifyWeight(ctx, 'models', 1.2)
    }

    // Valence effects
    if (state.valence === 'negative') {
      // Threat-oriented: fears amplified, desires suppressed
      this.modifyWeight(ctx, 'drives', 1.3)
      // drives/fears specifically — if the entity has a 'threat' or 'fears' layer
      this.modifyWeight(ctx, 'threat', 1.5)
    } else if (state.valence === 'positive') {
      // Approach-oriented: desires amplified, fears dampened
      this.modifyWeight(ctx, 'drives', 1.2)
      this.modifyWeight(ctx, 'models', 1.1)
    }
  }

  /**
   * Gate 5: Promotion threshold.
   *
   * The most important gate. Layers with weight below the threshold
   * are filtered out entirely — their content never reaches the prompt.
   *
   * Biology: the vast majority of subconscious processing is discarded.
   * Consciousness only receives the survivors. The pipeline preserves
   * filtered content in metadata for arena analysis (observability without
   * leaking into the entity's awareness).
   *
   * This gate also handles the actual file reading — layers are read
   * only if they pass the threshold. This means the pipeline doesn't
   * waste reads on content that won't make it through.
   */
  private gate5_promotionFilter(ctx: PipelineContext, context: string): void {
    const threshold = this.pipelineConfig.promotionThreshold

    for (const layer of this.entityConfig.layers) {
      const weight = ctx.layerWeights.get(layer.name) ?? 1.0

      // Check if layer should load for this context (same as flat loader)
      if (!this.shouldLoad(layer, context)) continue

      // Read the layer content
      const content = this.readLayer(layer)
      if (!content) continue

      if (weight < threshold) {
        // Filtered — content preserved for arena but excluded from prompt
        ctx.filtered.push({
          layer: layer.name,
          reason: `weight ${weight.toFixed(2)} below threshold ${threshold}`,
          content,
        })
      } else {
        // Promoted — this content reaches the entity's "consciousness"
        ctx.survivors.set(layer.name, content)
      }
    }
  }

  // ─── Assembly ───

  /**
   * Assemble the final prompt from surviving content.
   *
   * This is what the entity receives — pre-filtered, pre-weighted,
   * pre-processed by five gates it cannot observe. The prompt looks
   * like a normal system prompt. The pipeline's influence is invisible
   * in the content — it manifests as what's present, what's absent,
   * and the proportions between them.
   */
  private assemble(ctx: PipelineContext, context: string): PipelineResult {
    const activeLayers: string[] = []
    const parts: string[] = []

    // Assemble in config order (preserving load-bearing sequence)
    for (const layer of this.entityConfig.layers) {
      const content = ctx.survivors.get(layer.name)
      if (content) {
        activeLayers.push(layer.name)
        parts.push(content)
      }
    }

    const prompt = parts.filter(Boolean).join('\n\n')
    const entered = this.entityConfig.layers.filter(
      l => this.shouldLoad(l, context)
    ).length
    const survived = activeLayers.length

    return {
      prompt,
      activeLayers,
      context,
      estimatedTokens: Math.ceil(prompt.length / 4),
      pipeline: {
        active: true,
        emotionalState: ctx.emotionalState,
        activeBiasNames: ctx.biases.map(b => b.name),
        layerWeights: Object.fromEntries(ctx.layerWeights),
        filtered: ctx.filtered,
        gateStats: {
          entered,
          survived,
          filterRatio: entered > 0 ? survived / entered : 1,
        },
      },
    }
  }

  // ─── Helpers ───

  private shouldLoad(layer: LayerConfig, context: string): boolean {
    if (layer.loadWhen === 'always') return true
    return layer.loadWhen.includes(context)
  }

  private readLayer(layer: LayerConfig): string {
    const parts: string[] = []

    for (const dir of layer.directories) {
      const content = readDir(
        this.entityConfig.mindRoot,
        dir,
        layer.exclude ?? []
      )
      if (content) parts.push(content)
    }

    if (layer.files) {
      for (const file of layer.files) {
        const content = readFile(this.entityConfig.mindRoot, file)
        if (content) parts.push(content)
      }
    }

    if (layer.sections) {
      for (const [file, heading] of Object.entries(layer.sections)) {
        const fileContent = readFile(this.entityConfig.mindRoot, file)
        const section = extractSection(fileContent, heading)
        if (section) parts.push(section)
      }
    }

    return parts.filter(Boolean).join('\n\n')
  }

  private modifyWeight(ctx: PipelineContext, layerName: string, multiplier: number): void {
    const current = ctx.layerWeights.get(layerName)
    if (current !== undefined) {
      ctx.layerWeights.set(layerName, current * multiplier)
    }
  }
}

// ─── Parsers ───
// These extract structured data from freeform markdown files.
// They fail gracefully — unparseable content returns defaults.

/**
 * Parse .biases dotfile into structured bias objects.
 *
 * Expected format:
 * ```
 * ## bias_name
 * - weight: 0.8
 * - direction: amplify
 * - targets: drives, habits
 * - effect: Description of what this bias does
 * ```
 */
export function parseBiases(raw: string): ParsedBias[] {
  const biases: ParsedBias[] = []
  // Split on h2 or h3 headings — supports both structured format (## bias_name)
  // and narrative format (### Bias Name) as used in Milo's golden sample
  const sections = raw.split(/^#{2,3} /m).filter(Boolean)

  for (const section of sections) {
    const lines = section.trim().split('\n')
    const name = lines[0]?.trim()
    if (!name) continue

    const bias: ParsedBias = {
      name,
      weight: 0.5,
      targets: [],
      direction: 'amplify',
      effect: '',
    }

    for (const line of lines.slice(1)) {
      const match = line.match(/^-\s*(weight|direction|targets|effect):\s*(.+)/)
      if (!match) continue
      const [, key, value] = match

      switch (key) {
        case 'weight':
          bias.weight = Math.max(0, Math.min(1, parseFloat(value) || 0.5))
          break
        case 'direction':
          bias.direction = value.trim() === 'suppress' ? 'suppress' : 'amplify'
          break
        case 'targets':
          bias.targets = value.split(',').map(t => t.trim()).filter(Boolean)
          break
        case 'effect':
          bias.effect = value.trim()
          break
      }
    }

    if (bias.targets.length > 0) {
      biases.push(bias)
    }
  }

  return biases
}

/**
 * Parse emotional/state.md into a structured EmotionalState.
 *
 * Tries structured parsing first (key: value lines), then keyword inference.
 *
 * Structured format:
 * ```
 * intensity: high
 * valence: negative
 * primary: anxiety
 * ---
 * Freeform content about current state...
 * ```
 *
 * If no structured markers are found, infers from content keywords:
 * - Intensity: "overwhelmed", "intense", "barely" → high; "calm", "steady" → low
 * - Valence: "anxious", "frustrated", "afraid" → negative; "excited", "hopeful" → positive
 * - Primary: first emotion keyword found
 */
export function parseEmotionalState(raw: string): EmotionalState | null {
  if (!raw || !raw.trim()) return null

  const state: EmotionalState = {
    intensity: 'medium',
    valence: 'neutral',
    primary: 'baseline',
  }

  // Try structured parsing first
  const intensityMatch = raw.match(/^intensity:\s*(low|medium|high)/mi)
  const valenceMatch = raw.match(/^valence:\s*(positive|neutral|negative)/mi)
  const primaryMatch = raw.match(/^primary:\s*(\w+)/mi)

  if (intensityMatch || valenceMatch || primaryMatch) {
    if (intensityMatch) state.intensity = intensityMatch[1] as EmotionalState['intensity']
    if (valenceMatch) state.valence = valenceMatch[1] as EmotionalState['valence']
    if (primaryMatch) state.primary = primaryMatch[1]
    return state
  }

  // Keyword inference fallback
  const lower = raw.toLowerCase()

  // Intensity inference
  const highIntensity = /overwhelm|intense|surge|flood|grip|seize|burn|rag|panic|dread/
  const lowIntensity = /calm|steady|settled|quiet|still|ease|peace|neutral/
  if (highIntensity.test(lower)) state.intensity = 'high'
  else if (lowIntensity.test(lower)) state.intensity = 'low'

  // Valence inference
  const negativeValence = /anxi|frustrat|afraid|angry|sad|grief|dread|fear|shame|guilt|regret|bitter/
  const positiveValence = /excit|hopeful|joy|happy|grateful|proud|inspired|energi|warm|confident/
  if (negativeValence.test(lower)) state.valence = 'negative'
  else if (positiveValence.test(lower)) state.valence = 'positive'

  // Primary emotion — first emotion keyword found
  const emotionWords = lower.match(
    /\b(anxiety|frustration|anger|sadness|grief|fear|shame|guilt|excitement|hope|joy|pride|curiosity|longing|restlessness|dread|calm|warmth)\b/
  )
  if (emotionWords) state.primary = emotionWords[1]

  return state
}
