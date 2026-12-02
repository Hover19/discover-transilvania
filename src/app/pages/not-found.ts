import { TranslatePipe } from '../i18n/translate.pipe';
import { TranslateService } from '../i18n/translate.service';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({ selector: 'app-not-found', imports: [TranslatePipe, RouterLink], template: `<section class="container page-intro"><p class="eyebrow">{{ 'text.404_a_little_off_the_beaten_track' | translate }}</p><h1>{{ 'text.page_not_found' | translate }}</h1><p class="page-description">{{ 'text.let_s_return_to_where_the_journey' | translate }}</p><a class="button button-dark" routerLink="/">{{ 'text.back_to_home' | translate }}</a></section>` })
export class NotFound {
  readonly i18n = inject(TranslateService);
}
