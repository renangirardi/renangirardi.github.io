import { DOCUMENT, Location } from '@angular/common';
import { inject, Injectable } from '@angular/core';

import {
  addressInLanguage,
  addressInOtherLanguage,
  Language,
  languageOfAddress,
  otherLanguage,
} from '../utils/page-language/page-language';
import {
  textIn,
  TranslatedText,
} from '../utils/translated-text/translated-text';

/** The language of the page shown. Keeps `<html lang>` in step with it. */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly location = inject(Location);
  private readonly document = inject(DOCUMENT);

  constructor() {
    this.writeDocumentLanguage();
    this.location.onUrlChange(() => this.writeDocumentLanguage());
  }

  get current(): Language {
    return languageOfAddress(this.location.path());
  }

  /** The address of a page in the current language, from its English one. */
  address(englishAddress: string): string {
    return addressInLanguage(englishAddress, this.current);
  }

  text(text: TranslatedText, values?: Record<string, string | number>): string {
    return textIn(text, this.current, values);
  }

  get other(): Language {
    return otherLanguage(this.current);
  }

  /** The address of the page shown, in the other language. */
  get otherAddress(): string {
    return addressInOtherLanguage(this.location.path(true));
  }

  private writeDocumentLanguage(): void {
    this.document.documentElement.lang = this.current;
  }
}
