"use client";

// Åbner Cookiebots dialog igen, så samtykket kan ændres eller trækkes tilbage.
export default function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.Cookiebot?.renew()}
      className="underline underline-offset-4 font-medium"
    >
      Skift eller træk dit cookiesamtykke tilbage
    </button>
  );
}
