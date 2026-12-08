import type { Locale } from "./config";
import { cs } from "./dictionaries/cs";
import { en, type Dictionary } from "./dictionaries/en";

export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { en, cs };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
