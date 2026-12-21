import en from "./en.json";
import id from "./id.json";
import type { Locale } from "./config";

export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = { en, id };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
