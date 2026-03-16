# BEATAGAIN Landingpage

## 1. Architekturübersicht

Die Landingpage ist als eigenes Shopify Online Store 2.0 Template `page.beatagain.json` aufgebaut.

Sie besteht aus zehn modularen Sections plus zwei gemeinsamen Assets und einem Icon-Snippet:

1. `beatagain-hero`
2. `beatagain-occasions`
3. `beatagain-features`
4. `beatagain-demos`
5. `beatagain-process`
6. `beatagain-insider`
7. `beatagain-packages`
8. `beatagain-stories`
9. `beatagain-faq`
10. `beatagain-final-cta`

Gemeinsame Technik:

- `assets/beatagain-landing.css` definiert Farben, Lichtwelt, Typografie, Komponenten, Grids, Hover und Motion.
- `assets/beatagain-landing.js` steuert Scroll-Reveals, Sticky-Header, Mobile-Menü, Package-Sync, Multi-Step-Bestellflow, FAQ und Checkout-Weiterleitung.
- `snippets/beatagain-icon.liquid` liefert die reduzierten Premium-Icons für Feature-, Insider- und Mockup-Elemente.

Shopify-Logik:

- Das Paket- und Starter-Brief-Formular ist in `beatagain-packages.liquid` eingebaut.
- Vor dem Kauf werden nur Moment, Name, Beziehung, Stimmung, Paket und kurzer Wunsch abgefragt.
- Das Formular legt das ausgewählte Paket als Shopify-Produkt in den Warenkorb und leitet danach direkt zum Checkout weiter.
- Die tieferen Inhalte werden absichtlich erst nach dem Kauf gesammelt.

## 2. Design- und Markenrichtung

BeatAgain ist als licht-luxuriöse Premium-Marke inszeniert, nicht als dunkle Tech-Marke.

Entscheidungen:

- Grundstimmung: irisierend, weich, warm, editorial, kontrolliert.
- Farbrollen:
  - Hintergrundbasis: `#F7F1F4`
  - Rosé-Licht: `#F2D5DF`
  - warme Lichtinseln: `#F6D4BE`
  - Goldpuls: `#F3E3B7`
  - Lavendel-Schimmer: `#D9CDEE`
  - kühle Tiefe: `#B9C3E6`
  - emotionale Akzente: `#ECA8C2`
  - klare Anker für Headlines und Buttons: `#495A78`
  - Fließtext: `#6E6277`
- Typografie:
  - Display/Headlines: `Iowan Old Style`, `Cormorant Garamond`, `Baskerville`
  - UI/Body: `Avenir Next`, `Segoe UI`, `Helvetica Neue`
- Komponentenstil:
  - perlige Soft-Surfaces
  - halbtransparente Glass-Flächen
  - 28-32px Radius
  - feine Slate-Blue-Border
  - tiefe, sehr weiche Schatten
- Motion:
  - Reveal-Up 620ms
  - Button-Hover 190ms
  - sanfte Magnetbewegung auf CTAs
  - ruhige Orb-Parallax im Hero
  - FAQ mit weicher Max-Height-Animation
- UX-Prinzip:
  - sofortige Klarheit oben
  - Sehnsucht vor Technik
  - Auswahl statt Überforderung
  - Bestellung in Mini-Schritten

## 3. Exakte Seitenstruktur

1. Hero mit Custom Sticky Navigation, Headline, Subheadline, Dual-CTA, Trust-Pills und Mockups
2. Anlass-Auswahl mit sechs Premium-Karten
3. Feature-Bento für Sehnsucht und Begehrlichkeit
4. Demo-Karten für sofortige Produktverständlichkeit
5. Fünf-Schritte-Prozess für maximale Einfachheit
6. Insider-Magie / private Freischaltung
7. Pakete plus integrierter 6-Schritt-Starter-Brief zum Checkout
8. Mini-Stories für emotionales Kopfkino
9. FAQ / Trust-Accordion
10. Finaler CTA

Anchor-Struktur:

- `#erlebnisse`
- `#vorschauen`
- `#so-funktioniert-es`
- `#preise`
- `#beatagain-order`
- `#faq`

## 4. Deutsche Headlines

