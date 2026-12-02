import { TranslatePipe } from '../i18n/translate.pipe';
import { TranslateService } from '../i18n/translate.service';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { transportGroups } from '../transport-data';
@Component({ selector: 'app-transport', imports: [TranslatePipe, RouterLink], templateUrl: './transport.html', styleUrl: './transport-cards.scss' })
export class Transport {
  readonly i18n = inject(TranslateService);
 readonly groups = transportGroups; }
