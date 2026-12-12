# Cykelverkstan – cykelns delar och hur de samverkar

Teknik åk 4–6: namnge cykelns delar och förklara hur de samverkar när man trampar, svänger och bromsar. Tre nivåer, 15 uppgifter, förinspelad röst och en förklaring efter varje svar.

![Cykelverkstan – cykelns delar och hur de samverkar](public/kort.png)

**Spela:** https://cykelverkstan.skolappar.org · **På Skolappar:** [skolappar.org/app/cykelverkstan](https://www.skolappar.org/app/cykelverkstan) · öppen källkod (MIT)

## Om appen

Cykelverkstan tränar kunskapskravet att benämna komponenter i vanliga tekniska system och förklara hur de samverkar, med cykeln som exemplet läroplanen själv nämner (TK.4-6.2.1), och hur rörliga delar överför och förstärker krafter (TK.4-6.2.2).

En ritad cykel står på skärmen. Nivå 1 visar en enskild del och barnet trycker på rätt namn bland tre kort. Nivå 2 visar hela cykeln med delen markerad och frågar vad den gör. Nivå 3 frågar om samverkan: kraftens väg från pedal genom vevparti och kedja till bakhjulet, hur styret genom styrstam och framgaffel svänger framhjulet, hur bromshandtaget drar vajern till bromsen, varför ramen är byggd av trianglar och varför däcket har mönster.

Rätt svar ger en stjärna och en kort förklaring som stannar på skärmen och läses upp med förinspelad röst (röst: omni). Fel svar kostar ingenting – efter två försök pulserar rätt kort. Ingen inloggning, inga länkar ut, ingen reklam.

## Läroplanen

Cykelverkstan följer Lgr22 och tränar det här centrala innehållet:

- **Teknik, åk 4–6 – Tekniska lösningar:** Hur några komponenter i vanliga tekniska system benämns och samverkar, till exempel i en cykel eller i ett enkelt produktions- eller transportsystem. (TK.4-6.2.1)
- **Teknik, åk 4–6 – Tekniska lösningar:** Föremål som innehåller rörliga delar och hur de rörliga delarna är sammanfogade med hjälp av olika mekanismer för att överföra och förstärka krafter. (TK.4-6.2.2)

## Om Skolappar

Cykelverkstan är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Cykelverkstan körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

```
cd public && python3 -m http.server 8099
```

## Kontroller

```
node verify.cjs          # fakta mot handskrivet facit, mp3-täckning, inga externa länkar
python3 mp3.py           # röster (kräver SHIPHOLM_API_KEY), skriver public/ljud/*.mp3 + lines.js
python3 gor_ikon.py      # ikoner
```

## Fakta

Lgr22 teknik åk 4–6 (TK.4-6.2.1): "Hur några komponenter i vanliga tekniska system benämns och
samverkar, till exempel i en cykel eller i ett enkelt produktions- eller transportsystem."
Sakuppgifter: NE:s skolmaterial om cykeln, Cykelfrämjandet (broms, däck, växel).
Röst: OmniVoice (omni), CC BY-NC.

## Innehåll

15 uppgifter i tre nivåer: (1) känna igen delen på formen, (2) delens funktion,
(3) samverkan – kraftkedjan pedal→vevparti→kedja→bakhjul, styrning via styrstam och framgaffel,
bromsens väg, ramens trianglar och däckets mönster.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
