import { Activity, BookOpen, FlaskConical, HeartPulse, Presentation, Settings, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ScenarioId } from '../data/scenarios'

export type View = 'presentation' | 'settings' | ScenarioId
type Item = { type: 'item'; title: string; icon: LucideIcon; view: View; badge?: string }
export type NavigationNode =
  | { type: 'header'; title: string; icon: LucideIcon }
  | { type: 'group'; title: string; children: (Item | { type: 'collapsible'; title: string; icon: LucideIcon; children: Item[] })[] }
  | { type: 'divider' }
  | Item

export const navigation: NavigationNode[] = [
  { type: 'header', title: 'PneumoAI Studio', icon: Activity },
  { type: 'group', title: 'Präsentation', children: [{ type: 'item', title: 'Folien', icon: Presentation, view: 'presentation' }] },
  { type: 'divider' },
  { type: 'group', title: 'Klinische Agenten-Szenarien', children: [
    { type: 'item', title: 'Notfall-Triage', icon: HeartPulse, view: 'triage' },
    { type: 'collapsible', title: 'MDT Boards', icon: Users, children: [
      { type: 'item', title: 'Emphysemboard', icon: Activity, view: 'emphysem' },
      { type: 'item', title: 'Tumorboard', icon: BookOpen, view: 'tumor' },
    ] },
    { type: 'item', title: 'Research', icon: FlaskConical, view: 'research' },
  ] },
  { type: 'divider' },
  { type: 'group', title: 'System', children: [{ type: 'item', title: 'Einstellungen', icon: Settings, view: 'settings' }] },
]
