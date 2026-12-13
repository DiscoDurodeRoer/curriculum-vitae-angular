import { Component } from '@angular/core';
import { Content } from './core/components/content/content';

@Component({
  selector: 'app-root',
  imports: [
    Content
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
