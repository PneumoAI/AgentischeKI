import { useEffect, useMemo, useState } from 'react'
import { flexRender, getCoreRowModel, getFilteredRowModel, getSortedRowModel, useReactTable, type ColumnDef, type SortingState } from '@tanstack/react-table'
import { ChevronDown, ExternalLink, Maximize, Menu, Play, RotateCcw } from 'lucide-react'
import { navigation, type View } from './config/navigation'
import { scenarios, type CaseRow, type ScenarioId } from './data/scenarios'
import { runAgent } from './services/agentRunner'
import { useAppStore } from './store/useAppStore'

const isScenario = (view: View): view is ScenarioId => view !== 'presentation' && view !== 'settings'
const slideUrl = import.meta.env.DEV ? 'http://localhost:3030/' : `${import.meta.env.BASE_URL}slides/`
const slideRoute = import.meta.env.DEV ? '' : '#/'

function App() {
  const state = useAppStore()
  const [view, setView] = useState<View>('presentation')
  const [sidebar, setSidebar] = useState(true)
  const [theme, setTheme] = useState(() => localStorage.getItem('pneumoai-theme') || 'system')
  const [theater, setTheater] = useState(false)
  const [filter, setFilter] = useState('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [output, setOutput] = useState('')
  const [running, setRunning] = useState(false)
  const scenario = scenarios[state.scenario]
  const selected = scenario.rows.find((row) => row.id === state.selected)

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const update = () => document.documentElement.classList.toggle('dark', theme === 'dark' || (theme === 'system' && media.matches))
    update()
    media.addEventListener('change', update)
    localStorage.setItem('pneumoai-theme', theme)
    return () => media.removeEventListener('change', update)
  }, [theme])

  const columns = useMemo<ColumnDef<CaseRow>[]>(() => scenario.columns.map((column) => ({
    accessorKey: column.key,
    header: column.label,
  })), [scenario])
  const table = useReactTable({
    data: scenario.rows, columns, state: { sorting, globalFilter: filter }, onSortingChange: setSorting,
    onGlobalFilterChange: setFilter, getCoreRowModel: getCoreRowModel(), getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  function navigate(next: View) {
    if (running) return
    setView(next)
    setOutput('')
    setFilter('')
    setSorting([])
    if (isScenario(next)) state.set({ scenario: next, selected: scenarios[next].rows[0].id })
  }

  async function analyze() {
    if (!selected || running) return
    setRunning(true)
    setOutput('')
    try {
      await runAgent({
        scenario: state.scenario, row: selected, mode: state.mode, provider: state.provider,
        apiKey: state.provider === 'openai' ? state.openaiApiKey : state.anthropicApiKey,
        model: state.model, temperature: state.temperature, prompt: state.prompts[state.scenario], onUpdate: setOutput,
      })
    } catch (error) {
      setOutput(`Fehler bei der Ausführung: ${error instanceof Error ? error.message : 'Unbekannter Fehler'}`)
    } finally { setRunning(false) }
  }

  function navItem(item: Extract<(typeof navigation)[number], { type: 'item' }>) {
    const Icon = item.icon
    return <button key={item.view} className={`nav-item ${view === item.view ? 'active' : ''}`} onClick={() => navigate(item.view)}><Icon size={18} />{item.title}{item.badge && <small>{item.badge}</small>}</button>
  }

  return <div className={`shell ${theater ? 'theater' : ''}`}>
    {sidebar && <aside className="sidebar">
      {navigation.map((node, index) => {
        if (node.type === 'header') { const Icon = node.icon; return <div className="brand" key={index}><Icon /> <span>{node.title}<small>Agentische Pneumologie</small></span></div> }
        if (node.type === 'divider') return <hr key={index} />
        if (node.type === 'item') return navItem(node)
        return <section className="nav-group" key={node.title}><h2>{node.title}</h2>{node.children.map((child) => child.type === 'item' ? navItem(child) : <details key={child.title} open><summary><child.icon size={18} />{child.title}<ChevronDown size={16} /></summary><div className="subnav">{child.children.map(navItem)}</div></details>)}</section>
      })}
    </aside>}
    <div className="main">
      <header className="topbar"><button className="icon-button" aria-label="Seitenleiste ein- oder ausblenden" onClick={() => setSidebar(!sidebar)}><Menu size={20} /></button><strong>{isScenario(view) ? scenarios[view].title : view === 'presentation' ? 'Präsentation' : 'Einstellungen'}</strong><select aria-label="Farbschema" value={theme} onChange={(e) => setTheme(e.target.value)}><option value="system">Systemdesign</option><option value="light">Hell</option><option value="dark">Dunkel</option></select></header>
      <main>
        <div className="notice"><strong>Demonstration:</strong> Nur synthetische Daten. Keine medizinische Entscheidungsunterstützung; alle Ergebnisse müssen fachlich überprüft werden.</div>
        {view === 'presentation' ? <section>
          <div className="heading"><div><h1>Agentische KI in der Pneumologie</h1><p>Von der Notfall-Triage bis zum Tumorboard</p></div></div>
          <div className="toolbar"><button onClick={() => setTheater(!theater)}><Maximize size={16} /> {theater ? 'Theatermodus beenden' : 'Theatermodus'}</button><a href={`${slideUrl}${slideRoute}presenter`} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Präsentationsansicht</a><a href={`${slideUrl}${slideRoute}overview`} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Folienübersicht</a></div>
          <iframe title="Präsentation Agentische KI in der Pneumologie" src={slideUrl} allowFullScreen />
        </section> : view === 'settings' ? <section className="panel settings"><h1>Einstellungen</h1><p>Schlüssel werden unverschlüsselt im lokalen Browser gespeichert. Nicht auf gemeinsam genutzten Geräten verwenden und keine echten Patientendaten eingeben.</p>
          <label>OpenAI API-Schlüssel<input type="password" autoComplete="off" value={state.openaiApiKey} onChange={(e) => state.set({ openaiApiKey: e.target.value })} /></label>
          <label>Anthropic API-Schlüssel<input type="password" autoComplete="off" value={state.anthropicApiKey} onChange={(e) => state.set({ anthropicApiKey: e.target.value })} /></label>
          <button onClick={() => state.set({ openaiApiKey: '', anthropicApiKey: '' })}>Schlüssel löschen</button>
          <p>Cloud-Anfragen senden den ausgewählten Fall und System-Prompt direkt an den jeweiligen Anbieter. Die Verfügbarkeit hängt von dessen Browser- und CORS-Unterstützung ab.</p>
        </section> : <section>
          <div className="heading"><div><h1>{scenario.title}</h1><p>{scenario.description}</p></div><span className="badge">{state.mode === 'simulation' ? 'Simulation' : 'Cloud'}</span></div>
          <div className="panel"><div className="panel-heading"><div><h2>Fallübersicht</h2><p>Fiktive Daten · Zeile zur Analyse auswählen</p></div><input aria-label="Tabelle filtern" placeholder="Fälle filtern …" value={filter} onChange={(e) => setFilter(e.target.value)} /></div>
            <div className="table-wrap"><table><thead>{table.getHeaderGroups().map((group) => <tr key={group.id}><th><span className="sr-only">Auswahl</span></th>{group.headers.map((header) => <th key={header.id}><button onClick={header.column.getToggleSortingHandler()}>{flexRender(header.column.columnDef.header, header.getContext())} {header.column.getIsSorted() === 'asc' ? '↑' : header.column.getIsSorted() === 'desc' ? '↓' : '↕'}</button></th>)}</tr>)}</thead><tbody>{table.getRowModel().rows.map((row) => <tr key={row.id} className={state.selected === row.original.id ? 'selected' : ''} onClick={() => { if (!running) { state.set({ selected: row.original.id }); setOutput('') } }}><td className="select-cell"><input type="radio" name="patient" aria-label={`${row.original.id} auswählen`} disabled={running} checked={state.selected === row.original.id} onChange={() => { state.set({ selected: row.original.id }); setOutput('') }} /></td>{row.getVisibleCells().map((cell) => <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>)}</tr>)}</tbody></table>{table.getRowModel().rows.length === 0 && <p>Keine passenden Fälle gefunden.</p>}</div>
          </div>
          <div className="workspace"><div className="panel config"><h2>Agentenkonfiguration</h2><label>Ausführungsmodus<select value={state.mode} onChange={(e) => state.set({ mode: e.target.value as 'simulation' | 'cloud' })}><option value="simulation">Simulation (offline)</option><option value="cloud">Cloud-LLM</option></select></label>
            {state.mode === 'cloud' && <><label>Anbieter<select value={state.provider} onChange={(e) => { const provider = e.target.value as 'openai' | 'anthropic'; state.set({ provider, model: provider === 'openai' ? 'gpt-4o-mini' : 'claude-sonnet-4-5' }) }}><option value="openai">OpenAI</option><option value="anthropic">Anthropic</option></select></label><label>Modell<input value={state.model} onChange={(e) => state.set({ model: e.target.value })} /></label><p>API-Schlüssel unter Einstellungen hinterlegen. Nur synthetische Daten verwenden.</p></>}
            <label>Temperatur: {state.temperature.toFixed(1)}<input type="range" min="0" max="1" step="0.1" value={state.temperature} onChange={(e) => state.set({ temperature: Number(e.target.value) })} /></label>
            <label>System-Prompt<textarea rows={8} value={state.prompts[state.scenario]} onChange={(e) => state.set({ prompts: { ...state.prompts, [state.scenario]: e.target.value } })} /></label><button onClick={() => state.set({ prompts: { ...state.prompts, [state.scenario]: scenario.prompt } })}><RotateCcw size={15} /> Prompt zurücksetzen</button>
          </div><div className="panel trace"><div className="panel-heading"><div><h2>Agentenverlauf</h2><p>Ausgewählt: {selected?.id ?? 'Kein Fall'}</p></div><button className="primary" disabled={!selected || running} onClick={analyze}><Play size={16} /> {running ? 'Analyse läuft …' : 'Analyse starten'}</button></div><pre aria-live="polite">{output || 'Starten Sie eine Analyse, um den Ablauf anzuzeigen.'}</pre></div></div>
        </section>}
      </main>
    </div>
  </div>
}

export default App
