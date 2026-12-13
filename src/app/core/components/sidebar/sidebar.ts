import { Component, ViewEncapsulation } from '@angular/core';
import { DdrTranslatePipe } from 'ddr-ng/translate';
import { DdrBadgePillComponent } from 'ddr-ng/components/badge-pill';
import { BadgeTech } from '../../../shared/components/badge-tech/badge-tech';

@Component({
  selector: 'app-sidebar',
  imports: [
    DdrBadgePillComponent,
    DdrTranslatePipe,
    BadgeTech
  ],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
  encapsulation: ViewEncapsulation.None
})
export class Sidebar {}
