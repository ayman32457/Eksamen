# README — iTech (kort)

Formål
------
En veldig enkel nettside for eksamen. Den viser grunnleggende HTML, CSS og en liten JavaScript-funksjon for å rulle mellom seksjoner.

Filer
-----
- `index.html` — header, nav-knapper og fire seksjoner: `hero`, `tjenester`, `omoss`, `kontakt`.
- `html.css` — stil for header, knapper og hvite seksjonskort.
- `script.js` — enkel funksjon som ruller til valgt seksjon.

Kjør (raskt)
------------
Åpne `index.html` i nettleseren. Ingen server eller installasjon nødvendig.

Viktige funksjoner (kort å lære)
--------------------------------
1) "Når jeg klikker en menyknapp, kaller den `scrollToSection('id')` og ruller til seksjonen." 
2) "`scrollToSection` bruker `document.getElementById` og `element.scrollIntoView({behavior:'smooth'})`."
3) "Stilen i `html.css` gir hvite kort med `box-shadow` og `border-radius` for god lesbarhet."

Hva du kan si ved eksamen
------------------------
- Les én av setningene over (1 eller 2). Forklar kort (en linje) at CSS styrer utseendet (punkt 3).

Feilsituasjoner (kort)
---------------------
- Hvis id ikke finnes, skjer ingenting. (Enkel og forutsigbar oppførsel.)
- Uten JavaScript vil ikke rullingen fungere, men innholdet er fortsatt tilgjengelig.

Kort sjekkliste
----------------
- Åpne `index.html` og test at knappene ruller.
- Øv på én setning fra "Viktige funksjoner".

Vil du at jeg også lager en én-siders "cheatsheet" eller en skjult øveknapp i siden? Si "cheatsheet" eller "øveknapp" hvis du vil ha det.