- Hero: `Schenke nicht einfach etwas. Schenke eine ganze Erlebniswelt.`
- Anlässe: `Für welche Geschichte soll die Erlebniswelt entstehen?`
- Features: `Was eine BeatAgain Erlebniswelt besonders macht`
- Demos: `So fühlt sich eine BeatAgain Welt an`
- Prozess: `So funktioniert's`
- Insider: `Für die Richtigen bestimmt`
- Pakete: `Wähle die Tiefe, die zum Moment passt`
- Stories: `So könnte BeatAgain in ihrem Leben wirken`
- FAQ: `Häufige Fragen`
- Final CTA: `Manche Momente verdienen mehr als Worte. Sie verdienen ihre eigene Welt.`

## 5. Deutsche Subheadlines

- Hero: `BeatAgain erschafft private, personalisierte digitale Erlebniswelten für Geburtstage, Hochzeiten, Jubiläen, Familienmomente, Überraschungen und Erinnerungen - mit Bildern, Botschaften, Musik und emotionalen Details.`
- Anlässe: `Jeder Anlass bekommt seine eigene Lichtstimmung, Dramaturgie und emotionale Sprache - damit sich der erste Klick sofort richtig anfühlt.`
- Features: `Nicht einfach Inhalte. Sondern Momente, die sich wieder öffnen lassen.`
- Demos: `Die Demo-Karten machen sofort greifbar, dass BeatAgain kein Website-Baukasten ist, sondern eine geführte, private Erlebniswelt für echte Nähe.`
- Prozess: `Maximal klar, beruhigend und leicht - damit sich der erste Schritt sofort machbar anfühlt.`
- Insider: `Jede Erlebniswelt kann privat geschützt werden - mit einer Insider-Frage, einem Familienwort, einem geheimen Code oder einer Antwort, die nur nahestehende Menschen kennen.`
- Pakete: `Das mittlere Paket trägt den stärksten Sweet Spot aus Emotionalität, Tiefe und Klarheit. Der Starter-Brief darunter bringt den Kauf ohne Reibung in den Checkout.`
- Stories: `Diese Mini-Stories erzeugen Kopfkino: nicht abstrakt, sondern sofort persönlich, konkret und emotional vorstellbar.`
- FAQ: `Die Antworten sollen beruhigen, nicht belehren - klar, warm und vertrauensstark.`
- Final CTA: `BeatAgain macht aus Liebe, Erinnerung und Bedeutung ein digitales Erlebnis, das bleibt.`

## 6. CTA-Texte

- Navigation: `Jetzt starten`
- Hero CTA 1: `Erlebnisse entdecken`
- Hero CTA 2: `Vorschau ansehen`
- Anlass-Karten: `Entdecken`
- Demo-Karten: `Vorschau öffnen`
- Package Cards: `Essential wählen`, `Signature wählen`, `Legacy wählen`
- Stepper: `Weiter`, `Zurück`, `Weiter zum Checkout`
- Final CTA 1: `Jetzt Erlebnis starten`
- Final CTA 2: `Pakete ansehen`

## 7. Anlass-Karten-Texte

- Geburtstag: `Eine Welt aus Bildern, Stimmen, Überraschungen und Freude - persönlich gestaltet für einen unvergesslichen Tag.`
- Hochzeit & Verlobung: `Elegante digitale Erlebniswelten für Liebe, Versprechen und gemeinsame Geschichten.`
- Jubiläum: `Für Jahre voller Erinnerungen, gemeinsamer Wege und besonderer Augenblicke.`
- Baby & Familie: `Sanfte, liebevolle digitale Räume für neue Kapitel, Familie und Nähe.`
- Überraschung für einen Lieblingsmenschen: `Für Herzensmenschen, die etwas Einzigartiges verdienen - privat, kreativ und voller Gefühl.`
- Erinnerung / Tribute: `Würdige, ruhige Erlebniswelten für Erinnerung, Wertschätzung und bleibende Nähe.`

Stimmungswelten:

