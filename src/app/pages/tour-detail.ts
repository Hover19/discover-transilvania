import { TranslatePipe } from '../i18n/translate.pipe';
import { TranslateService } from '../i18n/translate.service';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BookingDialog } from '../booking-dialog';
import { TOUR_PRICE, Tour } from '../tours';
@Component({ selector: 'app-tour-detail', imports: [TranslatePipe, RouterLink, BookingDialog], templateUrl: './tour-detail.html' })
export class TourDetail {
  readonly i18n = inject(TranslateService);

  readonly tour = inject(ActivatedRoute).snapshot.data['tour'] as Tour;
  readonly price = TOUR_PRICE;
}
