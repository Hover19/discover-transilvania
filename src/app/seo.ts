import { Injectable, effect, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { TranslateService } from './i18n/translate.service';

@Injectable()
export class PageTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly i18n = inject(TranslateService);
  private snapshot?: RouterStateSnapshot;
  constructor() {
    super();
    effect(() => {
      this.i18n.language();
      if (this.snapshot) this.applyMetadata(this.snapshot);
    });
  }
  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.snapshot = snapshot;
    this.applyMetadata(snapshot);
  }
  private applyMetadata(snapshot: RouterStateSnapshot): void {
    let route = snapshot.root;
    while (route.firstChild) route = route.firstChild;
    const translate = (key: unknown) => this.i18n.t(key);
    const data = route.data;
    const title = (this.buildTitle(snapshot) ?? 'text.discover_transylvania').split(' | ').map(translate).join(' | ');
    let description = translate(data['description']);
    if (data['tour']) description = translate(data['tour'].summary);
    if (data['transport']) description = translate(data['transport'].description);
    if (data['guide']) {
      const guide = data['guide'];
      description = `${translate(guide.name)} — ${translate(guide.role)}. ${translate(guide.summary)}`;
    }
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:locale', content: this.i18n.language() === 'ua' ? 'uk_UA' : 'en_GB' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
  }
}
