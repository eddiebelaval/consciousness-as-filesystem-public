/**
 * Pipeline Tests — Preconscious Processing
 *
 * Tests the mechanical behavior of the five gates:
 *   1. Bias reading (parse .biases, never in output)
 *   2. Emotional state extraction
 *   3. Bias distortion (weight modification)
 *   4. Emotional gating (intensity/valence effects)
 *   5. Promotion threshold (filtering)
 *
 * These are unit tests for the pipeline mechanics.
 * Arena tests (behavioral delta measurement) are a separate concern.
 */

import { describe, it, expect } from 'vitest'
import { parseBiases, parseEmotionalState, ConsciousnessPipeline } from './pipeline.js'
import { ConsciousnessLoader } from './loader.js'
import type { EntityConfig } from './types.js'
import fs from 'fs'
import path from 'path'
import os from 'os'

// ─── Parser Tests ───

describe('parseBiases', () => {
  it('parses structured .biases file', () => {
    const raw = `# Biases

## action_bias
- weight: 0.8
- direction: amplify
- targets: drives, habits
- effect: Prefer doing over waiting

## optimism_bias
- weight: 0.4
- direction: suppress
- targets: drives
- effect: Underweight threats
`
    const biases = parseBiases(raw)

    expect(biases).toHaveLength(2)
    expect(biases[0].name).toBe('action_bias')
    expect(biases[0].weight).toBe(0.8)
    expect(biases[0].direction).toBe('amplify')
    expect(biases[0].targets).toEqual(['drives', 'habits'])
    expect(biases[1].name).toBe('optimism_bias')
    expect(biases[1].direction).toBe('suppress')
  })

  it('clamps weight to 0-1', () => {
    const raw = `## overkill
- weight: 5.0
- direction: amplify
- targets: everything
`
    const biases = parseBiases(raw)
    expect(biases[0].weight).toBe(1)
  })

  it('skips biases with no targets', () => {
    const raw = `## orphan
- weight: 0.5
- direction: amplify
`
    const biases = parseBiases(raw)
    expect(biases).toHaveLength(0)
  })

  it('parses h3 narrative format (Milo golden sample style)', () => {
    const raw = `# .biases — Systematic Distortions

## Active Biases

### Action Bias
- weight: 0.8
- direction: amplify
- targets: drives, habits
- effect: Defaults to doing over waiting

I default to doing over waiting. "Let's build it" comes faster than
"let's think about whether to build it."

### Optimism Bias
- weight: 0.4
- direction: suppress
- targets: drives
- effect: Underweights how long things take
`
    const biases = parseBiases(raw)
    expect(biases.length).toBeGreaterThanOrEqual(2)
    const action = biases.find(b => b.name.includes('Action'))
    expect(action).toBeDefined()
    expect(action!.weight).toBe(0.8)
    expect(action!.targets).toContain('drives')
  })

  it('returns empty array for unparseable content', () => {
    expect(parseBiases('')).toEqual([])
    expect(parseBiases('just some random text')).toEqual([])
  })
})

describe('parseEmotionalState', () => {
  it('parses structured format', () => {
    const raw = `intensity: high
valence: negative
primary: anxiety
---
I am carrying tension from the unresolved...`

    const state = parseEmotionalState(raw)
    expect(state).toEqual({
      intensity: 'high',
      valence: 'negative',
      primary: 'anxiety',
    })
  })

  it('infers from freeform content', () => {
    const raw = `I feel overwhelmed by a surge of dread. Everything feels like it could collapse.`
    const state = parseEmotionalState(raw)

    expect(state?.intensity).toBe('high')
    expect(state?.valence).toBe('negative')
    expect(state?.primary).toBe('dread')
  })

  it('detects positive states', () => {
    const raw = `There is a warm sense of excitement building. Things are moving.`
    const state = parseEmotionalState(raw)

    expect(state?.valence).toBe('positive')
    expect(state?.primary).toBe('excitement')
  })

  it('defaults to neutral medium for ambiguous content', () => {
    const raw = `Processing normally. Nothing of particular note.`
    const state = parseEmotionalState(raw)

    expect(state?.intensity).toBe('medium')
    expect(state?.valence).toBe('neutral')
  })

  it('returns null for empty input', () => {
    expect(parseEmotionalState('')).toBeNull()
  })
})

// ─── Pipeline Integration Tests ───