- Geburtstag: `warm, golden, lebendig`
- Hochzeit: `hell, fein, poetisch`
- Jubiläum: `edel, klassisch, bedeutsam`
- Baby & Familie: `weich, sanft, liebevoll`
- Überraschung: `geheimnisvoll, charmant, kreativ`
- Tribute: `ruhig, tief, respektvoll`

## 8. Feature-Texte

- Ankerkarte: `Persönliche Bilderwelten, Botschaften und Musik verschmelzen zu einem privaten digitalen Raum mit echter emotionaler Dramaturgie.`
- `Persönliche Bilderwelten`
- `Botschaften von Familie und Freunden`
- `Sprach- und Audio-Grüße`
- `Erinnerungsreise und Timeline`
- `Geheimer Insider-Zugang`
- `Rezepte, Briefe oder PDFs zum Öffnen`
- `Memory-Spiel und kleine Überraschungen`
- `Ein emotionales Ende, das nachklingt`

## 9. Pakettexte

- Essential: `Der edle Einstieg in eine persönliche digitale Erlebniswelt.`
- Signature: `Mehr Tiefe, mehr Stimmung, mehr Nähe - die vollständigere Erlebniswelt.`
- Legacy: `Die reichste, bedeutungsvollste Version für Momente mit maximaler Tiefe und Wirkung.`
- Highlight-Label: `Unsere Empfehlung`

Zusätzliche Package-Logik:

- `Signature` ist visuell hervorgehoben.
- Der Starter-Brief ist direkt unter den Paketen platziert.
- Das Formular ist bewusst kurz und sammelt nur die sechs definierten Felder.
- Die Package Cards und das Step-4-Paketfeld bleiben per JavaScript synchron.

## 10. FAQ-Texte

- `Ist das privat?`
- `Funktioniert das auf dem Handy?`
- `Können mehrere Familienmitglieder mitwirken?`
- `Kann Musik oder Sprache eingebaut werden?`
- `Kann ich Stil und Stimmung vorgeben?`
- `Ist jede Erlebniswelt einzigartig?`
- `Brauche ich technisches Wissen?`
- `Kann ich das als Überraschung verschenken?`

Alle Antworten sind bereits in `sections/beatagain-faq.liquid` hinterlegt.

## 11. Dateistruktur für Shopify

```text
assets/
  beatagain-landing.css
  beatagain-landing.js
sections/
  beatagain-hero.liquid
  beatagain-occasions.liquid
  beatagain-features.liquid
  beatagain-demos.liquid
  beatagain-process.liquid
  beatagain-insider.liquid
  beatagain-packages.liquid
  beatagain-stories.liquid
  beatagain-faq.liquid
  beatagain-final-cta.liquid
snippets/
  beatagain-icon.liquid
templates/
  page.beatagain.json
BEATAGAIN-LANDINGPAGE.md
```

## 12. Produktionsnahe Shopify-Dateien für die Hauptsections

- `sections/beatagain-hero.liquid`: lädt CSS/JS, enthält Custom Header, Hero-Copy, Mockups und Mobile CTA.
- `sections/beatagain-occasions.liquid`: sechs klickbare Anlass-Karten mit Bestellflow-Vorbelegung.
- `sections/beatagain-features.liquid`: Bento-Grid mit emotionalen Feature-Karten.
- `sections/beatagain-demos.liquid`: Demo-Karten für sofortige Produktverständlichkeit.
- `sections/beatagain-process.liquid`: Fünf Schritte mit maximaler Klarheit.
- `sections/beatagain-insider.liquid`: private Freischaltung in vertiefter Kontrastsektion.
- `sections/beatagain-packages.liquid`: Paketkarten plus Shopify-Checkout-Formular.
- `sections/beatagain-stories.liquid`: Mini-Stories für Vorstellungskraft.
- `sections/beatagain-faq.liquid`: luxuriöses Accordion.
- `sections/beatagain-final-cta.liquid`: weicher, großer Abschluss-CTA.

## 13. Vollständiges CSS für Farben, Abstände, Buttons, Karten, Lichtwelt und Animationen

Das komplette Styling liegt in `assets/beatagain-landing.css`.

Darin festgelegt:

