import type { Metadata } from "next";
import Link from "next/link";
import { defaultLocale } from "@/i18n/config";
import "./globals.css";
import styles from "./global-not-found.module.css";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
};

// The root layout lives under app/[lang], so unmatched URLs need a full
// HTML document of their own.
export default function GlobalNotFound() {
  return (
    <html lang={defaultLocale}>
      <body>
        <main className={styles.main}>
          <h1 className={styles.code}>404</h1>
          <p className={styles.text}>Page not found.</p>
          <Link href={`/${defaultLocale}`} className={styles.home}>
            Back to home
          </Link>
        </main>
      </body>
    </html>
  );
}
