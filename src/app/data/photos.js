/**
 * Pladser til rigtige fotos på ydelsessiderne.
 *
 * Sådan skifter du et foto:
 *  1. Læg billedet i src/app/assets/photos/ (fx "shopify-hero.jpg", gerne 1600 px bredt og under 400 KB).
 *  2. Importér det herunder og sæt det ind på den rigtige plads (hero eller work).
 *
 * Indtil der ligger et rigtigt foto, bruges billeder fra porteføljen eller portrættet af Ivan.
 * Alt-teksten beskriver billedet for Google og skærmlæsere – ret den, når du skifter foto.
 */
import Ivan from "../assets/Ivan.jpg";
import Improve from "../assets/cases/Improve.png";
import Pizzle from "../assets/cases/PizzleM.png";
import Workout from "../assets/cases/WorkOutM.png";
import Hesteklub from "../assets/cases/ClubHorseM.png";
import Hireon from "../assets/cases/HireonM.png";
import Monolit from "../assets/cases/Vzlom.png";

const ivan = { src: Ivan, alt: "Ivan Kohan, webudvikleren bag WebHjerte i Horsens", portrait: true };

export const photos = {
  "webshop-hjemmeside": {
    hero: { src: Pizzle, alt: "Restauranthjemmeside med egen onlinebestilling, bygget af WebHjerte" },
    work: ivan,
  },
  "shopify-hjemmeside": {
    work: ivan,
  },
  "skraeddersyede-hjemmesider": {
    hero: { src: Improve, alt: "Skræddersyet hjemmeside med online booking, bygget af WebHjerte" },
    work: ivan,
  },
  "alle-typer-hjemmesider": {
    hero: { src: Workout, alt: "Hjemmeside til et fitnesscenter, vist på computer og mobil" },
    work: ivan,
  },
  "hosting-og-vedligeholdelse": {
    hero: ivan,
    work: { src: Hireon, alt: "En af de hjemmesider, WebHjerte holder kørende" },
  },
  // Bysiderne viser færdige hjemmesider, ikke portrættet af Ivan
  "webbureau-vejle": {
    hero: { src: Hesteklub, alt: "Hjemmeside til en hesteklub, bygget af WebHjerte" },
    work: { src: Pizzle, alt: "Restauranthjemmeside med egen onlinebestilling, bygget af WebHjerte" },
  },
  "webbureau-midtjylland": {
    work: { src: Workout, alt: "Hjemmeside til et fitnesscenter, vist på computer og mobil" },
  },
  "webbureau-aarhus": {
    hero: { src: Improve, alt: "Skræddersyet hjemmeside med online booking, bygget af WebHjerte" },
    work: { src: Monolit, alt: "B2B-hjemmeside bygget af WebHjerte" },
  },
};

// Branchesiderne bruger portrættet af Ivan ved siden af løfterne (ingen fremmede kunders billeder).
for (const slug of [
  "hjemmeside-til-haandvaerkere",
  "hjemmeside-til-vvs",
  "hjemmeside-til-elektriker",
  "hjemmeside-til-tomrer",
  "hjemmeside-til-maler",
  "hjemmeside-til-murer",
  "hjemmeside-til-blikkenslager",
]) {
  photos[slug] = { work: ivan };
}

export const photoFor = (slug, slot) => photos[slug]?.[slot] || (slot === "work" ? ivan : null);
