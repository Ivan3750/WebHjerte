// Branchesider til maler, murer og blikkenslager.
// Hver side er skrevet ud fra, hvordan netop dét fags kunder søger og vælger – ikke kopieret fra de andre.
// Ingen kronebeløb i teksterne (priser står kun på /services), og ingen løfter, som en håndværker ikke selv kan holde.

import { rel } from "./niches.js";

export const tradePages = [
  /* ─────────────────────────── Maler ─────────────────────────── */
  {
    slug: "hjemmeside-til-maler",
    type: "service",
    title: "Hjemmeside til maler i Horsens | WebHjerte",
    description:
      "Hjemmeside til malerfirmaer: vis før/efter, gør tilbuddet let at forstå og bliv fundet, når kunderne skal have malet. Praktiske råd til malere.",
    keywords: ["hjemmeside maler", "malerfirma hjemmeside", "maler hjemmeside Horsens", "webdesign maler", "hjemmeside til malerfirma"],
    name: "Hjemmeside til maler",
    serviceType: "Webdesign",
    eyebrow: "Til malere",
    h1: "Hjemmeside til maler i Horsens – vis forskellen, før kunden ringer",
    intro:
      "En maler sælger noget, kunden kan se: en væg, der var gul af nikotin, og nu er hvid. Alligevel har mange malersider kun ét billede af en rulle og en tekst om kvalitet i detaljen. Din side skal vise forskellen og gøre det let at bede om et tilbud.",
    summary:
      "En malerside vinder på før/efter-billeder, et tilbud der er til at forstå og tydelige ydelser: indvendigt, udvendigt, lofter, træværk og spartling. Skriv, hvad en pris normalt dækker (afdækning, spartling, antal strøg), og lad kunden sende billeder og mål, så du kan give et realistisk overslag uden først at køre ud.",
    facts: [
      { num: "Før / efter", label: "Det stærkeste bevis, en maler har" },
      { num: "Tilbud på billeder", label: "Mål og fotos i stedet for en ekstra køretur" },
      { num: "48 timer", label: "Til første designudkast" },
    ],
    sections: [
      {
        h2: "Kunden køber en forskel – ikke en rulle maling",
        paragraphs: [
          "De fleste søger efter en maler, lige efter de har besluttet sig: huset skal males før salg, lejligheden efter en fraflytning, træværket inden vinteren. De sammenligner pris, men først og fremmest sammenligner de, hvem de tror efterlader et pænt resultat og rydder op efter sig.",
          "Derfor skal en malerside hurtigt svare på tre ting: hvad du maler (indvendigt, udvendigt, lofter, træværk, facader), hvor du kommer, og hvordan det ser ud, når du er færdig.",
        ],
        callout: {
          tone: "tip",
          title: "Start med et billede",
          text: "Vis ét rum eller én facade som før og efter øverst på forsiden. Det forklarer hurtigere end en side om kvalitet, hvad du kan.",
        },
      },
      {
        h2: "De opgaver, kunderne søger på",
        cards: [
          { title: "Indvendig maling", text: "Stuer, soveværelser og lofter. Fortæl, om du spartler, afdækker og flytter småting, så kunden ved, hvad der er med." },
          { title: "Udvendig maling og træværk", text: "Facader, vinduer og stakit afhænger af vejret. Skriv, hvornår du tager imod nye opgaver, så kunden ikke venter forgæves." },
          { title: "Fraflytning og udlejning", text: "Udlejere og ejerforeninger vil have en fast kontakt og en klar tidsplan. Skriv, hvor hurtigt du kan starte, og hvor lang tid en lejlighed typisk tager." },
          { title: "Spartling, tapet og finish", text: "Filt, kalkmaling og tapetsering er opgaver, kunderne gerne vil have vist. Et par gode billeder sælger mere end en lang forklaring." },
          { title: "Erhverv", text: "Kontorer og butikker skal ofte males uden for åbningstid. Nævn det, hvis du kan arbejde om aftenen eller i weekenden." },
        ],
      },
      {
        h2: "Gør tilbuddet let at forstå",
        bullets: [
          "Skriv, hvad en pris normalt dækker: afdækning, spartling, grunding og antal strøg",
          "Lad kunden sende tre billeder og rummets mål i formularen, så du kan give et første overslag uden besigtigelse",
          "Forklar, hvordan du håndterer møbler, støv og oprydning – det er det, folk frygter mest",
          "Skriv, om du tilbyder fast pris eller regning efter tid, og hvornår kunden får tilbuddet",
          "Nævn de malingstyper, du bruger, hvis det betyder noget for kunden, fx allergivenlig maling",
        ],
        callout: {
          tone: "warning",
          title: "Pas på",
          text: "Skriv ikke 'altid billigst' eller 'færdig på én dag'. Løfter, du ikke kan holde, rammer dig i anmeldelserne, og dem læser de lokale kunder.",
        },
      },
      {
        h2: "Bliv fundet, når kunderne skal have malet",
        paragraphs: [
          "Søgningerne følger årstiderne: udvendig maling og træværk om foråret og sommeren, indvendigt arbejde om efteråret og vinteren og fraflytninger hele året. En side pr. hovedydelse og en Google Virksomhedsprofil med billeder gør dig synlig i begge sæsoner.",
        ],
        cards: [
          { title: "Søgeord, der skal dækkes", text: "Maler + by, malerfirma, udvendig maling og maler til lejlighed – hver med sin egen overskrift og tekst." },
          { title: "Google Virksomhedsprofil", text: "Kategorien 'Maler', billeder af færdige opgaver og svar på alle anmeldelser, også de kritiske." },
          { title: "Anmeldelser", text: "Bed om en anmeldelse, når kunden lige har set resultatet, ikke måneder senere." },
        ],
        cta: { href: "/seo-horsens", label: "Læs om lokal SEO i Horsens" },
      },
    ],
    faqs: [
      {
        q: "Hvad skal en malers hjemmeside indeholde?",
        a: "Dine ydelser, dit arbejdsområde, før/efter-billeder, en forklaring på, hvad et tilbud dækker, anmeldelser og en formular, hvor kunden kan sende billeder og mål.",
      },
      {
        q: "Hvordan viser jeg kvalitet, hvis jeg ikke har professionelle fotos?",
        a: "Tag billeder med telefonen i dagslys, fra samme vinkel før og efter. Ægte billeder af rigtige rum virker bedre end stockfotos, og jeg hjælper med at beskære og placere dem, så de kommer til deres ret.",
      },
      {
        q: "Kan kunderne få et prisoverslag via hjemmesiden?",
        a: "Ja, kunden sender billeder og mål, og du svarer med et overslag. Den endelige pris afhænger af en besigtigelse, men en formular med billeder sparer begge parter mange opkald.",
      },
      {
        q: "Skal jeg have én side eller flere?",
        a: "Har du få ydelser og vil mest have telefonen til at ringe, kan en enkelt side være nok. Vil du findes på flere søgninger og vise mange projekter, er en hjemmeside med 3–5 sider en bedre start. Det finder vi ud af i første samtale.",
      },
      {
        q: "Hvad hvis jeg både tager private og erhvervskunder?",
        a: "Så får de to grupper hver deres korte afsnit og hver deres formular. Private vil se resultatet, erhverv vil vide, om du kan holde en tidsplan.",
      },
    ],
    related: [rel.haandvaerkere, rel.tomrer, rel.seo],
  },

  /* ─────────────────────────── Murer ─────────────────────────── */
  {
    slug: "hjemmeside-til-murer",
    type: "service",
    title: "Hjemmeside til murer i Horsens | WebHjerte",
    description:
      "Hjemmeside til murere: vis fliser, puds og tilbygninger, forklar forløbet og bliv valgt af både private kunder og entreprenører. Praktiske råd.",
    keywords: ["hjemmeside murer", "murer hjemmeside Horsens", "murerfirma hjemmeside", "webdesign murer", "hjemmeside til murerfirma"],
    name: "Hjemmeside til murer",
    serviceType: "Webdesign",
    eyebrow: "Til murere",
    h1: "Hjemmeside til murer i Horsens – vis det solide arbejde",
    intro:
      "Murerarbejde bliver stående i årtier, og kunderne ved det. De leder ikke efter den hurtigste, men efter den, der gør det ordentligt og kan vise det. Din hjemmeside er derfor en dokumentation: færdige opgaver, hvordan du arbejder, og hvem der står bag.",
    summary:
      "En murerside skal vise to ting: hvad du har bygget, og at man kan regne med dig. Vis færdige opgaver med korte tekster om løsningen, skriv ærligt om tidsplan og samarbejde med andre fag, og gør det let for både husejere og entreprenører at kontakte dig med en beskrivelse af opgaven.",
    facts: [
      { num: "Dokumentation", label: "Færdige opgaver slår løfter" },
      { num: "2 slags kunder", label: "Husejere og entreprenører" },
      { num: "48 timer", label: "Til første designudkast" },
    ],
    sections: [
      {
        h2: "To kundetyper med hver deres spørgsmål",
        paragraphs: [
          "Husejeren spørger, om du kan lave badeværelset eller tilbygningen, hvor længe det tager, og om der bliver meget rod. Entreprenøren eller tømreren spørger, om du kommer til tiden, og om du kan passe ind i en tidsplan med de andre fag.",
          "Siden bør tale til begge uden at blive uoverskuelig. En enkel løsning er to korte indgange øverst, 'Til dit hjem' og 'Til byggeprojekter', som hver fører til de relevante opgaver og en formular.",
        ],
        callout: {
          tone: "tip",
          title: "Skriv, hvilke opgaver du tager",
          text: "Nævn, hvilke størrelser opgaver du siger ja til. Det sparer begge sider for opkald, der aldrig ender i et projekt.",
        },
      },
      {
        h2: "Opgaver, der får folk til at ringe",
        cards: [
          { title: "Fliser og vådrum", text: "Badeværelser og køkkener er blandt de mest almindelige murersøgninger. Vis fugerne, detaljerne og overgangene til gulv og væg." },
          { title: "Puds, kalk og facader", text: "Her skal kunden kunne se udtrykket. Fotos i forskelligt lys og en kort tekst om metode og materialer er nok." },
          { title: "Tilbygninger og nybyg", text: "Lange forløb. Forklar, hvornår i processen du kommer ind, og hvad der skal være klar fra de andre fag." },
          { title: "Reparation og renovering", text: "Revner, sokkel, skorsten og gammelt murværk. Kunden ved ofte ikke, hvad problemet hedder, så beskriv symptomerne, som de selv ville gøre det." },
        ],
      },
      {
        h2: "Gør forløbet synligt: tid, rod og samarbejde",
        bullets: [
          "Skriv, hvordan et typisk forløb ser ud: besigtigelse, tilbud, opstart og aflevering",
          "Vær ærlig om tørretider og vejr, så kunden ikke regner med, at alt er færdigt på en uge",
          "Forklar, hvordan du arbejder sammen med VVS og elektriker, og hvem kunden skal tale med undervejs",
          "Beskriv, hvordan du beskytter kundens gulve og håndterer byggeaffald",
          "Nævn forsikring og garanti, hvis du har det",
        ],
        callout: {
          tone: "warning",
          title: "Undgå opremsninger",
          text: "'Alt murerarbejde' fortæller ikke kunden, om du laver netop deres opgave. Skriv de konkrete opgaver, du faktisk tager.",
        },
      },
      {
        h2: "Fundet lokalt, også når kunden ikke bruger faget",
        paragraphs: [
          "Mange søger ikke på murer, men på nyt badeværelse, revner i facaden eller ny skorsten. Siden bør derfor nævne både faget og kundens egne ord.",
        ],
        cards: [
          { title: "Faget og kundens ord", text: "Skriv både 'murer' og 'fliser til badeværelse'. Det er to forskellige søgninger, og de skal ikke have samme tekst." },
          { title: "Google Virksomhedsprofil", text: "Vælg de rigtige kategorier, læg billeder af færdige opgaver op løbende, og svar på anmeldelser." },
          { title: "Henvisninger fra andre fag", text: "Tømrere, VVS og elektrikere anbefaler ofte en murer, de har arbejdet sammen med. Et link til dem og fra dem hjælper både kunder og Google." },
        ],
        cta: { href: "/seo-horsens", label: "Læs om lokal SEO i Horsens" },
      },
    ],
    faqs: [
      {
        q: "Hvad skal en murers hjemmeside indeholde?",
        a: "Dine konkrete opgaver, billeder af færdigt arbejde, en forklaring på forløbet, dit arbejdsområde, anmeldelser og en formular, hvor man kan beskrive opgaven. Skal du også have entreprenører som kunder, så en kort side til dem.",
      },
      {
        q: "Hvordan viser jeg murerarbejde, som er svært at fotografere?",
        a: "Tag billeder i dagslys og tæt på fuger og kanter. Vis også, hvad der sker, før fliserne kommer op eller pudsen sættes på. Det er det, kunden ikke kan se bagefter.",
      },
      {
        q: "Kan siden bruges til at få opgaver fra entreprenører?",
        a: "Ja, hvis den fortæller, hvilke opgaver og størrelser du tager, hvornår du kan starte, og hvordan man får fat i dig. Entreprenører læser hurtigt og vil se, at du er til at samarbejde med.",
      },
      {
        q: "Hvor mange sider har en murer brug for?",
        a: "Det afhænger af, hvor mange slags opgaver du vil findes på. Få opgaver og primært henvisninger passer til en enkelt side. Flere opgavetyper med billeder til hver passer bedre til en hjemmeside med 3–8 sider. Det aftaler vi i første samtale.",
      },
      {
        q: "Skal jeg skrive priser på siden?",
        a: "Du behøver ikke lægge dig fast på en pris pr. kvadratmeter. Forklar i stedet, hvad der påvirker prisen: underlag, adgang og materialer. Så forstår kunden dit tilbud, når det kommer.",
      },
    ],
    related: [rel.haandvaerkere, rel.tomrer, rel.seo],
  },

  /* ─────────────────────────── Blikkenslager ─────────────────────────── */
  {
    slug: "hjemmeside-til-blikkenslager",
    type: "service",
    title: "Hjemmeside til blikkenslager i Horsens | WebHjerte",
    description:
      "Hjemmeside til blikkenslagere: gør det klart, hvad du laver ved tag og tagrender, få akutte henvendelser efter storm og vis dit arbejde. Praktiske råd.",
    keywords: ["hjemmeside blikkenslager", "blikkenslager hjemmeside Horsens", "tagrender hjemmeside", "webdesign blikkenslager", "hjemmeside til blikkenslagerfirma"],
    name: "Hjemmeside til blikkenslager",
    serviceType: "Webdesign",
    eyebrow: "Til blikkenslagere",
    h1: "Hjemmeside til blikkenslager i Horsens – tag, tagrender og akut hjælp",
    intro:
      "Mange ved, at tagrenden drypper eller taget skal tjekkes, men ikke at det er en blikkenslager, de skal søge efter. Din hjemmeside skal derfor først oversætte, hvad du løser, i kundens egne ord, og derefter gøre det let at kontakte dig, især når det regner ind.",
    summary:
      "En blikkenslagerside skal forklare faget i kundens sprog (tagrender, nedløb, inddækninger, tagdækning, zink og kobber), have en tydelig vej for akutte henvendelser efter storm og lækager og vise arbejde på højden med rigtige billeder. Skriv også, hvad du ikke laver, så kunder, der leder efter en VVS'er, ikke ringer forgæves.",
    facts: [
      { num: "Faget oversat", label: "Kunden søger på problemet, ikke på titlen" },
      { num: "Akut + planlagt", label: "Storm og lækage, tagrenovering og vedligehold" },
      { num: "48 timer", label: "Til første designudkast" },
    ],
    sections: [
      {
        h2: "Kunden søger på problemet, ikke på faget",
        paragraphs: [
          "'Tagrenden drypper', 'vand ved skorstenen', 'nedløbet er knækket': det er ordene, kunderne bruger. Titlen blikkenslager kender mange kun fra en regning. Siden skal derfor starte i problemet og først bagefter nævne, hvad du hedder.",
          "Her opstår også forvekslingen med VVS. En enkelt tydelig linje om, hvad du laver, og hvad du ikke laver, fx at du ikke udfører vandinstallationer inde i huset, sparer begge parter opkald, der ikke bliver til noget.",
        ],
        callout: {
          tone: "tip",
          title: "Brug problemerne som overskrifter",
          text: "Skriv de tre-fire problemer, du oftest rykker ud til, som overskrifter øverst på forsiden. Så kan kunden genkende sit eget og trykke på knappen.",
        },
      },
      {
        h2: "Opgaver, kunderne leder efter",
        cards: [
          { title: "Tagrender og nedløb", text: "Udskiftning, reparation og rensning. Fortæl, hvilke materialer du arbejder i, og vis zink og kobber på rigtige huse." },
          { title: "Tagdækning og inddækninger", text: "Skorsten, ovenlys og kviste er de steder, der oftest er utætte. Vis detaljen, ikke kun hele taget." },
          { title: "Akutte lækager og stormskader", text: "Her tæller et synligt nummer, dit område og en ærlig forklaring på, hvad du kan nå samme dag, og hvad der kræver et besøg." },
          { title: "Skadesager", text: "Hvis du tager skadesager, så skriv det og forklar, hvordan du dokumenterer skaden med billeder og en beskrivelse, som kunden kan sende videre til sit forsikringsselskab." },
        ],
      },
      {
        h2: "Gør det let at ringe, når det regner ind",
        bullets: [
          "Et telefonnummer, der kan trykkes på, øverst på hver side",
          "Skriv, hvilke områder du dækker, og hvor hurtigt du typisk kan komme, men kun hvis det er sandt",
          "En kort formular med plads til et billede af skaden, gerne taget fra jorden",
          "En kort tekst om, hvad kunden kan gøre indtil da, fx flytte ting væk fra vandet",
          "Åbningstider og hvad der gælder uden for dem",
        ],
        callout: {
          tone: "warning",
          title: "Lov kun, hvad du kan holde",
          text: "Efter en storm ringer alle på samme tid. En side, der lover samme dag, men ikke kan levere, giver dårlige anmeldelser. Skriv hellere, at du tager henvendelser i den rækkefølge, de kommer.",
        },
      },
      {
        h2: "Synlig i efteråret og efter storm",
        paragraphs: [
          "Søgningerne på tagrender stiger, når bladene falder, og efter hver storm. Er din side og din Google Virksomhedsprofil opdateret inden da, er det dig, kunderne finder.",
        ],
        cards: [
          { title: "Sæsonens side", text: "Skriv en side eller et afsnit om tagrender og efterårsrens, og opdater det, inden sæsonen starter." },
          { title: "Før og efter fra højden", text: "Billeder fra taget viser, hvad kunden ikke selv kan se fra jorden. Drone er ikke nødvendigt, en telefon og en stige er nok." },
          { title: "Google Virksomhedsprofil", text: "Kategori, område og åbningstider. Opdater profilen efter storm, så kunderne kan se, at du er klar." },
          { title: "Anmeldelser", text: "Bed om en anmeldelse, når regnen igen løber, hvor den skal. Det er øjeblikket, hvor kunden er mest tilfreds." },
        ],
        cta: { href: "/seo-horsens", label: "Læs om lokal SEO i Horsens" },
      },
    ],
    faqs: [
      {
        q: "Hvad er forskellen på blikkenslager og VVS på en hjemmeside?",
        a: "Kunderne blander ofte de to fag. Skriv derfor tydeligt, hvad du laver (tag, tagrender, inddækninger) og hvad du ikke laver, så kunder med rør og vand indendørs ikke ringer til dig forgæves.",
      },
      {
        q: "Hvad skal en blikkenslagers hjemmeside indeholde?",
        a: "Problemerne i kundens ord, dine opgaver, billeder af færdigt arbejde, dit område, en synlig akut-vej og anmeldelser. Dokumentation og forsikring, hvis du har det.",
      },
      {
        q: "Kan siden håndtere mange henvendelser efter en storm?",
        a: "Ja. En kort formular med billede gør, at kunden selv beskriver skaden, og du kan prioritere. Du kan også skrive øverst, at du tager henvendelser i rækkefølge, og hvornår kunden kan forvente svar.",
      },
      {
        q: "Hvor mange sider har en blikkenslager brug for?",
        a: "Vil du mest have telefonen til at ringe efter storm og lækager, kan en enkelt side klare det. Vil du også findes på tagrender, tagdækning og renovering, er en hjemmeside med 3–5 sider en bedre start. Det aftaler vi i første samtale.",
      },
      {
        q: "Hvordan viser jeg arbejde på højden?",
        a: "Tag billeder fra stigen eller fra jorden med zoom, og vis før og efter fra samme sted. Skriv kort, hvad der var galt, og hvad du gjorde. Det er nok til at skabe tillid.",
      },
    ],
    related: [rel.haandvaerkere, rel.vvs, rel.seo],
  },
];
