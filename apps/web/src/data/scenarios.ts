export type ScenarioId = 'triage' | 'emphysem' | 'tumor' | 'research'
export type CaseRow = { id: string; [key: string]: string }
export type Scenario = {
  title: string
  description: string
  columns: { key: string; label: string }[]
  rows: CaseRow[]
  prompt: string
  simulation: [string, string, string]
}

export const scenarios: Record<ScenarioId, Scenario> = {
  triage: {
    title: 'Notfall-Triage',
    description: 'Akute Dyspnoe und respiratorische Insuffizienz',
    columns: [
      { key: 'id', label: 'Patient-ID' }, { key: 'age', label: 'Alter / Geschlecht' },
      { key: 'symptom', label: 'Leitsymptom' }, { key: 'spo2', label: 'SpO₂ (%)' },
      { key: 'af', label: 'AF (/min)' }, { key: 'bga', label: 'BGA (pH / pCO₂)' },
      { key: 'diagnosis', label: 'Verdachtsdiagnose' }, { key: 'priority', label: 'Triage-Stufe' },
    ],
    rows: [
      { id: 'N-101', age: '72 / w', symptom: 'Akute Dyspnoe', spo2: '82', af: '32', bga: '7,28 / 68 mmHg', diagnosis: 'COPD-Exazerbation', priority: 'Rot' },
      { id: 'N-102', age: '58 / m', symptom: 'Thoraxschmerz, Dyspnoe', spo2: '89', af: '28', bga: '7,46 / 31 mmHg', diagnosis: 'Lungenembolie', priority: 'Orange' },
      { id: 'N-103', age: '45 / w', symptom: 'Husten und Fieber', spo2: '95', af: '20', bga: '7,40 / 40 mmHg', diagnosis: 'Pneumonie', priority: 'Gelb' },
    ],
    prompt: 'Du bist ein pneumologisches Triage-Team. Bewerte Dringlichkeit, mögliche hyperkapnische respiratorische Insuffizienz, Lungenembolie und COPD-Exazerbation. Nenne unmittelbare Diagnostik und begründe Überwachungsbedarf. Weise auf fehlende Informationen hin. Die ärztliche Entscheidung bleibt maßgeblich.',
    simulation: ['Vitalparameter und Blutgase werden strukturiert erfasst.', 'Respiratorische Insuffizienz, Exazerbation und Lungenembolie werden anhand des Fallkontexts geprüft.', 'Dringlichkeit und Überwachungsbedarf sind ärztlich zu prüfen; ergänzende Diagnostik nach klinischem Befund.'],
  },
  emphysem: {
    title: 'MDT Emphysemboard',
    description: 'Endoskopische und chirurgische Lungenvolumenreduktion',
    columns: [
      { key: 'id', label: 'Patient-ID' }, { key: 'fev1', label: 'FEV₁ (% Soll)' }, { key: 'rv', label: 'RV (% Soll)' },
      { key: 'dlco', label: 'DLCO (%)' }, { key: 'walk', label: '6-MWT (m)' },
      { key: 'fissure', label: 'Fissuren-Integrität (CT)' }, { key: 'heterogeneity', label: 'Heterogenität' }, { key: 'recommendation', label: 'Empfehlung' },
    ],
    rows: [
      { id: 'E-201', fev1: '28', rv: '245', dlco: '32', walk: '260', fissure: '95 %', heterogeneity: 'Oberlappenbetont', recommendation: 'Ventilprüfung' },
      { id: 'E-202', fev1: '35', rv: '210', dlco: '42', walk: '320', fissure: '75 %', heterogeneity: 'Heterogen', recommendation: 'Weitere Abklärung' },
      { id: 'E-203', fev1: '40', rv: '175', dlco: '48', walk: '380', fissure: '90 %', heterogeneity: 'Homogen', recommendation: 'Konservativ prüfen' },
    ],
    prompt: 'Du bist ein interdisziplinäres Emphysemboard. Bewerte Lungenfunktion, Überblähung, CT-Fissurenintegrität und Kollateralventilation. Diskutiere Ventile, Coils, LVRS und konservative Therapie sowie fehlende Daten. Formuliere keine autonome Therapieentscheidung.',
    simulation: ['Lungenfunktion, Belastbarkeit und CT-Befunde werden zusammengeführt.', 'Überblähung, Heterogenität und mögliche Kollateralventilation werden abgewogen.', 'Ventile, LVRS und konservative Optionen im Board diskutieren; Kollateralventilation und Kontraindikationen prüfen.'],
  },
  tumor: {
    title: 'MDT Tumorboard',
    description: 'Thorakale Onkologie: NSCLC und SCLC',
    columns: [
      { key: 'id', label: 'Patient-ID' }, { key: 'histology', label: 'Histologie' }, { key: 'stage', label: 'TNM-Stadium (UICC 9)' },
      { key: 'ecog', label: 'ECOG' }, { key: 'pdl1', label: 'PD-L1 (TPS %)' }, { key: 'mutation', label: 'Treibermutationen' }, { key: 'decision', label: 'Board-Beschluss' },
    ],
    rows: [
      { id: 'T-301', histology: 'Adenokarzinom', stage: 'cT2b cN1 cM0', ecog: '1', pdl1: '40', mutation: 'EGFR negativ, ALK negativ', decision: 'Interdisziplinär prüfen' },
      { id: 'T-302', histology: 'Adenokarzinom', stage: 'cT2a cN2 cM1', ecog: '1', pdl1: '10', mutation: 'EGFR Exon 19', decision: 'Molekularboard' },
      { id: 'T-303', histology: 'SCLC', stage: 'cT3 cN2 cM0', ecog: '2', pdl1: 'Nicht bestimmt', mutation: 'Nicht bestimmt', decision: 'Staging prüfen' },
    ],
    prompt: 'Du bist ein thorakales Tumorboard. Fasse Staging, Histologie, ECOG, PD-L1 und molekulare Pathologie zusammen. Diskutiere anhand aktueller S3-Leitlinien mögliche multimodale, zielgerichtete oder radiochemotherapeutische Ansätze und benenne Unsicherheiten. Der Board-Beschluss ist ärztlich zu treffen.',
    simulation: ['Staging, Histologie und molekulare Befunde werden zusammengeführt.', 'Operabilität, Biomarker und multimodale Optionen werden anhand der verfügbaren Angaben diskutiert.', 'Leitlinien und Vollständigkeit des Stagings im interdisziplinären Board prüfen; keine automatische Therapieentscheidung.'],
  },
  research: {
    title: 'Research',
    description: 'Klinische Studien und Literatur-Synthese',
    columns: [
      { key: 'id', label: 'Studien-ID / Akronym' }, { key: 'phase', label: 'Phase' }, { key: 'entity', label: 'Entität' },
      { key: 'criteria', label: 'Einschlusskriterien' }, { key: 'endpoint', label: 'Primärer Endpunkt' }, { key: 'status', label: 'Status' },
    ],
    rows: [
      { id: 'DEMO-LUNG-01', phase: 'III', entity: 'NSCLC', criteria: 'Erwachsene, ECOG 0–1', endpoint: 'Progressionsfreies Überleben', status: 'Fiktiv' },
      { id: 'DEMO-COPD-02', phase: 'II', entity: 'COPD', criteria: 'Schwere Überblähung', endpoint: 'Veränderung des Residualvolumens', status: 'Fiktiv' },
      { id: 'DEMO-ILD-03', phase: 'II', entity: 'ILD', criteria: 'Progressive Fibrose', endpoint: 'Veränderung der FVC', status: 'Fiktiv' },
    ],
    prompt: 'Du unterstützt ein Forschungsteam. Vergleiche die verfügbaren Daten mit Ein- und Ausschlusskriterien und erstelle eine strukturierte Evidenzzusammenfassung. Erfinde keine Quellen und kennzeichne fehlende Informationen. Die Eignung bestätigt das Studienteam.',
    simulation: ['Studienprofil und verfügbare Kriterien werden strukturiert erfasst.', 'Ein- und Ausschlusskriterien sowie fehlende Angaben werden geprüft.', 'Eine Eignung kann ohne vollständiges Patientenprofil und Studienprotokoll nicht bestätigt werden.'],
  },
}
