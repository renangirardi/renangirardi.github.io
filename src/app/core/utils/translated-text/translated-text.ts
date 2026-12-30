import type { Language } from '../page-language/page-language';

/** One text in both languages. It may hold values, written as `{name}`. */
export type TranslatedText = Readonly<Record<Language, string>>;

const LANGUAGES: readonly Language[] = ['en', 'pt-BR'];

export function textIn(
  text: TranslatedText,
  language: Language,
  values: Record<string, string | number> = {},
): string {
  return text[language].replace(/\{(\w+)\}/g, (placeholder, name) =>
    String(values[name] ?? placeholder),
  );
}

/**
 * The sides of texts that are missing, empty or only spaces, as
 * `name (language)`. Looks through objects and arrays at any depth; anything
 * with an `en` or `pt-BR` key is a text.
 */
export function listBlankTexts(value: unknown, name = ''): string[] {
  if (typeof value !== 'object' || value === null) return [];
  if (LANGUAGES.some((language) => language in value)) {
    const sides = value as Partial<TranslatedText>;
    return LANGUAGES.filter((language) => !sides[language]?.trim()).map(
      (language) => `${name} (${language})`,
    );
  }
  return Object.entries(value).flatMap(([key, inner]) =>
    listBlankTexts(inner, name ? `${name}.${key}` : key),
  );
}
