# Agentische KI in der Pneumologie

Ein Demonstrator mit einer Slidev-Präsentation und vier synthetischen pneumologischen Szenarien. **Keine medizinische Entscheidungsunterstützung:** Ergebnisse müssen durch Fachpersonal überprüft werden. Die Daten und Studien sind fiktiv.

## Entwicklung

Node.js 22 und pnpm (Version siehe `packageManager` in `package.json`) sind erforderlich.

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Die Web-App läuft unter `http://localhost:5173`, Slidev unter `http://localhost:3030`. Der Simulationsmodus funktioniert ohne Schlüssel und Netzwerkzugriff.

```sh
BASE_PATH=/my-repo/ pnpm build
```

Das Ergebnis liegt in `apps/web/dist`, einschließlich der Präsentation unter `slides/`. `BASE_PATH` muss mit `/` beginnen und enden; ohne Angabe wird `/` verwendet. Der manuell startbare Pages-Workflow verwendet standardmäßig den Repository-Namen als Basispfad. Der Release-Workflow erstellt aus den versionierten Quelldateien ein ZIP-Archiv.

## Datenschutz und Grenzen

Im Cloud-Modus werden der ausgewählte synthetische Fall und der System-Prompt direkt an den gewählten LLM-Anbieter gesendet. API-Schlüssel werden unverschlüsselt im lokalen Browser-Speicher abgelegt und können dort unter Einstellungen gelöscht werden. Nicht auf gemeinsam genutzten Geräten verwenden; niemals echte Patientendaten oder vertrauliche Informationen eingeben. Die Browser-Unterstützung des jeweiligen Anbieters und dessen Datenschutzbedingungen sind zu beachten. Simulationsergebnisse sind fest vorgegeben und kein Leitlinienabgleich.

Die offizielle shadcn-Registry war bei der Initialisierung dieser Version nicht erreichbar. Daher fehlen die shadcn-Komponenten und die CopilotKit-Laufzeitintegration; die Anwendung verwendet vorläufig eigene Bedienelemente. CopilotKit benötigt für tatsächliche Anfragen einen passend konfigurierten Runtime-Endpunkt.
