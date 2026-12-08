import type { Dictionary } from "./en";

export const cs: Dictionary = {
  meta: {
    title: "Jakub Mičánek · Full-stack vývojář",
    description:
      "React & Node.js vývojář z Brna. Zeptejte se AI na cokoli z mé praxe.",
  },
  nav: {
    linkedin: "LinkedIn",
    downloadCv: "Stáhnout CV (PDF)",
    languageSwitcher: "Změnit jazyk",
  },
  hero: {
    tagline: "<full-stack developer />",
    name: "Jakub Mičánek",
    subtitle: "Zeptejte se AI na cokoli ohledně mých zkušeností, dovedností nebo zaměření.",
  },
  chat: {
    status: "online",
    context: "kontext: cv.md",
    placeholder: "> napište otázku…",
    send: "odeslat ↵",
    inputLabel: "Vaše otázka",
    aiBadge: "AI",
    demo: [
      { role: "user", text: "S jakými technologiemi Jakub pracuje?" },
      {
        role: "assistant",
        text: "Nejvíce zkušeností má s `React` na frontendu, `Node.js` na backendu. Má ale zkušenosti s mnoha dalšími technologiemi a vždy se rád učí s novou.",
      },
    ],
    suggestions: [
      { label: "na čem pracoval?", question: "Na čem Jakub pracoval?" },
      { label: "s čím pracuje?", question: "Jaký je Jakubův tech stack?" },
      { label: "kdy může nastoupit?", question: "Kdy může Jakub nastoupit?" },
      { label: "umí anglicky?", question: "Umí Jakub anglicky?" },
    ],
  },
  contact: {
    label: "kontakt:",
    email: "email",
    phone: "tel",
  },
  disclaimer:
    "Odpovědi generuje AI dle nastavení. V důležitých záležitostech mě prosím kontaktujte přímo.",
};
