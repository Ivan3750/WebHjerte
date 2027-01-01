"use client";

import {
  Panel,
  VisualPrice,
  VisualReport,
  VisualSeo,
  VisualCode,
  VisualClock,
  VisualFlow,
  VisualAiAnswer,
  VisualSite,
  VisualUptime,
  VisualChat,
  VisualDashboard,
  VisualOwnership,
} from "../illustrations/Visuals";

// Hver guide har sin egen illustration, så oversigten ikke er en væg af tekst.
const BY_SLUG = [
  ["sikkerhed", () => <VisualUptime />],
  ["klar-til-jul", () => <VisualUptime />],
  ["gavekort-juletilbud", () => <VisualFlow />],
  ["aabningstider-i-julen", () => <VisualClock />],
  ["nytaarstjek", () => <VisualReport />],
  ["hjemmesideplan-2027", () => <VisualDashboard />],
  ["trends-2027", () => <VisualAiAnswer q="Hvilken hjemmeside skal jeg vælge?" />],
  ["hvad-koster-en-hjemmeside-2026", () => <VisualPrice />],
  ["hvad-koster-en-hjemmeside-om-aaret", () => <VisualReport />],
  ["seo-tjekliste", () => <VisualSeo />],
  ["vaelg-webbureau", () => <VisualOwnership />],
  ["wordpress-eller-skraeddersyet", () => <VisualCode />],
  ["hvor-lang-tid", () => <VisualClock />],
  ["ai-i-smaa-virksomheder", () => <VisualFlow />],
  ["nevnt-af-chatgpt", () => <VisualAiAnswer q="Hvem laver hjemmesider i Horsens?" />],
  ["webstrategi", () => <VisualDashboard />],
  ["baeredygtigt", () => <VisualUptime />],
];

const BY_CATEGORY = {
  Priser: () => <VisualPrice />,
  SEO: () => <VisualSeo />,
  AI: () => <VisualFlow />,
  "AI-synlighed": () => <VisualAiAnswer />,
  FAQ: () => <VisualChat />,
};

export default function BlogCover({ href = "", category, dark = false, h = "h-[170px]" }) {
  const hit = BY_SLUG.find(([key]) => href.includes(key));
  const make = hit ? hit[1] : BY_CATEGORY[category] || (() => <VisualSite />);
  return (
    <Panel dark={dark} h={h}>
      {make()}
    </Panel>
  );
}
