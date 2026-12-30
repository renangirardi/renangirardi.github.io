import { Location } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactService } from '../../../core/services/contact.service';
import { LanguageService } from '../../../core/services/language.service';
import { INTERFACE_TEXTS } from '../../../core/content/interface-texts';
import { currentPageMark } from '../../../core/utils/current-page-mark/current-page-mark';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  private readonly location = inject(Location);
  protected readonly language = inject(LanguageService);
  protected readonly texts = INTERFACE_TEXTS;
  protected readonly contact = inject(ContactService);
  protected readonly pages = [
    {
      address: '/projects',
      text: INTERFACE_TEXTS.menuProjects,
      hasPagesUnder: true,
    },
    {
      address: '/resume',
      text: INTERFACE_TEXTS.menuResume,
      hasPagesUnder: false,
    },
    {
      address: '/about',
      text: INTERFACE_TEXTS.menuAbout,
      hasPagesUnder: false,
    },
  ];

  protected currentMark(address: string, hasPagesUnder: boolean) {
    return currentPageMark(
      this.location.path(),
      this.language.address(address),
      hasPagesUnder,
    );
  }

  openContact(event: MouseEvent) {
    // A click that asks for a new tab or window is left to the browser.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    void this.contact.open();
  }
}
