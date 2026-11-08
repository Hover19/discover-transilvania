import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({ selector: 'app-not-found', imports: [RouterLink], template: `<section class="container page-intro"><p class="eyebrow">404 · Трохи збилися зі шляху</p><h1>Сторінку не знайдено</h1><p class="page-description">Повернімося туди, де починаються подорожі.</p><a class="button button-dark" routerLink="/">На головну ↗</a></section>` })
export class NotFound {}
