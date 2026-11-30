# Sider på webhjerte.dk

Opdateret: 30. november 2026 (håndværkersiderne genåbnet: håndværkere, VVS, elektriker, tømrer – plus nye sider til maler, murer og blikkenslager; Black Friday fjernet med 301 til /services; forsiden skrevet til håndværkere i Horsens; AI SEO og chatbot er tilvalg). Tidligere: 27. november 2026 (7 nye sæson-guides om jul, nytår og 2027 i bloggen). Tidligere: 25. november 2026 (SEO-gennemgang ud fra Search Console: /webdesign-horsens genåbnet, nye titler, flere interne links).
Tidligere opdatering: 16. november 2026 (aften). Branchesider, 'hjemmeside til virksomhed' og /hjemmeside-pris er fjernet med 301 til /services. Indholdssider viser nu hele deres tekst og FAQ (se `components/seo/ServiceLayout.jsx`), og SEO-titler/ekstra afsnit ligger i `data/content/extra.js`. Alle sider findes stadig i koden. De skjulte sider er **ikke** slettet –
de returnerer bare 404, er fjernet fra menu, footer, interne links, sitemap og `llms.txt`.

## Sådan skjuler / viser du sider

Alt styres ét sted: `src/app/data/hidden.js`.

| Hvad du vil | Gør dette |
| --- | --- |
| Vise alle skjulte sider på en preview | Sæt miljøvariablen `NEXT_PUBLIC_SHOW_HIDDEN_PAGES=1` i Vercel (Preview) og deploy igen |
| Vise én side for altid | Fjern dens slug fra listen i `hidden.js` |
| Skjule en ny side | Tilføj dens slug i den rigtige liste (`ai`, `local` eller `business`) |

Links til skjulte sider fjernes automatisk fra menu, footer og indhold (teksten bevares).

---

## Synlige sider (live nu)

### Hovedsider
| Side | URL |
| --- | --- |
| Forside | `/` |
| Services | `/services` |
| Portefølje | `/portefolje` |
| Om mig | `/om-mig` |
| Kontakt | `/kontakt` |
| Partnerskab | `/partner` |

### Hjemmesider og ydelser
| Side | URL |
| --- | --- |
| WordPress-hjemmeside | `/wordpress-hjemmeside` |
| Skræddersyede hjemmesider | `/skraeddersyede-hjemmesider` |
| Webshop | `/webshop-hjemmeside` |
| Shopify | `/shopify-hjemmeside` |
| Alle typer hjemmesider (platforme) | `/alle-typer-hjemmesider` |
| Hosting og vedligeholdelse | `/hosting-og-vedligeholdelse` |
| Ny professionel hjemmeside (ikke i sitemap) | `/ny-professionel-hjemmeside` |

### Håndværkere (genåbnet 30. nov. 2026 – ChatGPT henviste allerede til /hjemmeside-til-vvs)
Hver side har egne tekster, ydelser og FAQ, og et "Det får du"-afsnit (`data/content/offer.js`) med en ærlig vejledning i, hvilken pakke der passer. Ingen kronebeløb på siderne (priser står kun på /services).
| Side | URL |
| --- | --- |
| Håndværkere (overblik) | `/hjemmeside-til-haandvaerkere` |
| VVS | `/hjemmeside-til-vvs` |
| Elektriker | `/hjemmeside-til-elektriker` |
| Tømrer | `/hjemmeside-til-tomrer` |
| Maler (ny) | `/hjemmeside-til-maler` |
| Murer (ny) | `/hjemmeside-til-murer` |
| Blikkenslager (ny) | `/hjemmeside-til-blikkenslager` |

Nye fag tilføjes i `data/content/tradePages.js` (indhold), `offer.js` (Det får du), `photos.js`, Footer og `scripts/generate-llms.mjs`.

### SEO, AI og region (nyligt genåbnet, hver side med eget design)
| Side | URL |
| --- | --- |
| SEO Horsens | `/seo-horsens` |
| Webbureau Midtjylland | `/webbureau-midtjylland` |
| Webbureau Aarhus (personlig side) | `/webbureau-aarhus` |
| AI SEO | `/ai-seo` |
| AI-chatbot til hjemmeside | `/ai-chatbot-til-hjemmeside` |
| Webbureau Vejle | `/webbureau-vejle` |
| Webdesign Horsens (genåbnet 25. nov. – søgningen "webdesign horsens" lå på position ~6–10) | `/webdesign-horsens` |

