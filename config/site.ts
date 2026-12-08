import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

/**
 * Top-bar items. To add one: add an entry here and its label to
 * `nav` in every dictionary (TypeScript enforces the key exists).
 */
export type NavItem = {
  /** Key into `dictionary.nav` used for the label. */
  labelKey: Exclude<keyof Dictionary["nav"], "languageSwitcher">;
  /** Static URL, or a function when the target differs per locale. */
  href: string | ((locale: Locale) => string);
  variant: "link" | "primary";
  external?: boolean;
  download?: boolean;
};

export const navItems: NavItem[] = [
  {
    labelKey: "linkedin",
    href: "https://www.linkedin.com/in/jakub-mičánek-768092169",
    variant: "link",
    external: true,
  },
  {
    labelKey: "downloadCv",
    href: (locale) => `/jakubmicanek-${locale}.pdf`, // TODO: add PDFs to /public
    variant: "primary",
    download: true,
  },
];

// TODO: replace placeholders with real contact details.
export const contact = {
  email: { name: "micanek.jakub@seznam.cz", link: "mailto:micanek.jakub@seznam.cz" },
  phone: { name: "+420 739 880 528", link: "tel:+420739880528" },
};
