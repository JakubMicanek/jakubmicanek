import Link from "next/link";
import { navItems } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { LanguageSwitcher } from "./language-switcher";
import styles from "./site-header.module.css";

type Props = {
  locale: Locale;
  dict: Dictionary["nav"];
};

export function SiteHeader({ locale, dict }: Props) {
  return (
    <header className={styles.header}>
      <Link href={`/${locale}`} className={styles.logo}>
        <span className={styles.logoAccent}>~/</span>jakub
      </Link>

      <div className={styles.actions}>
        <ul className={styles.nav}>
          {navItems.map((item) => {
            const href = typeof item.href === "function" ? item.href(locale) : item.href;
            return (
              <li key={item.labelKey}>
                <a
                  href={href}
                  className={item.variant === "primary" ? styles.primary : styles.link}
                  {...(item.external && { target: "_blank", rel: "noopener noreferrer" })}
                  {...(item.download && { download: true })}
                >
                  {dict[item.labelKey]}
                </a>
              </li>
            );
          })}
        </ul>
        <LanguageSwitcher current={locale} label={dict.languageSwitcher} />
      </div>
    </header>
  );
}
