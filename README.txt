AC THEORY – VERSION 16
======================

Alle 155 formler og formelhjælperens funktioner fra v15 er bevaret.
Appen regner ikke resultater ud, men viser relevante formler.
Nyheder: app-ikoner, installationsknap, offline-status og automatisk cacheopdatering.

1. OPDATER GITHUB PAGES (ANBEFALET TIL ANDROID OG WINDOWS)
-------------------------------------------------------
1. Pak ZIP-filen ud. Åbn mappen ac_app_work.
2. Åbn dit repository Skole_AC_Teori på GitHub.
3. Upload alle filerne i ac_app_work til repositoryets rod (ikke selve mappen).
   Erstat de gamle index.html, manifest.json, sw.js og README.txt.
   De tre PNG-ikoner er nye og skal også uploades.
4. Vælg Commit changes. Vent på at GitHub Pages har udgivet ændringerne.
5. Åbn din eksisterende GitHub Pages-adresse med internet.
   Hvis den gamle version vises, luk alle åbne faner/appvinduer og åbn igen.
   På Windows kan du også prøve Ctrl+F5.
6. Kontrollér at AC Theory v16 og “Klar til offlinebrug” står øverst.
   Først derefter bør du teste appen uden net.

2. ANDROID (GOOGLE CHROME)
-------------------------
1. Besøg din opdaterede GitHub Pages-adresse online i Chrome.
2. Vent på “Klar til offlinebrug”.
3. Tryk Installér app i appen. Accepter browserens bekræftelse.
   Hvis knappen i stedet viser vejledning, brug Chromes menu (⋮) og vælg
   Installér app eller Føj til startskærm, hvis den tilbydes.
4. Luk Chrome, slå flytilstand til og åbn AC Theory fra startskærmen.
5. Prøv at vælge U og I som kendte værdier og Z som mål.
   Formlen Z = U / I skal være tilgængelig. Prøv også formeloversigtens søgning.
   Slå flytilstand fra igen efter testen.

3. WINDOWS (EDGE ELLER CHROME)
-----------------------------
1. Åbn den samme GitHub Pages-adresse online og vent på offline-status.
2. Tryk Installér app, eller brug browserens installationsikon/menu.
3. Åbn appen fra Start-menuen eller den genvej, din browser opretter.
4. Afbryd internettet og prøv formler og søgning.

Alternativ helt uden internet på Windows:
Behold den udpakkede mappe med alle filer. Dobbeltklik på index.html.
Den åbnes i din browser og fungerer lokalt uden installation eller internet.
Denne lokale udgave modtager ikke automatiske opdateringer; download en ny ZIP
og erstat filerne, når du ønsker en opdatering.

4. OFFLINE OG OPDATERINGER
--------------------------
PWA'en skal åbnes online mindst én gang, så alle nødvendige filer gemmes
lokalt. Når status viser “Klar til offlinebrug”, skal formlerne kunne bruges
uden internet. Browseren kan dog fjerne offlinecache, fx hvis du rydder
webstedsdata eller den mangler lagerplads. Åbn appen online igen i så fald.
Appen kontrollerer opdateringer ved genåbning, når fanen bliver synlig, når
nettet vender tilbage, og cirka hvert minut mens den kører online.
En fuld ny version hentes før den aktiveres. Appen genindlæses derefter
automatisk og forsøger at bevare kendte værdier, mål og filtre gennem
genindlæsningen. Hvis hentning mislykkes, bevares den tidligere komplette cache.
Den første overgang fra v15 kan kræve en manuel genåbning.

Til fremtidige appversioner: Opdatér VERSION i sw.js ved hver ny udgivelse,
så der hentes en ny komplet offlinecache, og upload alle nye/ændrede filer
samlet som ét commit. De tre ikoner understøtter både almindelige og maskable
appikoner. Den automatiske opdatering gælder PWA-versionen, ikke lokale filer.

5. TEST AF DENNE LEVERANCE
--------------------------
- Sammenlignet med v15: alle 155 formler og den oprindelige JavaScript-logik er uændret.
- JavaScript-syntaks, manifest, ikonmål og ZIP-integritet er kontrolleret.
- Service worker-logikken er afprøvet i et simuleret cache- og netværksmiljø:
  offlineopslag, mislykket opdatering, vellykket versionsskift og isoleret cache.
- Den lokale testbrowser kunne ikke starte i udviklingsmiljøet. Derfor er den
  faktiske browserinstallationsdialog, cache i en rigtig browser og installation
  på fysiske Android-/Windows-enheder ikke verificeret. Test som beskrevet ovenfor.
- Ingen ændringer er foretaget på dit GitHub-repository.

FAGLIGT
-------
Appen er et opslagsværktøj. Kontrollér altid formlernes forudsætninger og fortegn
for den konkrete opgave. Version 16 ændrer ikke formlerne fra v15.
