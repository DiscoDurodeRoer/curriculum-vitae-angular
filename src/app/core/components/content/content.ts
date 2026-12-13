import { Component, computed, inject, Signal, ViewEncapsulation } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Meta } from '@angular/platform-browser';
import { DdrThemeService } from 'ddr-ng/services/theme';
import { DdrToggleComponent } from 'ddr-ng/components/toggle';
import { DdrCardComponent } from 'ddr-ng/components/card';
import { DdrLanguageSwitchComponent } from 'ddr-ng/components/language-switch';
import { DdrTranslatePipe, DdrTranslateService } from 'ddr-ng/translate';
import { DdrTheme } from 'ddr-ng/types';
import { ProfileHeader } from '../profile-header/profile-header';
import { Sidebar } from '../sidebar/sidebar';

@Component({
  selector: 'app-content',
  imports: [
    RouterOutlet,
    DdrToggleComponent,
    DdrCardComponent,
    DdrLanguageSwitchComponent,
    DdrTranslatePipe,
    ProfileHeader,
    Sidebar
  ],
  templateUrl: './content.html',
  styleUrl: './content.scss',
  encapsulation: ViewEncapsulation.None
})
export class Content {

  private ddrThemeService: DdrThemeService = inject(DdrThemeService);
  private ddrTranslateService: DdrTranslateService = inject(DdrTranslateService);
  private meta: Meta = inject(Meta);

  public isDarkTheme: Signal<boolean> = computed(() => this.ddrThemeService.currentTheme() == 'ddr-dark');

  changeTheme(value: boolean) {
    const theme: DdrTheme = value ? 'ddr-dark' : 'ddr-light';
    this.ddrThemeService.setTheme(theme);
  }

  changeLanguage() {
    this.meta.updateTag({
      name: 'description',
      content: this.ddrTranslateService.getTranslate('meta.description')
    });
  }
}
