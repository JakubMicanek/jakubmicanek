import { notFound } from "next/navigation";
import { ChatPanel } from "@/components/chat/chat-panel";
import { SiteHeader } from "@/components/site-header";
import { contact } from "@/config/site";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import styles from "./page.module.css";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <SiteHeader locale={lang} dict={dict.nav} />

      <main className={styles.main}>
        <p className={styles.tagline}>{dict.hero.tagline}</p>
        <h1 className={styles.name}>{dict.hero.name}</h1>
        <p className={styles.subtitle}>{dict.hero.subtitle}</p>

        <ChatPanel dict={dict.chat} />

        <footer className={styles.footer}>
          <dl className={styles.contact}>
            <dt className={styles.contactLabel}>{dict.contact.label}</dt>
            <dd>
              <span className={styles.key}>{dict.contact.email}</span> ={" "}
              <a href={contact.email.link} className={`${styles.value} ${styles.contactLink}`}>
                &quot;{contact.email.name}&quot;
              </a>
            </dd>
            <dd>
              <span className={styles.key}>{dict.contact.phone}</span> ={" "}
              <a href={contact.phone.link} className={`${styles.value} ${styles.contactLink}`}>
                &quot;{contact.phone.name}&quot;
              </a>
            </dd>
          </dl>
          <p className={styles.disclaimer}>{dict.disclaimer}</p>
        </footer>
      </main>
    </>
  );
}
