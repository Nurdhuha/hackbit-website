import { idDictionary } from "./id";
import { enDictionary } from "./en";
import { StudioDictionary } from "./types";

export type Locale = "id" | "en";

export const dictionaries: Record<Locale, StudioDictionary> = {
    id: idDictionary,
    en: enDictionary,
};

export function getDictionary(locale: Locale): StudioDictionary {
    return dictionaries[locale] || dictionaries.id;
}

export * from "./types";
