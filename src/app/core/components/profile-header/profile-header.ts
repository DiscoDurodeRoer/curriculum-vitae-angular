import { Component, inject, Signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { DdrButtonComponent } from 'ddr-ng/components/button';
import { DdrTranslatePipe, DdrTranslateService } from 'ddr-ng/translate';
import { Download } from '../../services/download';
import { GoogleAnalytics } from '../../services/google-analytics';
import { pathFolderCV } from '../../../features/curriculum-vitae/curriculum-vitae.constants';

@Component({
  selector: 'app-profile-header',
  imports: [
    NgOptimizedImage,
    DdrButtonComponent,
    DdrTranslatePipe
  ],
  templateUrl: './profile-header.html',
  styleUrl: './profile-header.scss'
})
export class ProfileHeader {

  private download: Download = inject(Download);
  private analytics: GoogleAnalytics = inject(GoogleAnalytics);
  private ddrTranslateService: DdrTranslateService = inject(DdrTranslateService);

  public currentLanguage: Signal<string | null> = this.ddrTranslateService.currentLanguage;

  downloadCV() {
    this.download.downloadFile(
      `${pathFolderCV}/cv-${this.currentLanguage()}.pdf`,
      `CV_Fernando_Urena_Gomez_${this.currentLanguage()?.toUpperCase()}.pdf`
    ).subscribe({
      next: () => this.analytics.trackCVDownload(`cv-${this.currentLanguage()}.pdf`)
    });
  }

}
