---
theme: default
title: Agentische KI in der Pneumologie
info: Eine Einführung in klinische Multi-Agenten-Workflows
class: text-center
---

# Agentische KI in der Pneumologie

Von der Notfall-Triage bis zum Tumorboard

Eine Demonstration · keine medizinische Entscheidungsunterstützung

---
layout: two-cols
---

# Warum agentisch?

<v-clicks>

- Komplexe Fälle erfordern mehrere Perspektiven.
- Spezialagenten strukturieren Daten und offene Fragen.
- Ein Orchestrator führt Ergebnisse nachvollziehbar zusammen.
- Ärztinnen und Ärzte verantworten jede Entscheidung.

</v-clicks>

::right::

## Grenzen

- Keine autonomen Therapieentscheidungen
- Keine echten Patientendaten in dieser Demo
- Ergebnisse müssen fachlich überprüft werden
- Datenschutz und lokale Leitlinien beachten

---

# Ein möglicher Ablauf

```mermaid
flowchart LR
  A[Fallauswahl] --> B[Datenextraktion]
  B --> C[Leitlinien-Abgleich]
  C --> D[Differenzialdiagnosen]
  D --> E[Board-Empfehlung]
  E --> F[Ärztliche Prüfung]
```

---
layout: two-cols
---

# Notfall-Triage

- Dyspnoe und respiratorische Insuffizienz
- SpO₂, Atemfrequenz und Blutgase einordnen
- Hyperkapnie, Lungenembolie und Exazerbation bedenken
- Dringlichkeit und Überwachungsbedarf diskutieren

::right::

# Emphysemboard

- Obstruktion und Überblähung prüfen
- CT-Heterogenität und Fissurenintegrität bewerten
- Kollateralventilation vor Ventiltherapie abklären
- ELVR, LVRS und konservative Therapie abwägen

---
layout: two-cols
---

# Tumorboard

- Histologie und TNM-Stadium zusammenführen
- ECOG, PD-L1 und molekulare Treiber berücksichtigen
- Therapieoptionen leitlinienbasiert diskutieren
- Interdisziplinären Beschluss dokumentieren

::right::

# Forschung

- Studienkriterien strukturiert erfassen
- Profile mit Ein- und Ausschlusskriterien vergleichen
- Evidenz und Unsicherheiten sichtbar machen
- Eignung durch Studienteam bestätigen lassen

---

# Simulation und Cloud

<v-clicks>

- **Simulation:** reproduzierbare Abläufe ohne API-Schlüssel.
- **Cloud:** Fallkontext wird an den ausgewählten Anbieter übertragen.
- Ausschließlich synthetische Daten verwenden; Schlüssel schützen.
- Ergebnisse sind Vorschläge, keine validierten Empfehlungen.

</v-clicks>

---
layout: center
class: text-center
---

# Vielen Dank

Verantwortung bleibt beim klinischen Team.
