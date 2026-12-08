"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeCookie, localeLabels, locales, type Locale } from "@/i18n/config";
import styles from "./site-header.module.css";

type Props = {
  current: Locale;
  label: string;
};

/** Swaps the leading `/[lang]` segment of the current path. */
const pathForLocale = (pathname: string, locale: Locale) => {
  const segments = pathname.split("/");
  segments[1] = locale;
  return segments.join("/") || `/${locale}`;
};

/** Persist the choice so the proxy redirects `/` to it next time. */
function rememberLocale(locale: Locale) {
  document.cookie = `${localeCookie}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

export function LanguageSwitcher({ current, label }: Props) {
  const pathname = usePathname() ?? `/${current}`;

  return (
    <nav aria-label={label} className={styles.languages}>
      {locales.map((locale) =>
        locale === current ? (
          <span key={locale} className={styles.languageActive} aria-current="true">
            {localeLabels[locale]}
          </span>
        ) : (
          <Link
            key={locale}
            href={pathForLocale(pathname, locale)}
            hrefLang={locale}
            lang={locale}
            className={styles.language}
            onClick={() => rememberLocale(locale)}
          >
            {localeLabels[locale]}
          </Link>
        ),
      )}
    </nav>
  );
}
