import { DOCUMENT, Location } from '@angular/common';
import { inject, Injectable } from '@angular/core';

import {
  addressInLanguage,
  Language,
  languageOfAddress,
} from '../utils/page-language/page-language';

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

  private writeDocumentLanguage(): void {
    this.document.documentElement.lang = this.current;
  }
}