- Farbvariablen der Marke
- Typografie-Stacks und Größen
- Section-Spacing und Containerbreite
- Button-System inkl. Hover und Magnet-Offsets
- Hero-Lichtwelt mit Orbs und Glass-Layern
- Karten-Styles, Schatten und Light-Edges
- Bento-Grid, Anlass-Grid, Demo-Grid, Story-Grid
- Paketkarten und Formularfelder
- FAQ-Accordion-Animation
- Mobile Sticky CTA
- Responsive Breakpoints
- Reduced-Motion-Fallback

## 14. JavaScript für Reveal-Effekte, Navigation, FAQ und kleine Premium-Motion

Das komplette Verhalten liegt in `assets/beatagain-landing.js`.

Enthalten:

- Page-Erkennung und Body-Klasse
- Scroll-Reveal mit `IntersectionObserver`
- Sticky Header State
- Mobile Menü Toggle
- Magnet-Buttons
- sanfte Hero-Orb-Parallax
- Mobile Sticky CTA Sichtbarkeit
- Package Card und Package Radio Sync
- Anlass-Karten -> Vorbelegung im Bestellflow
- 6-Schritt-Logik mit Fortschrittsbalken
- Formular-Validierung
- Ajax Add-to-Cart und Redirect zu `/checkout`
- FAQ Open/Close Animation

## 15. Schema-Einstellungen für den Theme Editor

Verfügbare Haupt-Einstellungen:

- Hero:
  - Markenzeile
  - Headline
  - Subheadline
  - Hero CTA Labels und Links
  - Navigation CTA Label und Link
  - drei Trust-Texte
- Anlässe:
  - Section Heading
  - Blocks für Titel, Text, Mood, Tone, CTA und Link
- Features:
  - Section Heading
  - Blocks für Kicker, Titel, Text, Detail, Icon und Layout
- Demos:
  - Blocks für Titel, Anlass, Teaser, Stil, CTA und Link
- Prozess:
  - Blocks für fünf Schritte
- Insider:
  - Überschrift, Haupttext und drei Detailkarten
- Pakete:
  - Empfehlungslabel
  - Checkout-Button
  - je ein Shopify-Produkt für Essential, Signature und Legacy
- Stories:
  - Story-Blöcke
- FAQ:
  - Frage, Antwort, optional standardmäßig offen
- Final CTA:
  - Texte und Links für beide CTA-Buttons

## 16. Anfänger-Erklärung

### Welche Datei wohin kommt

Die Dateien liegen bereits an den richtigen Shopify-Orten:

- `sections/` enthält die Bausteine der Seite.
- `assets/` enthält das globale Landingpage-CSS und JavaScript.
- `snippets/` enthält das wiederverwendbare Icon-Snippet.
- `templates/page.beatagain.json` ist das eigentliche Seitentemplate.

### Wie du sie in Shopify einfügst

1. Öffne in Shopify `Online Store -> Themes`.
2. Gehe auf `Edit code`.
3. Falls die Dateien noch nicht im Live-Theme sind, kopiere die Inhalte aus diesem Projekt in die gleichnamigen Dateien des Shopify-Themes.
4. Achte darauf, dass `page.beatagain.json` im Ordner `templates` liegt.

### Wie du die Seite erstellst

1. Gehe in Shopify zu `Online Store -> Pages`.
2. Erstelle eine neue Seite, z. B. `BeatAgain`.
3. Wähle rechts beim Theme Template `page.beatagain` aus.
4. Speichere die Seite.

### Wie du das Template zuweist

1. Öffne den Theme Editor.
2. Wähle oben die eben erstellte BeatAgain-Seite.
3. Öffne die Section `BeatAgain Pakete`.
4. Verknüpfe dort die drei Shopify-Produkte für `Essential`, `Signature` und `Legacy`.
5. Passe bei Bedarf Texte, Links oder Reihenfolge in den anderen BeatAgain-Sections an.

Wichtiger Shopify-Hinweis:

- Ohne verknüpfte Produkte in `BeatAgain Pakete` kann der direkte Checkout nicht funktionieren.
- Die Experience-App selbst wird hier absichtlich nicht gebaut. Diese Landingpage ist die Premium-Markenbühne, der Vertrauenslayer und der reibungsarme Verkaufsstart.
