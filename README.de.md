Languages: [English](README.md) | [Български](README.bg.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Русский](README.ru.md)

# LeadPredictor

Ein Rechner für den Vertriebs-Funnel. Geben Sie Ihren Umsatzzielwert, den durchschnittlichen Bestellwert und die Antwortraten ein, um zu berechnen, wie viele **Interessenten**, **Leads** und **Kunden** benötigt werden. Das Ergebnis wird außerdem in einem Monatsdiagramm dargestellt.

**Live-Demo:** [lead-predictor-didi.netlify.app](https://lead-predictor-didi.netlify.app)

Die Anwendung besteht aus einfachem HTML, CSS und JavaScript. Es wird kein Framework und keine Installation benötigt.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Seitenstruktur |
| `styles.css` | Gestaltung und responsives Layout |
| `script.js` | Berechnungen, Diagramm und Ereignisse |

## Ausführen

Öffnen Sie `index.html` in einem Browser. Die drei Dateien müssen sich im selben Ordner befinden. Die Schriftart Montserrat für das Logo wird von Google Fonts geladen; ohne Internetverbindung wird eine Ersatzschriftart verwendet.

## Berechnung

1. **Kunden** = Umsatz ÷ durchschnittlicher Bestellwert
2. **Leads** = Kunden × 100 ÷ Lead-Antwortrate (%)
3. **Interessenten** = Leads × 100 ÷ Interessenten-Antwortrate (%)

Alle Ergebnisse werden auf ganze Personen aufgerundet.

Beispiel: 10.000 ÷ 1.000 = **10** Kunden; 10 × 100 ÷ 40 = **25** Leads; 25 × 100 ÷ 20 = **125** Interessenten.

Die Prozentwerte auf den Karten beziehen sich auf die Interessenten (125 → 100%, 25 → 20%, 10 → 8%).

## Diagramm

- Die Kampagnendauer wird in Monate umgerechnet, indem die verstrichenen Tage durch 30.4375 geteilt und auf den nächsten ganzen Monat gerundet werden; mindestens 1.
- Das Diagramm zeigt bis zu 12 kumulative Zeiträume. Die Werte steigen gleichmäßig bis zu den Gesamtwerten: Für Zeitraum *m* von *n* gilt Gesamtwert × *m* ÷ *n*, gerundet auf eine ganze Person.
- Balkenfarben: Kunden sind am hellsten, Leads dunkler und Interessenten am dunkelsten.
- Beim Darüberfahren oder Berühren wird ein Tooltip angezeigt.

## Steuerelemente

| Feld | Zeitpunkt der Neuberechnung |
|---|---|
| Gesamtumsatz, durchschnittlicher Bestellwert | Nach Verlassen des Feldes: außerhalb klicken, Tab oder Enter |
| Kampagnenstart, Kampagnenende | Sofort |
| Lead-Antwortrate, Interessenten-Antwortrate (1–100%) | Sofort beim Ziehen |
| Sprache (Englisch, Bulgarisch, Deutsch, Spanisch, Russisch) | Übersetzt die Beschriftungen über einen visuellen SVG-Flaggenwähler |
| Währung (USD, EUR, BGN, GBP, RUB) | Ändert das Symbol in den Eingabefeldern |

Die Währung ist nur ein Symbol in den Eingabefeldern; Beträge werden nicht umgerechnet.

Der Sprachwähler zeigt SVG-Flaggen der USA (Englisch), Bulgariens (Bulgarisch), Deutschlands (Deutsch), Spaniens (Spanisch) und Russlands (Russisch).

## Responsives Layout

| Breite | Layout |
|---|---|
| über 860 px | Seitenleiste, Diagramm und drei Karten nebeneinander |
| bis 860 px | Eingabebereich in zwei Spalten über dem Diagramm, Karten darunter in einer Reihe |
| bis 600 px | Geringere Abstände, größere Diagrammschrift, Karten untereinander |
| bis 420 px | Eingabefelder in einer Spalte |

## Aufbau von `script.js`

- `calc()` — Formeln und Anzahl der Monate
- `render()` — aktualisiert Zahlen, Prozentwerte, Schieberegler und Diagramm
- `niceStep()` — Achsenabstand des Diagramms
- `tip()` — Tooltip beim Darüberfahren
- `lang()` / `updateLanguagePicker()` / `flagSvg()` — übersetzte Oberfläche und SVG-Flaggenwähler
- `cs()` — Währungssymbol

## Bekannte Einschränkungen

- Nur in Chromium getestet. Firefox und Safari wurden nicht überprüft.
- Datumsfelder verwenden das Format des Browsers, nicht `08-May-2026`.
- Abstände und Farben wurden anhand eines Screenshots visuell angepasst und nicht pixelgenau vermessen.
