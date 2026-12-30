import {
  ChangeDetectionStrategy,
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  ViewChild,
} from '@angular/core';

@Component({
  selector: 'app-skill-bar',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [],
  templateUrl: './skill-bar.component.html',
  styleUrl: './skill-bar.component.css',
})
export class SkillBarComponent implements AfterViewInit {
  @ViewChild('progressValue') progressValue!: ElementRef;
  @Input() progressWidth!: string;
  @Input() label!: string;
  @Input() color!: number;

  colors: Record<number, string> = {
    0: 'var(--color-border-strong)',
    1: 'var(--color-text-muted)',
    2: 'var(--color-primary)',
  };

  ngAfterViewInit() {
    this.progressValue.nativeElement.style.background = this.colors[this.color];
    this.progressValue.nativeElement.style.setProperty(
      '--final-width',
      this.progressWidth,
    );
  }
}
