// Trustpilot – ét sted for tallene. Badget vises først, når der er mindst 5 anmeldelser.
// Tallene skal være præcis de samme som på profilen (kopiér dem fra Trustpilot), ellers er det vildledende.
//   url   – profilens adresse, fx "https://dk.trustpilot.com/review/webhjerte.dk"
//   score – TrustScore, 1–5 med én decimal, fx 4.8
//   count – antal anmeldelser, fx 7
export const trustpilot = {
  url: "https://dk.trustpilot.com/review/webhjerte.dk",
  score: 3.7,
  count: 1,
};

export const trustpilotReady = Boolean(trustpilot.url) && trustpilot.score > 0 && trustpilot.count >= 5;
