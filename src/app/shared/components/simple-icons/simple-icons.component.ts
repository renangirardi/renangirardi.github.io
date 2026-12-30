import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import {
  SimpleIcon,
  siAngular,
  siCss,
  siExpo,
  siExpress,
  siFigma,
  siGit,
  siHtml5,
  siIonic,
  siJasmine,
  siJavascript,
  siJest,
  siMongodb,
  siMongoose,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siReact,
  siReactivex,
  siTailwindcss,
  siTypescript,
  siWordpress,
} from 'simple-icons';
import { simpleIconsSlugs } from './../../../core/utils/simple-icons-slugs/simple-icons-slugs';

// Imported by name, so that the build carries only these, by their ids in
// `simpleIconsSlugs`. A new name there needs its icon here.
const ICONS = new Map<string, SimpleIcon>(
  Object.entries({
    siAngular,
    siCss,
    siExpo,
    siExpress,
    siFigma,
    siGit,
    siHtml5,
    siIonic,
    siJasmine,
    siJavascript,
    siJest,
    siMongodb,
    siMongoose,
    siMysql,
    siNestjs,
    siNextdotjs,
    siNodedotjs,
    siReact,
    siReactivex,
    siTailwindcss,
    siTypescript,
    siWordpress,
  }),
);

@Component({
  selector: 'app-simple-icons',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [CommonModule],
  templateUrl: './simple-icons.component.html',
  styleUrl: './simple-icons.component.css',
})
export class SimpleIconsComponent {
  @Input() iconName: string = ''; // ex: "siNodedotjs"
  @Input() size: number = 40;
  @Input() color?: string;

  get icon(): SimpleIcon | undefined {
    return ICONS.get(simpleIconsSlugs[this.iconName]);
  }
}
