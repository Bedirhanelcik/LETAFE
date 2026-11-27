/**
 * Language registry. To add a language:
 *   1. create `lib/i18n/dictionaries/<code>.ts` exporting a `Dictionary`,
 *   2. register it in `lib/i18n/dictionaries/index.ts`,
 *   3. add it to `LOCALES` below.
 * TypeScript enforces that every dictionary has exactly the same keys as English.
 */
export const LOCALES = [
  { code: "en", label: "EN", name: "English", htmlLang: "en", dateLocale: "en-GB" },
  { code: "tr", label: "TR", name: "Türkçe", htmlLang: "tr", dateLocale: "tr-TR" },
  { code: "fr", label: "FR", name: "Français", htmlLang: "fr", dateLocale: "fr-FR" },
] as const;

export type Locale = (typeof LOCALES)[number]["code"];

/** The site always opens in English; a chosen language is kept for the browser session. */
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_STORAGE_KEY = "letafe-locale";

export function isLocale(value: unknown): value is Locale {
  return LOCALES.some((l) => l.code === value);
}

export function localeInfo(code: Locale) {
  return LOCALES.find((l) => l.code === code)!;
}

/**
 * Inline boot script (runs before paint): when a non-default language is stored for this
 * session, content is hidden until the provider has applied it, avoiding a flash of English.
 * A timeout guarantees the page is never left hidden.
 */
export const LOCALE_BOOT_SCRIPT = `try{var l=sessionStorage.getItem(${JSON.stringify(LOCALE_STORAGE_KEY)});if(l&&l!==${JSON.stringify(DEFAULT_LOCALE)}){document.documentElement.classList.add("lang-pending");setTimeout(function(){document.documentElement.classList.remove("lang-pending")},1500)}}catch(e){}`;
