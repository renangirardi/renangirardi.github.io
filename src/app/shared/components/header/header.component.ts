import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  ViewChild,
  inject,
} from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonComponent } from '../button/button.component';
import { LanguageService } from '../../../core/services/language.service';
import { INTERFACE_TEXTS } from '../../../core/content/interface-texts';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [RouterModule, CommonModule, ButtonComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  protected readonly language = inject(LanguageService);
  protected readonly texts = INTERFACE_TEXTS;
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
}
