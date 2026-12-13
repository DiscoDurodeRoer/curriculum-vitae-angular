import { Component, ViewEncapsulation } from '@angular/core';
import { DdrTranslatePipe } from 'ddr-ng/translate';

@Component({
  selector: 'app-about-me',
  imports: [
    DdrTranslatePipe
  ],
  templateUrl: './about-me.html',
  styleUrl: './about-me.scss',
  encapsulation: ViewEncapsulation.None
})
export class AboutMe {}
