import { TranslatePipe } from '../i18n/translate.pipe';
import { TranslateService } from '../i18n/translate.service';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { guides } from '../guides-data';
@Component({ selector: 'app-guides', imports: [TranslatePipe, RouterLink], templateUrl: './guides.html', styleUrl: './guide-cards.scss' })
export class Guides {
  readonly i18n = inject(TranslateService);
 readonly guides = guides; }