### Gratis værktøjer
| Side | URL |
| --- | --- |
| Gratis SEO-tjek | `/gratis-seo-tjek-horsens` |
| Gratis analyse (ikke i sitemap) | `/gratis-analyse` |

### Blog (alle bevaret – udvidet 16. november til ca. 8–10 min. læsning, se data/content/articleExtra.js og articleDeep.js)
| Side | URL |
| --- | --- |
| Blog – oversigt | `/blog` |
| Hvad koster en hjemmeside i 2026? | `/blog/hvad-koster-en-hjemmeside-2026` |
| Hvad koster en hjemmeside om året? | `/blog/hvad-koster-en-hjemmeside-om-aaret` |
| Hvor lang tid tager det at lave en hjemmeside? | `/blog/hvor-lang-tid-tager-det-at-lave-en-hjemmeside` |
| WordPress eller skræddersyet | `/blog/wordpress-eller-skraeddersyet` |
| Vælg webbureau: 10 spørgsmål | `/blog/vaelg-webbureau-10-spoergsmaal` |
| SEO-tjekliste for lokale virksomheder | `/blog/seo-tjekliste-lokale-virksomheder` |
| AI i små virksomheder: 10 eksempler | `/blog/ai-i-smaa-virksomheder-10-eksempler` |
| Sådan bliver du nævnt af ChatGPT og Google AI | `/blog/saadan-bliver-du-nevnt-af-chatgpt-og-google-ai` |
| Webstrategi | `/blog/webstrategi` |
| Bæredygtigt webdesign | `/blog/baeredygtigt-webdesign` |

Sæson: jul, nytår og 2027 (tilføjet 27. november 2026, data i `data/content/articlesSeason.js`, ingen kronebeløb i teksterne):

| Side | URL |
| --- | --- |
| Hjemmeside klar til jul: tjekliste | `/blog/hjemmeside-klar-til-jul-tjekliste` |
| Gavekort og juletilbud | `/blog/gavekort-juletilbud-lokal-virksomhed` |
| Åbningstider i julen (Google, hjemmeside, Facebook) | `/blog/aabningstider-i-julen-google-hjemmeside-facebook` |
| Nytårstjek af hjemmesiden 2027 | `/blog/nytaarstjek-hjemmeside-2027` |
| Hjemmesideplan 2027, kvartal for kvartal | `/blog/hjemmesideplan-2027-kvartal-for-kvartal` |
| Ny hjemmeside i 2027? | `/blog/ny-hjemmeside-i-det-nye-aar` |
| Hjemmeside-trends 2027 for små virksomheder | `/blog/hjemmeside-trends-2027-smaa-virksomheder` |

### Portefølje – cases
`/portefolje/improve-physio`, `/portefolje/pizzaria`, `/portefolje/loenbaeks-koereskole`,
`/portefolje/hireon`, `/portefolje/workout`,
`/portefolje/hesteklub`, `/portefolje/monolit`, `/portefolje/renserv`, `/portefolje/ukraine-hjaelpeprojekt`

### Juridisk
`/privacy`, `/terms`

---

## Skjulte sider (404 indtil de er færdige)

### AI-sider (1)
| Side | URL |
| --- | --- |
| AI-automatisering | `/ai-automatisering-virksomhed` |

### Lokale sider
Ingen – `/webdesign-horsens` er åbnet igen.

---

## Fjernet helt
- `/hjemmeside-til-restauranter`, `-saloner` og `/hjemmeside-til-virksomhed` → 301 til `/services` (håndværkersiderne er åbne igen)
- `/hjemmeside-pris` → 301 til `/services#priser` (priser og pakker står nu på /services)
- `/freelancer-vs-bureau` → omdirigerer til `/om-mig`
- `/ofte-stillede-spoergsmaal` (FAQ) → omdirigerer til `/`
- `/webbureau-jylland` → 301 til `/webbureau-midtjylland`
- `/wordpress-horsens` → 301 til `/wordpress-hjemmeside`
- `/digitalt-bureau-horsens` → 301 til `/`
- `/geo-ai-synlighed` og `/ai-loesninger` → 301 til `/ai-seo`
- `/webstrategi` og `/baeredygtigt-webdesign` → 301 til `/blog/webstrategi` og `/blog/baeredygtigt-webdesign`
