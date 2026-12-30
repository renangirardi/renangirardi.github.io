import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LanguageService } from '../../../core/services/language.service';
import { INTERFACE_TEXTS } from '../../../core/content/interface-texts';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  protected readonly language = inject(LanguageService);
  protected readonly texts = INTERFACE_TEXTS;
  currentYear!: number;

  constructor() {
    this.currentYear = new Date().getFullYear();
  }
}
