# 📜 Changelog

## V4.3 – 20.12.2026 · Das Vermächtnis des Hauses Varro

### 🟢 Hinzugefügt

- Hochzeitsurkunde und fünf persönliche Adoptionsurkunden mit animierten Unterschriften
- Testament über das Familiensiegel mit persönlichem Brief, Besitzübersicht und verborgenem Nachtrag
- Erbfolge in Prozent, mit gleichmäßiger Aufteilung des Kinderanteils
- Zustandsabhängige Animationen beim Öffnen von Marcus’ Porträt
- Automatische Browser-Tests für Porträts, Familienurkunden und Testament

### 🟡 Geändert

- Goldene Namen in der Porträtansicht öffnen die jeweilige Urkunde
- Urkundendaten und Familienbesitz folgen dem geladenen V4-Spielstand
- Beim Schließen kehrt Marcus’ Porträt zum Original zurück

### 🔴 Entfernt

- Separate Testseiten und Beispieldaten aus der öffentlichen Ansicht

## V4.2 – 19.12.2026 · Technisches Update

### 🟢 Hinzugefügt

- Spielstandformat V4.2 mit benannten Feldern und Plausibilitätsprüfungen
- Automatische Tests für Berechnungen, Dokumente, Bilder und mobile Darstellung
- Update-Prüfung beim Öffnen der Startseite und automatische Sicherung geprüfter Stände

### 🟡 Geändert

- HTML, Gestaltung und Funktionen in separate Dateien aufgeteilt
- Ältere V4-Spielstände bleiben lesbar. Ein geladener Spielstand bleibt bei der Update-Prüfung geöffnet.
- Grafiken nach Themen geordnet und alle 155 bisherigen Dateien vorab [archiviert](https://github.com/SPLATS47/Marcus-Varro-Dashboard/tree/adb69214d671b540553f7fb5fc344b263c2cac8c/assets)

### 🔴 Entfernt

- 53 überholte Grafiken aus dem aktiven Bestand, darunter das Roadmap-Symbol
- Eingebettete Bildkopien aus der Startseite

## V4.1 – 18.12.2026

### 🟢 Hinzugefügt

- 22 animierte Dokumente für neun Thanentitel, drei Besitztümer und zehn Fraktionen
- Varianten je nach Jarl, Bestienblut und Vampirismus
- Dezentes „Neu“ bei Erwerb, Rangwechsel oder Statusänderung für genau einen Spielstandvergleich
- Fünf Fraktionsstatus mit farbiger Kennzeichnung und Sperre bei endgültiger Gegenentscheidung
- Erklärung des Legendär-Symbols per Maus oder Fingertipp
- Einklappbare Übersicht „Sonstige Immobilien“ mit Wappen, Standort und Anzahl der erworbenen Häuser
- Gesamtpreis je Haus inklusive Einrichtung und Investitionssumme aller privaten Häuser
- „NEU“ bei neu erworbenen Häusern und neuen Familienmitgliedern

### 🟡 Geändert

- Dokumente direkt über Wappen und bestehende Einträge öffnen
- Fortschritt nach einem Legendär-Aufstieg ab Stufe 15 berechnen
- Änderungen bei Attributen, Vermögen und passivem Tageseinkommen rechts neben dem Wert anzeigen
- „NEU“ auch in den eingeklappten Überschriften für Immobilien, Fraktionen, Thanentitel sowie Ehe und Familie anzeigen
- Prozentänderungen mit % kennzeichnen
- Immobiliennamen unter den Wappen und Bardenakademie mittig in der letzten Reihe
- Spielstand im Kopfbereich laden und „Haus Varro“ im Footer hervorheben

### 🔴 Entfernt

- Separate Dokumentenschaltflächen
- Änderungswerte bei Fehlbeträgen der Vermögensziele und bei Ehe- und Familientagen
- Levelvergleich und „Master Dashboard“ im Footer

## V4.0 – 16.12.2026

### 🟢 Hinzugefügt

- Dezente Plus- und Minusangaben zeigen Änderungen gegenüber dem letzten Spielstand. Die letzten beiden Wertestände bleiben lokal im Browser gespeichert.
- Individuelle Wappen, Siegel und Kategoriesymbole
- Animierte Kennzahlen und Fortschrittsanzeigen
- Interaktiver Familienstammbaum
- Familienunternehmen „Die goldene Nadel“
- Vertrauliches kaiserliches Dossier
- Vollständige Übersicht aller 18 Fertigkeiten
- Unterstützung legendärer Fertigkeiten
- Automatische Sortierung der Fertigkeiten
- Individuelle Immobilienwappen
- Automatische Reingewinn- und Amortisationsberechnung
- Individuelle Fraktions- und Fürstentümerwappen
- Interaktive Familienporträts
- Automatische Berechnung der Ehe- und Adoptionsdauer
- Sechs verfügbare Kinderplätze
- Separater Startbildschirm ohne geladenen Spielstand

### 🟡 Geändert

- „Immobilien & Besitztümer“ zeigt beim Öffnen nur die drei Wappen. Ein Klick öffnet, wechselt oder schließt die Details.
- Gesamtes Dashboard optisch vereinheitlicht und vereinfacht
- Header neu strukturiert
- Charakterprofil überarbeitet
- Finanzübersicht vereinfacht
- Vermögensziele grafisch überarbeitet
- Beide Ranglisten auf jeweils 50 Teilnehmer reduziert
- Fortlaufende Rangplatzierung bei Vermögensgleichstand
- Einheitliche Darstellung aller Immobilien
- Amortisation auf maximal 100 % begrenzt
- Reingewinn separat hervorgehoben
- Fraktionen und Thanentitel getrennt
- Familienbereich neu gestaltet
- Spielstandsverwaltung auf JSON-Nutzung ausgerichtet
- Mobile Darstellung optimiert
- Footer überarbeitet
- Diverse Fehlerbehebungen

### 🔴 Entfernt

- Vollständige Roadmap
- Gesinnung des Charakters
- Unterkategorienummerierungen
- Untertitel der Dropdown-Menüs
- Versionsanzeige im Header
- Euro-Umrechnung im Header
- Thanenfortschrittsanzeige
- Hinweis zum nächsten Level-Update
- Immobilien-Ausbauzahlen
- Immobilien-Fortschrittsdiagramme
- Produktionstage
- Animations- und Darstellungseinstellungen
- Manuelle Bearbeitungsfelder im Dashboard
- Überflüssige Status- und Informationstexte
