# Westcoast Education

## Om projektet

Westcoast Education är en webbplats för ett utbildningsföretag som erbjuder kurser inom bland annat webbutveckling, programmering, design och digital kompetens.

Syftet med projektet är att göra det enkelt för besökare att utforska utbildningar, läsa mer om kurser och skicka in bokningar. Webbplatsen innehåller även en administrationssida där kurser kan hanteras och inkomna bokningar visas.

## Tekniker

Projektet är utvecklat med:

- HTML5
- SCSS / CSS3
- Vanilla JavaScript
- localStorage
- Git och GitHub

## Komma igång

1. Klona projektet från GitHub eller ladda ner projektet.
2. Öppna projektmappen i Visual Studio Code.
3. Starta webbplatsen med exempelvis tillägget Live Server.
4. Öppna `index.html` i webbläsaren.

För att kompilera SCSS automatiskt till CSS kan följande kommando användas i terminalen:

```bash
sass --watch scss/style.scss:style.css
```

Låt Sass-processen vara igång medan du arbetar med SCSS-filerna.

## Lagring av data

Projektet använder webbläsarens localStorage för att spara bokningar och administrerade kurser.

Det innebär att informationen sparas lokalt i webbläsaren och inte i en gemensam databas.
