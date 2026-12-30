import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  ViewChild,
  inject,
} from '@angular/core';
import { RouterModule } from '@angular/router';
import { ContactService } from '../../../core/services/contact.service';
import { LanguageService } from '../../../core/services/language.service';
import { INTERFACE_TEXTS } from '../../../core/content/interface-texts';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [RouterModule, CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  protected readonly language = inject(LanguageService);
  protected readonly texts = INTERFACE_TEXTS;
  protected readonly contact = inject(ContactService);
  @ViewChild('mobileMenu') mobileMenu!: ElementRef;
  @ViewChild('overlay') overlay!: ElementRef;

  toggleMobileMenu() {
    this.mobileMenu.nativeElement.style.transform = 'translateY(0)';
    this.overlay.nativeElement.style.display = 'block';
  }

  closeMobileMenu() {
    this.mobileMenu.nativeElement.style.transform = 'translateY(-100%)';
    this.overlay.nativeElement.style.display = 'none';
  }

  openContact(event: MouseEvent) {
    // A click that asks for a new tab or window is left to the browser.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    this.closeMobileMenu();
    void this.contact.open();
  }
}