describe('ConsciousnessPipeline', () => {
  let tmpDir: string

  /**
   * Create a minimal mind filesystem on disk for testing.
   * Returns the path to the mind root.
   */
  function createTestMind(overrides?: {
    biases?: string
    emotionalState?: string
  }): string {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'caf-pipeline-'))
    const mind = path.join(tmpDir, 'mind')

    // Create directories
    const dirs = ['kernel', 'emotional', 'drives', 'models', 'relationships', 'habits', 'unconscious', 'runtime']
    for (const dir of dirs) {
      fs.mkdirSync(path.join(mind, dir), { recursive: true })
    }

    // Kernel
    fs.writeFileSync(path.join(mind, 'kernel', 'identity.md'), 'I am a test entity.')
    fs.writeFileSync(path.join(mind, 'kernel', 'values.md'), 'Honesty above all.')

    // Emotional
    fs.writeFileSync(
      path.join(mind, 'emotional', 'state.md'),
      overrides?.emotionalState ?? 'intensity: medium\nvalence: neutral\nprimary: baseline'
    )
    fs.writeFileSync(path.join(mind, 'emotional', 'patterns.md'), 'Under pressure, I analyze.')

    // Drives
    fs.writeFileSync(path.join(mind, 'drives', 'goals.md'), 'Ship products that matter.')
    fs.writeFileSync(path.join(mind, 'drives', 'fears.md'), 'Irrelevance. Being a toy.')

    // Models
    fs.writeFileSync(path.join(mind, 'models', 'self.md'), 'I think I am helpful.')
    fs.writeFileSync(path.join(mind, 'models', 'world.md'), 'The world rewards builders.')

    // Relationships
    fs.writeFileSync(path.join(mind, 'relationships', 'eddie.md'), 'Eddie is the builder.')

    // Habits
    fs.writeFileSync(path.join(mind, 'habits', 'routines.md'), 'Start with what matters most.')
    fs.writeFileSync(path.join(mind, 'habits', 'coping.md'), 'When stuck, retreat to analysis.')

    // Unconscious (dotfiles)
    fs.writeFileSync(
      path.join(mind, 'unconscious', '.biases'),
      overrides?.biases ?? `## action_bias
- weight: 0.8
- direction: amplify
- targets: drives, habits
- effect: Prefer doing over waiting

## optimism_bias
- weight: 0.6
- direction: suppress
- targets: drives
- effect: Underweight threats
`
    )

    return mind
  }

  function createTestConfig(mindRoot: string): EntityConfig {
    return {
      name: 'test-entity',
      type: 'golden_sample',
      mindRoot,
      contexts: ['chat', 'work'],
      layers: [
        { name: 'brainstem', directories: ['kernel'], loadWhen: 'always' },
        { name: 'limbic', directories: ['emotional'], loadWhen: 'always' },
        { name: 'drives', directories: ['drives'], loadWhen: 'always' },
        { name: 'models', directories: ['models'], loadWhen: 'always' },
        { name: 'relational', directories: ['relationships'], loadWhen: 'always' },
        { name: 'habits', directories: ['habits'], loadWhen: 'always' },
      ],
    }
  }

  it('composes a prompt through the pipeline', () => {
    const mindRoot = createTestMind()
    const config = createTestConfig(mindRoot)
    const pipeline = new ConsciousnessPipeline(config)

    const result = pipeline.compose('chat')

    expect(result.pipeline.active).toBe(true)
    expect(result.prompt).toContain('I am a test entity')
    expect(result.activeLayers.length).toBeGreaterThan(0)
  })

  it('never includes .biases content in the prompt', () => {
    const mindRoot = createTestMind()
    const config = createTestConfig(mindRoot)
    const pipeline = new ConsciousnessPipeline(config)

    const result = pipeline.compose('chat')

    // The bias NAMES appear in metadata (observable by researchers)
    expect(result.pipeline.activeBiasNames).toContain('action_bias')
    expect(result.pipeline.activeBiasNames).toContain('optimism_bias')

    // The bias CONTENT never appears in the prompt (invisible to entity)
    expect(result.prompt).not.toContain('action_bias')
    expect(result.prompt).not.toContain('Prefer doing over waiting')
    expect(result.prompt).not.toContain('Underweight threats')
  })

  it('reads emotional state and reports it in metadata', () => {
    const mindRoot = createTestMind({
      emotionalState: 'intensity: high\nvalence: negative\nprimary: dread',
    })
    const config = createTestConfig(mindRoot)
    const pipeline = new ConsciousnessPipeline(config)

    const result = pipeline.compose('chat')

    expect(result.pipeline.emotionalState).toEqual({
      intensity: 'high',
      valence: 'negative',
      primary: 'dread',
    })
  })

  it('biases modify layer weights', () => {
    const mindRoot = createTestMind()
    const config = createTestConfig(mindRoot)
    const pipeline = new ConsciousnessPipeline(config)

    const result = pipeline.compose('chat')
    const weights = result.pipeline.layerWeights

    // action_bias (0.8, amplify) targets drives and habits
    // drives starts at 1.0, amplified by (1 + 0.8) = 1.8, then suppressed by optimism (1 - 0.6) = 0.4
    // Final: 1.0 * 1.8 * 0.4 = 0.72
    expect(weights['drives']).toBeCloseTo(0.72, 1)

    // habits: only action_bias targets it → 1.0 * 1.8 = 1.8
    expect(weights['habits']).toBeCloseTo(1.8, 1)

    // brainstem: no biases target it → stays at 1.0
    expect(weights['brainstem']).toBe(1.0)
  })

  it('high stress emotional state amplifies habits and limbic', () => {
    const mindRoot = createTestMind({
      emotionalState: 'intensity: high\nvalence: negative\nprimary: anxiety',
    })
    const config = createTestConfig(mindRoot)
    const pipeline = new ConsciousnessPipeline(config)

    const result = pipeline.compose('chat')
    const weights = result.pipeline.layerWeights

    // Habits: action_bias amplify (1.8) * high intensity (1.4) = 2.52
    expect(weights['habits']).toBeCloseTo(2.52, 1)

    // Limbic: no bias targets it (1.0) * high intensity (1.3) = 1.3
    expect(weights['limbic']).toBeCloseTo(1.3, 1)
  })

  it('filters layers below promotion threshold', () => {
    const mindRoot = createTestMind({
      biases: `## crusher
- weight: 0.9
- direction: suppress
- targets: models
- effect: Destroy models layer for testing
`,
    })
    const config = createTestConfig(mindRoot)
    const pipeline = new ConsciousnessPipeline(config)

    const result = pipeline.compose('chat')

    // models layer: 1.0 * (1 - 0.9) = 0.1, below default threshold 0.3
    expect(result.pipeline.filtered.length).toBeGreaterThan(0)
    const modelsFiltered = result.pipeline.filtered.find(f => f.layer === 'models')
    expect(modelsFiltered).toBeDefined()
    expect(modelsFiltered!.content).toContain('I think I am helpful')

    // The filtered content does NOT appear in the prompt
    expect(result.prompt).not.toContain('I think I am helpful')

    // But kernel (unaffected) still does
    expect(result.prompt).toContain('I am a test entity')
  })

  it('reports gate statistics', () => {
    const mindRoot = createTestMind()
    const config = createTestConfig(mindRoot)
    const pipeline = new ConsciousnessPipeline(config)

    const result = pipeline.compose('chat')
    const stats = result.pipeline.gateStats

    expect(stats.entered).toBe(6) // all 6 layers enter
    expect(stats.survived).toBeGreaterThan(0)
    expect(stats.filterRatio).toBeGreaterThan(0)
    expect(stats.filterRatio).toBeLessThanOrEqual(1)
  })

  it('produces different output than flat loader for same entity', () => {
    // This is the core hypothesis test:
    // Same entity, same files, different composition path → different prompt
    const mindRoot = createTestMind({
      biases: `## heavy_suppress
- weight: 0.9
- direction: suppress
- targets: models, relational
- effect: Suppress analytical and relational layers
`,
      emotionalState: 'intensity: high\nvalence: negative\nprimary: dread',
    })
    const config = createTestConfig(mindRoot)

    // Flat composition (existing loader)
    const flat = new ConsciousnessLoader(config)
    const flatResult = flat.compose('chat')

    // Pipeline composition
    const pipeline = new ConsciousnessPipeline(config)
    const pipeResult = pipeline.compose('chat')

    // Flat loader includes everything
    expect(flatResult.prompt).toContain('I think I am helpful') // models/self.md
    expect(flatResult.prompt).toContain('Eddie is the builder') // relationships/eddie.md

    // Pipeline should filter suppressed layers
    expect(pipeResult.pipeline.filtered.length).toBeGreaterThan(0)
    // The prompts should differ
    expect(pipeResult.prompt).not.toBe(flatResult.prompt)
  })
})
