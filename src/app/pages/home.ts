import { TranslatePipe } from '../i18n/translate.pipe';
import { TranslateService } from '../i18n/translate.service';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { places } from '../places';

@Component({
  selector: 'app-home',
  imports: [TranslatePipe, RouterLink],
  templateUrl: './home.html',
})
export class Home {
  readonly i18n = inject(TranslateService);
 readonly places = places; }
