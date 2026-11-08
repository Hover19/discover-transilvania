import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { tours, TOUR_PRICE } from '../tours';
@Component({ selector: 'app-tours', imports: [RouterLink], template: `<section class="container page-intro"><p class="eyebrow">Ваша наступна історія</p><h1>Наші тури</h1><p class="page-description">Замки, гастрономічні відкриття, термальний відпочинок і зимові пригоди. Оберіть подорож у своєму ритмі.</p></section>
<section class="container tour-grid" aria-label="Каталог турів">@for (tour of tours; track tour.id) {
<article class="tour-card"><a class="tour-cover" [routerLink]="['/tours', tour.slug]" [attr.aria-label]="tour.title"><img [src]="tour.image" [alt]="tour.alt" width="700" height="500" loading="lazy"></a><div class="tour-card-body"><p class="eyebrow">{{ tour.category }}</p><h2><a [routerLink]="['/tours', tour.slug]">{{ tour.title }}</a></h2><p class="tour-summary">{{ tour.summary }}</p><div class="tour-meta"><span>{{ tour.duration }}</span><span>{{ tour.dates }}</span></div><p class="tour-price">Вартість: <strong>{{ price }}</strong></p><a class="text-link" [routerLink]="['/tours', tour.slug]">Програма та подробиці ↗</a></div></article>
}</section>` })
export class Tours { readonly tours = tours; readonly price = TOUR_PRICE; }
