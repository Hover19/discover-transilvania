import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-placeholder', imports: [RouterLink],
  template: `<section class="container page-intro"><p class="eyebrow">{{ data['eyebrow'] }}</p><h1>{{ data['heading'] }}</h1><p class="page-description">{{ data['description'] }}</p></section>
  <section class="container empty-state"><span class="empty-symbol" aria-hidden="true">{{ data['symbol'] }}</span><h2>{{ data['emptyTitle'] }}</h2><p>{{ data['emptyText'] }}</p><a class="text-link" routerLink="/gallery">Надихнутися Трансильванією ↗</a></section>`
})
export class Placeholder { readonly data = inject(ActivatedRoute).snapshot.data; }
