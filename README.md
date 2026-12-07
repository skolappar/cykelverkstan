# Cykelverkstan

Skolapp för teknik åk 4–6: cykelns delar och hur de samverkar.
Statisk sida i `public/`, ingen byggkedja.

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
