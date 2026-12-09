// Anmeldelser – ét sted for de links, som kunderne bruger til at skrive en anmeldelse.
// Bruges af siden /anmeld, af "Skriv en anmeldelse"-linket under kundecitaterne og i mails (docs/forretning/lead-svar.md).
//
//   trustpilotWriteUrl – Trustpilots "skriv en anmeldelse"-side for webhjerte.dk (virker allerede)
//   googleReviewUrl    – dit direkte Google-anmeldelseslink. Tom = Google-knappen vises ikke.
//                        Find det i Google Virksomhedsprofil: "Få flere anmeldelser" → "Del anmeldelsesformular"
//                        (ser ud som https://g.page/r/XXXX/review). Indsæt det her, så dukker knappen op på /anmeld.
export const reviewLinks = {
  trustpilotWriteUrl: "https://dk.trustpilot.com/evaluate/webhjerte.dk",
  googleReviewUrl: "",
};

export const hasGoogleReview = Boolean(reviewLinks.googleReviewUrl);
