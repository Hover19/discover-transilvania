import { TourPrice } from '../tour-price';
import { TranslatePipe } from '../i18n/translate.pipe';
import { TranslateService } from '../i18n/translate.service';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { publishedTours } from '../tours';
@Component({ selector: 'app-tours', imports: [TranslatePipe, RouterLink, TourPrice], template: `<section class="container page-intro"><p class="eyebrow">{{ 'text.your_next_story' | translate }}</p><h1>{{ 'text.our_tours' | translate }}</h1><p class="page-description">{{ 'text.castles_culinary_discoveries_thermal_relaxation_and_winter' | translate }}</p></section>
<section class="container tour-grid" [attr.aria-label]="'text.tour_catalogue' | translate">@for (tour of tours; track tour.id) {
<article class="tour-card"><a class="tour-cover" [routerLink]="['/tours', tour.slug]" [attr.aria-label]="(i18n.t(tour.title)) | translate"><img [src]="tour.image" [alt]="(i18n.t(tour.alt)) | translate" width="700" height="500" loading="lazy"></a><div class="tour-card-body"><p class="eyebrow">{{ (tour.category) | translate }}</p><h2><a [routerLink]="['/tours', tour.slug]">{{ (tour.title) | translate }}</a></h2><p class="tour-summary">{{ (tour.summary) | translate }}</p><div class="tour-meta"><span>{{ (tour.duration) | translate }}</span><span>{{ (tour.dates) | translate }}</span></div><p class="tour-price">{{ 'text.price' | translate }} <app-tour-price [tour]="tour" /></p><a class="text-link" [routerLink]="['/tours', tour.slug]">{{ 'text.itinerary_and_details' | translate }}</a></div></article>
}</section>` })
export class Tours {
  readonly i18n = inject(TranslateService);
 readonly tours = publishedTours; }
