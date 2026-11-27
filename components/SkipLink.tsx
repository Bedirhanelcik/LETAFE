"use client";

import { useLocale } from "./i18n/LocaleProvider";

export default function SkipLink() {
  const { t } = useLocale();
  return (
    <a
      href="#content"
      className="sr-only z-[60] rounded-full bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
    >
      {t.common.skipToContent}
    </a>
  );
}
