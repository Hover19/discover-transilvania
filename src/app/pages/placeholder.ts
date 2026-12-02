import { TranslatePipe } from '../i18n/translate.pipe';
import { TranslateService } from '../i18n/translate.service';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-placeholder', imports: [TranslatePipe, RouterLink],
  template: `<section class="container page-intro"><p class="eyebrow">{{ (data['eyebrow']) | translate }}</p><h1>{{ (data['heading']) | translate }}</h1><p class="page-description">{{ (data['description']) | translate }}</p></section>
  <section class="container empty-state"><span class="empty-symbol" aria-hidden="true">{{ (data['symbol']) | translate }}</span><h2>{{ (data['emptyTitle']) | translate }}</h2><p>{{ (data['emptyText']) | translate }}</p><a class="text-link" routerLink="/gallery">{{ 'text.get_inspired_by_transylvania' | translate }}</a></section>`
})
export class Placeholder {
  readonly i18n = inject(TranslateService);
 readonly data = inject(ActivatedRoute).snapshot.data; }
