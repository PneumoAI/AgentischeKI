import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { scenarios, type ScenarioId } from '../data/scenarios'

type Settings = {
  scenario: ScenarioId
  selected: string
  mode: 'simulation' | 'cloud'
  provider: 'openai' | 'anthropic'
  openaiApiKey: string
  anthropicApiKey: string
  model: string
  temperature: number
  prompts: Record<ScenarioId, string>
  set: (settings: Partial<Omit<Settings, 'set'>>) => void
}

export const useAppStore = create<Settings>()(persist((set) => ({
  scenario: 'triage',
  selected: scenarios.triage.rows[0].id,
  mode: 'simulation',
  provider: 'openai',
  openaiApiKey: '',
  anthropicApiKey: '',
  model: 'gpt-4o-mini',
  temperature: 0.3,
  prompts: {
    triage: scenarios.triage.prompt,
    emphysem: scenarios.emphysem.prompt,
    tumor: scenarios.tumor.prompt,
    research: scenarios.research.prompt,
  },
  set: (settings) => set(settings),
}), { name: 'pneumoai-settings' }))
