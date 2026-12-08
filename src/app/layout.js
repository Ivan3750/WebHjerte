import { Unbounded, Inter } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Script from "next/script";
import OwnerModeBadge from "./components/ui/OwnerModeBadge";
import StickyContactButton from "./components/ui/StickyContactButton";
import LeadSourceCapture from "./components/ui/LeadSourceCapture";
import { trustpilot } from "./data/trustpilot";

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  display: "swap",
});

// Brødtekst: Unbounded er flot i overskrifter, men tung at læse i lange afsnit
const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://www.webhjerte.dk";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "./", types: { "text/plain": "/llms.txt" } },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 } },
  applicationName: "WebHjerte",
  authors: [{ name: "Ivan Kohan", url: `${SITE_URL}/om-mig` }],
  creator: "Ivan Kohan",
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/W.png", type: "image/png" }],
    apple: [{ url: "/W.png" }],
  },
  openGraph: {
    siteName: "WebHjerte",
    locale: "da_DK",
    type: "website",
    images: [{ url: "/W.png", width: 512, height: 512, alt: "WebHjerte" }],
  },
  twitter: { card: "summary", images: ["/W.png"] },
  formatDetection: { telephone: true },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1c1e1e",
};

export default function RootLayout({ children }) {
  return (
    <html lang="da">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": `${SITE_URL}/#website`,
                  url: `${SITE_URL}/`,
                  name: "WebHjerte",
                  inLanguage: "da-DK",
                  description: "WebHjerte – webbureau i Horsens: hjemmesider, SEO og AI-synlighed til fast pris.",
                  publisher: { "@id": `${SITE_URL}/#organization` },
                },
                {
                  "@type": "Person",
                  "@id": `${SITE_URL}/#ivan`,
                  name: "Ivan Kohan",
                  url: `${SITE_URL}/om-mig`,
                  jobTitle: "Webudvikler og grundlægger af WebHjerte",
                  image: `${SITE_URL}/ivan-kohan.jpg`,
                  worksFor: { "@id": `${SITE_URL}/#organization` },
                  knowsAbout: ["Webdesign", "Webudvikling", "SEO", "AI-SEO", "AI-chatbots", "AI-automatisering", "WordPress", "WooCommerce", "Shopify", "Webflow", "Next.js"],
                  address: { "@type": "PostalAddress", addressLocality: "Horsens", addressCountry: "DK" },
                },
                {
                  "@type": ["ProfessionalService", "LocalBusiness"],
                  "@id": `${SITE_URL}/#organization`,
                  name: "WebHjerte",
                  url: `${SITE_URL}/`,
                  logo: `${SITE_URL}/W.png`,
                  image: `${SITE_URL}/W.png`,
                  description:
                    "WebHjerte er et lokalt webbureau i Horsens. Webdesign, hjemmesider og SEO til håndværkere og servicevirksomheder i Horsens og omegn.",
                  telephone: "+4542760577",
                  email: "hej@webhjerte.dk",
                  founder: { "@id": `${SITE_URL}/#ivan` },
                  vatID: "DK46485823",
                  foundingDate: "2026",
                  slogan: "Hjemmesider til fast pris – direkte kontakt med udvikleren",
                  knowsLanguage: ["da", "en"],
                  contactPoint: {
                    "@type": "ContactPoint",
                    contactType: "customer service",
                    telephone: "+4542760577",
                    email: "hej@webhjerte.dk",
                    availableLanguage: ["da", "en"],
                  },
                  priceRange: "2.500 - 14.000 DKK",
                  hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Hjemmesider og SEO til fast pris",
                    itemListElement: [
                      ["Landingside", "2500", "1 side til kampagner og annoncer. Levering på ca. 2 dage."],
                      ["Basis-hjemmeside", "4500", "3–5 sider med basis-SEO. Levering på ca. 5 dage."],
                      ["Standard-hjemmeside", "8500", "Op til 8 sider med SEO, analytics og booking. Levering på ca. 10 dage."],
                      ["Skræddersyet løsning / webshop", "14000", "Webshop, kundeportal og specialløsninger. Pris aftales."],
                      ["AI SEO (tilvalg)", "3500", "Tilvalg til hjemmesiden: bedre indhold og struktur til Google og AI-assistenter. Ingen garanti for placering."],
                    ].map(([name, price, description]) => ({
                      "@type": "Offer",
                      priceCurrency: "DKK",
                      priceSpecification: { "@type": "PriceSpecification", minPrice: price, priceCurrency: "DKK", valueAddedTaxIncluded: true },
                      itemOffered: { "@type": "Service", name, description, provider: { "@id": `${SITE_URL}/#organization` } },
                    })),
                  },
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Horsens",
                    postalCode: "8700",
                    addressCountry: "DK",
                  },
                  areaServed: [
                    { "@type": "City", name: "Horsens" },
                    { "@type": "City", name: "Vejle" },
                    { "@type": "City", name: "Skanderborg" },
                  ],
                  sameAs: [
                    "https://www.facebook.com/profile.php?id=61575549052729",
                    "https://www.instagram.com/webhjerte",
                    "https://www.linkedin.com/company/webhjerte",
                    trustpilot.url,
                  ],
                },
              ],
            }),
          }}
        />
        {/* Ejer-tilstand: /?owner=on slår al analytics fra i denne browser (localStorage "wh_owner"), /?owner=off slår den til igen */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var k="wh_owner",p=new URLSearchParams(location.search).get("owner");if(p==="on")localStorage.setItem(k,"1");else if(p==="off")localStorage.removeItem(k);if(localStorage.getItem(k)==="1"){window.__WH_OWNER=true;window["ga-disable-G-QFGJWT1F24"]=true;}}catch(e){}})();`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `if(!window.__WH_OWNER){var ah=document.createElement("script");ah.src="https://analytics.ahrefs.com/analytics.js";ah.async=true;ah.setAttribute("data-key","dQ/aslmLQa//XoyDENgNAQ");document.head.appendChild(ah);}`,
          }}
        />
        <Script
          id="plerdy-script"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
          if(!window.__WH_OWNER){
          var _protocol="https:"==location.protocol?"https://":"http://";
          _site_hash_code="e54642b7017f6579741beb660c932b9d";
          _suid=72309;
          var plerdyScript=document.createElement("script");
          plerdyScript.defer=true;
          plerdyScript.dataset.plerdymainscript="plerdymainscript";
          plerdyScript.src="https://a.plerdy.com/public/js/click/main.js?v="+Math.random();
          document.head.appendChild(plerdyScript);
          }
        `,
          }}
        />
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              if(!window.__WH_OWNER){
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-TJH4S29Q');
              }
            `,
          }}
        />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://analytics.ahrefs.com" />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          if(!window.__WH_OWNER){
            var gs=document.createElement('script');
            gs.async=true;
            gs.src='https://www.googletagmanager.com/gtag/js?id=G-QFGJWT1F24';
            document.head.appendChild(gs);
            gtag('js', new Date());
            gtag('config', 'G-QFGJWT1F24');
          }
        `}
        </Script>
        <Script
          id="Cookiebot"
          src="https://consent.cookiebot.com/uc.js"
          data-cbid="ddb514ae-c2c6-4fdb-9105-c3b1cb6bc9ec"
          type="text/javascript"
          async
        />
      </head>
      <body
        className={`${unbounded.variable} ${inter.variable} antialiased`}
        suppressHydrationWarning
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TJH4S29Q"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:rounded"
        >
          Spring til indhold
        </a>
        <OwnerModeBadge />
        <LeadSourceCapture />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <StickyContactButton />
      </body>
    </html>
  );
}
