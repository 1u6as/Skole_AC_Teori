AC THEORY – VERSION 8

NYT I VERSION 8
- Tilføjet belastningsmodstand R_L samt formler for spænding og strøm gennem belastningen.
- Tilføjet samlet spænding U_total og samlet strøm I_total ud fra samlet impedans.
- Tilføjet emnet Blandede forbindelser med serie- og parallelkobling af delkredsløb.
- Tilføjet mulighed i Formelhjælperen for at vise eller skjule formler, hvor der mangler værdier. Funktionen er slået til som standard.
- Opdateret service worker-cache til v8.

APPENS FUNKTIONER
- Formeloversigt og formelhjælper på dansk.
- Vælg formelniveau: Kun grundlæggende eller Grundlæggende + avanceret.
- Vælg selv, om trefaset vekselstrøm og avanceret elektroteknik skal medtages.
- Formelfinderen kan følge flere trin: Når en formel kan finde en ny størrelse, kan den størrelse bruges som kendt i næste trin. Appen beregner ikke talværdier.
- Søgning og filtrering efter emne.
- PWA, så appen kan installeres på Android og computer via HTTPS.

INSTALLATION / OPDATERING PÅ GITHUB PAGES
1. Pak ZIP-filen ud.
2. Upload index.html, manifest.json, sw.js og README.txt til roden af dit repository.
3. Erstat de gamle filer og commit ændringerne til den branch, GitHub Pages udgiver fra (typisk main / root).
4. Vent på GitHub Pages-deploy.
5. Genindlæs siden. Hvis en gammel version stadig vises, luk appen helt og åbn den igen. Service Worker-cache er opdateret til v8.

VIGTIGT
- Appen er et opslagsværktøj og regner ikke automatisk.
- For blandede AC-kredsløb skal impedanser behandles som komplekse størrelser/fasorer, når fasevinkler har betydning. Formlerne for serie- og parallelblokke gælder for to delimpedanser, der allerede er reduceret til ækvivalente impedanser.
- Formlerne for belastningsmodstand gælder en ohmsk belastning.
- Trefaseformlerne forudsætter balanceret belastning, medmindre andet er angivet.
- RMS/spidsværdi-formlerne gælder sinusformede signaler.
- Transformatorformlerne er idealiserede og ser bort fra tab.
- Filterformlerne gælder de angivne standardkoblinger.
- Formeloversigten er omfattende, men kan ikke indeholde enhver specialformel for alle mulige kredsløb og standarder. Kontrollér altid antagelser, enheder og fortegn i opgaven.


Version 10: Invers trigonometrisk notation vises som cos⁻¹, sin⁻¹ og tan⁻¹ i stedet for arccos, arcsin og arctan. Version 9: Ohms lov i AC er rettet til U = I · Z, I = U / Z og Z = U / I. De vigtigste størrelser U, I, Z, f og L står først i listen over kendte værdier.

Version 11: Added selectable multiple target quantities and a switch between showing what can be calculated and which values are still needed. The previous “show formulas with missing values” checkbox has been removed.
\nVersion 12: Kendte værdier kan foldes sammen for at spare plads. I visningen “Hvad kan jeg udregne?” skjules mål-vælgeren helt, og alle brugbare formler vises. En enkelt knap skifter mellem visningerne. Mål-vælgeren vises kun i “Hvad mangler jeg for at finde noget?”.\n

Version 13:
- Rettet gentagne formler i visningen 'Hvad kan jeg udregne?'.
- Identiske ligninger med samme mål vises nu kun én gang.
- Cacheversion opdateret til v13.

Version 14: Kendte værdier skjules i mål-vælgeren og fjernes fra valgte mål.

Version 15: Combined guide, collapsible targets, direct formulas first.
