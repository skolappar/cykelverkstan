# KONCEPT – Cykelverkstan

**Mål (en sak):** barnet ska kunna namnge cykelns viktigaste delar och förklara hur de samverkar
när man trampar, svänger och bromsar.

**Målgrupp:** teknik åk 4–6 (ca 10–12 år). Kan läsa korta meningar; bilden bär igenkänningen.

**Kärnmekanik (touch först):** en ritad cykel (SVG, inga bildfiler) står på skärmen. Nivå 1 visar
en enskild del och barnet trycker på rätt namn. Nivå 2 visar hela cykeln med delen markerad och
frågar vad den gör. Nivå 3 frågar om samverkan – kraftens väg, styrningen, bromsen, ramens
trianglar. Tre stora kort per fråga, tryckytor ≥ 76 px.

**5-minuterssession:** 15 uppgifter i tre nivåer om fem. Ett fel kostar ingenting; efter två fel
pulserar rätt svar. Rätt svar ger en stjärna och en förklaring som stannar kvar på skärmen.

**Belöning barnet kan berätta om:** "Jag fick 15 stjärnor och jag vet att kraften går från pedalen
genom kedjan till bakhjulet."

**Vad barnet lär:** benämna komponenter i ett tekniskt system och förklara hur de samverkar –
kraftöverföring, styrning, bromsning och varför ramen är byggd av trianglar.

**Lgr22, teknik åk 4–6:** "Hur några komponenter i vanliga tekniska system benämns och samverkar,
till exempel i en cykel eller i ett enkelt produktions- eller transportsystem."

**Varför det funkar på iPad:** allt ryms på en skärm utan scroll, en fråga i taget, stora kort,
förinspelad svensk röst (omni) med avstängningsknapp, ingen inloggning, inga länkar ut.

## Testplan (mätbar)
1. Spelbar med bara fingrar: hela sessionen 15/15 via `Input.dispatchTouchEvent`.
2. Allt ryms: `scrollHeight-innerHeight = 0` och `scrollWidth-innerWidth = 0` vid 1024×768,
   768×1024, 390×844 och 1440×900.
3. Tryckytor: alla `button` ≥ 44 px i båda riktningarna.
4. Svensk text i barnets nivå, å ä ö, "du".
5. Fel svar: stjärnorna oförändrade, ny chans, rätt kort pulserar efter två fel.
6. Fakta: `node verify.cjs` mot handskrivet facit, 0 fel.
7. Ljud: varje fråga, förklaring och återkoppling har mp3; 0 `speechSynthesis`.
8. Kotten-hörnet 80×80 tomt i start-, spel- och slutfas.
9. Kortbild: 1200×900 spelmoment, ingen text pålagd.
