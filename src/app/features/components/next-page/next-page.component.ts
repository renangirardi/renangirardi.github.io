import {
  ChangeDetectionStrategy,
  Component,
  Input,
  inject,
} from '@angular/core';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { RouterModule } from '@angular/router';
import { LanguageService } from '../../../core/services/language.service';

@Component({
  selector: 'app-next-page',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ButtonComponent, RouterModule],
  templateUrl: './next-page.component.html',
  styleUrl: './next-page.component.css',
})
export class NextPageComponent {
  protected readonly language = inject(LanguageService);
  @Input() nextPage!: string;
  @Input() text!: string;
  @Input() btnText!: string;
}
