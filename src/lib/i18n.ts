import { de } from "@/lib/i18n.de";
import { fr } from "@/lib/i18n.fr";
import { zh } from "@/lib/i18n.zh";

export type Language = "en" | "de" | "zh" | "fr";

export const LANGUAGES: { value: Language; label: string }[] = [
  { value: "en", label: "English" },
  { value: "de", label: "German" },
  { value: "zh", label: "Chinese" },
  { value: "fr", label: "French" },
];

const dictionaries: Record<Exclude<Language, "en">, Record<string, string>> = {
  de,
  zh,
  fr,
};

export function translate(text: string, language: Language): string {
  if (language === "en") return text;
  return dictionaries[language][text] ?? text;
}

export function interpolate(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    const value = values[key];
    return value === undefined ? match : String(value);
  });
}

export function formatMessage(
  text: string,
  language: Language,
  values: Record<string, string | number>,
): string {
  return interpolate(translate(text, language), values);
}
