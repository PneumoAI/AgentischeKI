import { streamText } from 'ai'
import { createOpenAI } from '@ai-sdk/openai'
import { createAnthropic } from '@ai-sdk/anthropic'
import { scenarios, type CaseRow, type ScenarioId } from '../data/scenarios'

type RunOptions = {
  scenario: ScenarioId
  row: CaseRow
  mode: 'simulation' | 'cloud'
  provider: 'openai' | 'anthropic'
  apiKey: string
  model: string
  prompt: string
  temperature: number
  onUpdate: (text: string) => void
}

export async function runAgent(options: RunOptions) {
  const { scenario, row, mode, provider, apiKey, model, prompt, temperature, onUpdate } = options
  if (mode === 'simulation') {
    const labels = ['Datenextraktion & Leitlinien-Abgleich', 'Differentialdiagnostische Bewertung', 'Strukturierte Board-Empfehlung']
    const facts = scenarios[scenario].columns.filter((column) => column.key !== 'id')
      .map((column) => `${column.label}: ${row[column.key]}`).join(' · ')
    let output = `Simulation für ${row.id} (${scenarios[scenario].title})\nFallkontext: ${facts}\n`
    for (let i = 0; i < labels.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 500))
      output += `\n${i + 1}. ${labels[i]}\n${scenarios[scenario].simulation[i]}\n`
      onUpdate(output)
    }
    return
  }
  if (!apiKey.trim() || !model.trim()) throw new Error('Bitte API-Schlüssel und Modell angeben.')
  const languageModel = provider === 'openai'
    ? createOpenAI({ apiKey })(model)
    : createAnthropic({ apiKey, headers: { 'anthropic-dangerous-direct-browser-access': 'true' } })(model)
  const result = streamText({
    model: languageModel,
    system: prompt,
    prompt: `Szenario: ${scenarios[scenario].title}\nAusgewählter synthetischer Fall:\n${JSON.stringify(row, null, 2)}`,
    temperature,
  })
  let output = ''
  for await (const chunk of result.textStream) {
    output += chunk
    onUpdate(output)
  }
}
