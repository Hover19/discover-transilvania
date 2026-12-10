import { Component, computed, inject, input } from '@angular/core';
import { TranslatePipe } from './i18n/translate.pipe';
import { TranslateService } from './i18n/translate.service';
import { Tour } from './tours';

@Component({
  selector: 'app-tour-price',
  imports: [TranslatePipe],
  template: `<strong>{{ label() }}</strong>@if (tour().priceNote) {<span class="price-note">{{ tour().priceNote | translate }}</span>}`,
  styles: `:host { display: inline; } .price-note { display: block; margin-top: 8px; font-size: 13px; font-weight: 400; color: var(--muted); line-height: 1.5; }`,
})
export class TourPrice {
  readonly tour = input.required<Tour>();
  private readonly i18n = inject(TranslateService);
  readonly label = computed(() => {
    const price = this.tour().priceFrom;
    return price === undefined ? this.i18n.t('pricing.onRequest') : this.i18n.t('pricing.from', { amount: new Intl.NumberFormat(this.i18n.locale()).format(price) });
  });
}
