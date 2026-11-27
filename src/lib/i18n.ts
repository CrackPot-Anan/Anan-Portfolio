import { de } from "@/lib/i18n.de";

export type Language = "en" | "de";

export const LANGUAGES: { value: Language; label: string }[] = [
  { value: "en", label: "English" },
  { value: "de", label: "German" },
];

export function translate(text: string, language: Language): string {
  if (language === "en") return text;
  return (de as Record<string, string>)[text] ?? text;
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
