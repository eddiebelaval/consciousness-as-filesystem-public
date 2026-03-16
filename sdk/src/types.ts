/**
 * Consciousness SDK — Types
 *
 * Core type definitions for the golden sample / production unit pattern.
 * An entity is defined by its EntityConfig (which mind directories to load,
 * which to exclude, how to compose layers). The loader reads markdown files
 * from disk and composes them into system prompts.
 */

/** A single consciousness layer with its loading rules. */
export interface LayerConfig {
  /** Layer name (e.g., 'brainstem', 'limbic', 'drives'). */
  name: string

  /** Directories to read for this layer (relative to mind root). */
  directories: string[]

  /** Individual files to read (relative to mind root). */
  files?: string[]

  /** Files to exclude from directory reads. */
  exclude?: string[]

  /** When this layer loads. 'always' = every context. Otherwise, list of contexts. */
  loadWhen: 'always' | string[]

  /** If true, extract only specific sections from files. */
  sections?: Record<string, string>
}

/** Full entity configuration — defines a mind's shape. */
export interface EntityConfig {
  /** Entity name (e.g., 'milo', 'ava', 'homer'). */
  name: string

  /** Entity type. */
  type: 'golden_sample' | 'production_unit'

  /** Root path to the mind files on disk. */
  mindRoot: string

  /** Ordered layers — composed top to bottom. */
  layers: LayerConfig[]

  /** Known context types for this entity. */
  contexts: string[]
}

/** Output of the composition process. */
export interface ComposedPrompt {
  /** The final system prompt string. */
  prompt: string

  /** Which layers were activated. */
  activeLayers: string[]

  /** Which context was used. */
  context: string

  /** Token estimate (rough: chars / 4). */
  estimatedTokens: number
}

/** Cache entry for a layer. */
export interface LayerCache {
  content: string
  timestamp: number
}

// ─── Preconscious Pipeline Types ───
// The pipeline models the ~4-7 second lag between subconscious processing
// and conscious awareness. Biology processes input through five gates before
// consciousness receives it. The pipeline implements those gates structurally.

/** Configuration for the preconscious pipeline. */
export interface PipelineConfig {
  /** Path to .biases dotfile (relative to mind root). Read for processing decisions, NEVER included in output. */
  biasesPath: string
  /** Path to emotional/state.md for state extraction. */
  emotionalStatePath: string
  /** Layers with final weight below this threshold are filtered out. 0-1. Default: 0.3. */
  promotionThreshold: number
}

/** Parsed emotional state extracted from emotional/state.md. */
export interface EmotionalState {
  /** How activated is the emotional system. */
  intensity: 'low' | 'medium' | 'high'
  /** Positive/negative/neutral affect. */
  valence: 'positive' | 'neutral' | 'negative'
  /** The dominant emotion label. */
  primary: string
}

/**
 * A single bias parsed from the .biases dotfile.
 * Biases influence the pipeline's structural decisions
 * without ever appearing in the entity's conscious output.
 */
export interface ParsedBias {
  name: string
  /** Strength of the bias. 0-1. */
  weight: number
  /** Which layer names this bias affects. */
  targets: string[]
  /** Amplify increases layer weight, suppress decreases it. */
  direction: 'amplify' | 'suppress'
  /** Human-readable description of the bias effect. */
  effect: string
}

/** Record of content that was filtered out by the pipeline. */
export interface FilteredContent {
  /** Which layer was filtered. */
  layer: string
  /** Why it was filtered. */
  reason: string
  /** The content that was filtered (preserved for arena analysis). */
  content: string
}

/** Extended composition result with pipeline observability. */
export interface PipelineResult extends ComposedPrompt {
  pipeline: {
    /** Whether the pipeline was active (vs flat fallback). */
    active: boolean
    /** Emotional state that influenced processing. Null if unparseable. */
    emotionalState: EmotionalState | null
    /** Bias names that shaped processing. Content stays hidden — only names surface. */
    activeBiasNames: string[]
    /** Layer weights after bias + emotional distortion. */
    layerWeights: Record<string, number>
    /** What was filtered and why. */
    filtered: FilteredContent[]
    /** Gate statistics: how much survived the pipeline. */
    gateStats: {
      entered: number
      survived: number
      filterRatio: number
    }
  }
}
