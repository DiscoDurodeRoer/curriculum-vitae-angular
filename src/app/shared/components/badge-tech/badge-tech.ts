import {
  Component,
  computed,
  input,
  InputSignal,
  ViewEncapsulation
} from '@angular/core';
import { DdrBadgePillComponent } from 'ddr-ng/components/badge-pill';

@Component({
  selector: 'app-badge-tech',
  imports: [
    DdrBadgePillComponent
  ],
  templateUrl: './badge-tech.html',
  styleUrl: './badge-tech.scss',
  encapsulation: ViewEncapsulation.None
})
export class BadgeTech {

  public technology: InputSignal<string> = input.required<string>();
  /** Sin el color de marca de la tecnología: para listas largas */
  public quiet: InputSignal<boolean> = input<boolean>(false);

  public classTechnology = computed(() =>
    this.quiet()
      ? 'cv-pill-quiet'
      : this.technology()
        .toLowerCase()
        .replaceAll('.', 'dot')
        .replaceAll(' ', '-')
  );

}
