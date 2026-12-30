export type Language = 'en' | 'pt-BR';

const PORTUGUESE_PREFIX = '/pt';

/** Decided by the address alone: Portuguese when its first part is `pt`. */
export function languageOfAddress(address: string): Language {
  const [path] = address.split(/[?#;]/);
  const [, firstPart] = path.split('/');
  return `/${firstPart}` === PORTUGUESE_PREFIX ? 'pt-BR' : 'en';
}

export function addressInLanguage(
  englishAddress: string,
  language: Language,
): string {
  if (language === 'en') return englishAddress;
  if (englishAddress === '/') return PORTUGUESE_PREFIX;
  return `${PORTUGUESE_PREFIX}${englishAddress}`;
}

export function englishAddressOf(address: string): string {
  if (languageOfAddress(address) === 'en') return address;
  return address.slice(PORTUGUESE_PREFIX.length) || '/';
}

export function otherLanguage(language: Language): Language {
  return language === 'en' ? 'pt-BR' : 'en';
}

// Two slashes (or backslashes) at the start would make a link to another host.
function onThisSite(path: string): string {
  return path.replace(/^[/\\]*/, '/');
}

/** The same page in the other language, with its query string and fragment. */
export function addressInOtherLanguage(address: string): string {
  const [path] = address.split(/[?#]/);
  const english = onThisSite(englishAddressOf(onThisSite(path)));
  const other = otherLanguage(languageOfAddress(address));
  return addressInLanguage(english, other) + address.slice(path.length);
}

/** A part of a page on this site, from an address with no fragment. */
export function addressOfPart(address: string, fragment: string): string {
  return `${onThisSite(address)}#${fragment}`;
}
