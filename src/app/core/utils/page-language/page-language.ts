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
