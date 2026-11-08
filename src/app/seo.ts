import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

@Injectable()
export class PageTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  override updateTitle(snapshot: RouterStateSnapshot): void {
    const title = this.buildTitle(snapshot) ?? 'Відкрий Трансильванію';
    let route = snapshot.root;
    while (route.firstChild) route = route.firstChild;
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: route.data['description'] ?? '' });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: route.data['description'] ?? '' });
    this.meta.updateTag({ property: 'og:locale', content: 'uk_UA' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
  }
}
