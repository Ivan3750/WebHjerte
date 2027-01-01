// Guide om sikkerhed på hjemmesider. Ingen kronebeløb, ingen opdigtede tal og ingen garantier.
export const securityArticles = [
  {
    published: "2027-01-01",
    updated: "2027-01-01",
    slug: "hjemmeside-sikkerhed-for-smaa-virksomheder",
    title: "Hjemmeside sikkerhed: 10 ting du skal tjekke | WebHjerte",
    description:
      "Sådan sikrer en lille virksomhed sin hjemmeside mod hacking: opdateringer, adgangskoder, totrinsgodkendelse, backup, e-mail og hvad du gør, hvis det går galt.",
    keywords: ["hjemmeside sikkerhed", "hacket hjemmeside", "wordpress sikkerhed", "sikker hjemmeside virksomhed", "backup hjemmeside", "totrinsgodkendelse"],
    name: "Sikkerhed på din hjemmeside",
    category: "Guides",
    h1: "Sikkerhed på din hjemmeside: 10 ting, en lille virksomhed skal have styr på",
    intro:
      "Man behøver ikke være en stor virksomhed for at blive ramt. Meget hacking er automatiseret og leder efter gamle systemer og svage adgangskoder, uanset hvem der ejer siden. Her er det vigtigste, du kan gøre.",
    summary:
      "De fleste problemer kan forebygges med få faste vaner: hold system og plugins opdateret, brug en unik adgangskode og totrinsgodkendelse, og tag automatisk backup, som du har prøvet at gendanne. Fjern gamle brugere og plugins, og beskyt også dit domæne og din e-mail.",
    readMinutes: 6,
    sections: [
      {
        h2: "Hvorfor en lille hjemmeside også bliver angrebet",
        paragraphs: [
          "Mange tænker: “Hvem skulle dog være interesseret i min lille side?” Men den, der angriber, har sjældent valgt dig. Programmer gennemsøger nettet efter kendte huller og prøver adgangskoder af på tusindvis af sider ad gangen.",
          "Konsekvensen kan være, at siden viser fremmed reklame, sender besøgende videre til svindelsider, bruges til at sende spam eller bliver markeret som farlig i browseren. Så mister du både henvendelser og tillid.",
        ],
      },
      {
        h2: "10 ting at tjekke",
        paragraphs: ["Start oppefra. De første tre betyder mest."],
        subs: [
          { h3: "1. Opdateringer", paragraphs: ["Kører du WordPress eller et andet system, så opdatér selve systemet, temaet og alle plugins løbende. En opdatering lukker ofte et hul, som allerede er offentligt kendt. Tag en backup først."] },
          { h3: "2. Unikke adgangskoder og totrinsgodkendelse", paragraphs: ["Brug en lang, unik adgangskode til hvert login, og gem dem i en adgangskodemanager. Slå totrinsgodkendelse til på hjemmesidens admin, hosting, domæne og e-mail."] },
          { h3: "3. Automatisk backup, du har testet", paragraphs: ["Tag backup automatisk, og opbevar en kopi et andet sted end på samme server. Prøv at gendanne den mindst én gang. En backup, der ikke kan gendannes, hjælper ikke."] },
          { h3: "4. Kun de plugins, du bruger", paragraphs: ["Slet plugins og temaer, du ikke bruger. Det er ikke nok at deaktivere dem. Vælg plugins, der stadig bliver vedligeholdt."] },
          { h3: "5. Kun de brugere, der skal være der", paragraphs: ["Fjern tidligere medarbejdere og gamle leverandører. Giv kun administratorrettigheder til dem, der har brug for det, og del ikke ét fælles login."] },
          { h3: "6. HTTPS på hele siden", paragraphs: ["Adressen skal starte med https, og certifikatet skal forny sig selv. Det beskytter det, besøgende skriver i dine formularer, på vej til serveren."] },
          { h3: "7. Beskyt formularer og login", paragraphs: ["Brug spamfilter på kontaktformularen, og begræns antallet af loginforsøg. Bed kun om de oplysninger, du faktisk skal bruge."] },
          { h3: "8. Domæne og fornyelse", paragraphs: ["Sørg for, at domænet står i dit navn, at automatisk fornyelse er slået til, og at betalingskortet virker. Vær kritisk over for uventede fakturaer om domæner, og betal kun til din egen udbyder."] },
          { h3: "9. E-mail: SPF, DKIM og DMARC", paragraphs: ["Det er tre indstillinger på dit domæne, der gør det sværere for andre at sende mails, som ser ud til at komme fra dig. Din udbyder eller udvikler kan sætte dem op."] },
          { h3: "10. Ved, hvem du ringer til", paragraphs: ["Skriv ned, hvor siden er hostet, hvor domænet ligger, og hvem der har adgang. Når noget går galt, er det den liste, du mangler."] },
        ],
      },
      {
        h2: "Tegn på, at siden er hacket",
        bullets: [
          "Siden sender dig videre til en fremmed adresse, måske kun på mobil",
          "Der er tekster, links eller brugere, du ikke kender",
          "Browseren eller Google advarer mod siden",
          "Din udbyder melder om spam fra din konto",
          "Siden er pludselig meget langsom uden forklaring",
        ],
      },
      {
        h2: "Hvis det er sket: gør sådan",
        steps: [
          { title: "Begræns skaden", text: "Bed din udbyder om hjælp, eller sæt siden midlertidigt ud af drift." },
          { title: "Skift adgangskoder", text: "Hosting, admin, database, domæne og e-mail, fra en enhed, du stoler på." },
          { title: "Find hullet og gendan", text: "Gendan fra en backup fra før angrebet, og opdatér alt, før siden går live igen. Ellers kan det ske igen." },
          { title: "Vurder persondata", text: "Kan persondata være berørt, skal bruddet som udgangspunkt anmeldes til Datatilsynet inden for 72 timer, medmindre det sandsynligvis ikke indebærer en risiko for de berørte. Det sker via virk.dk." },
        ],
        callout: {
          tone: "warning",
          title: "Er du i tvivl?",
          text: "Læs vejledningerne på sikkerdigital.dk og hos Datatilsynet. Artiklen her er en praktisk oversigt, ikke juridisk rådgivning.",
        },
      },
      {
        h2: "Sådan kan jeg hjælpe dig",
        paragraphs: [
          "Ingen kan love, at en hjemmeside aldrig bliver angrebet. Men faste opdateringer, backup og overvågning gør risikoen mindre og oprydningen hurtigere. Det kan jeg tage mig af, så du ikke skal huske det.",
        ],
        subs: [
          {
            h3: "Vedligeholdelse Basis",
            paragraphs: ["Siden kører sikkert og hurtigt. Du får hosting og SSL-certifikat, daglig backup, opdateringer og sikkerhed, overvågning af oppetid og fornyelse af domænet."],
          },
          {
            h3: "Vedligeholdelse Standard",
            paragraphs: ["Til dig, der løbende retter tekster. Du får alt i Basis, op til 30 minutters ændringer om måneden, en månedlig statusrapport og svar inden for 1 hverdag."],
          },
          {
            h3: "Vedligeholdelse Pro",
            paragraphs: ["Til dig, der også vil vokse på Google. Du får alt i Standard, op til 2 timers ændringer om måneden, SEO-rapport fra Search Console, indsamling af Google-anmeldelser og opdatering af din Google Business Profile."],
            cta: { href: "/hosting-og-vedligeholdelse", label: "Se vedligeholdelse" },
          },
          {
            h3: "Ny hjemmeside, webshop og SEO",
            paragraphs: [
              "Er siden så gammel, at den ikke længere kan opdateres forsvarligt, bygger jeg en ny: hjemmeside, WordPress eller webshop til fast pris. Jeg hjælper også med at blive fundet på Google.",
            ],
            cta: { href: "/services", label: "Se alle ydelser" },
          },
        ],
      },
    ],
    faqs: [
      { q: "Kan en lille hjemmeside virkelig blive hacket?", a: "Ja. Mange angreb er automatiske og leder efter kendte huller og svage adgangskoder, uanset virksomhedens størrelse." },
      { q: "Er HTTPS nok til at gøre siden sikker?", a: "Nej. HTTPS beskytter data på vej mellem besøgende og server, men ikke mod gamle plugins eller svage adgangskoder." },
      { q: "Hvor tit skal jeg tage backup?", a: "Det afhænger af, hvor tit siden ændrer sig. En webshop med ordrer bør have mindst daglig backup." },
      { q: "Hvad gør jeg først, hvis siden er hacket?", a: "Kontakt din udbyder, begræns skaden og skift adgangskoder. Gendan derefter fra en ren backup og luk hullet." },
    ],
    related: [
      { href: "/hosting-og-vedligeholdelse", title: "Hosting og vedligeholdelse", desc: "Backup, opdateringer og overvågning." },
      { href: "/blog/hvad-koster-en-hjemmeside-om-aaret", title: "Hvad koster siden om året?", desc: "Domæne, hosting og vedligeholdelse." },
      { href: "/kontakt", title: "Kontakt", desc: "Få svar inden for 24 timer." },
    ],
  },
];
