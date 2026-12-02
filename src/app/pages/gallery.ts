import { TranslatePipe } from '../i18n/translate.pipe';
import { TranslateService } from '../i18n/translate.service';
import { Component, ElementRef, signal, viewChild, inject } from '@angular/core';
import { galleryPhotos } from '../gallery-photos';

@Component({ imports: [TranslatePipe],
  selector: 'app-gallery',
  host: { '(document:keydown)': 'onKeydown($event)' },
  template: `<section class="container page-intro"><p class="eyebrow">{{ 'text.moments_worth_keeping' | translate }}</p><h1>{{ 'text.transylvania_in_pictures' | translate }}</h1><p class="page-description">{{ 'text.our_own_travel_photos_walks_castle_courtyards' | translate }}</p><p class="gallery-count">{{ (photos.length) | translate }} {{ 'text.photos_select_a_photo_for_a_closer' | translate }}</p></section>
  <section class="container travel-gallery" [attr.aria-label]="'text.our_travel_photographs' | translate">@for (photo of photos; track photo.id; let i = $index) {
    <figure [id]="photo.id"><button type="button" class="travel-photo" (contextmenu)="$event.preventDefault()" (click)="open(i)" [attr.aria-label]="(i18n.t('text.enlarge_photo') + (i + 1) + ': ' + i18n.t(photo.alt)) | translate"><img draggable="false" (dragstart)="$event.preventDefault()" [src]="photo.thumbnail" [alt]="(i18n.t(photo.alt)) | translate" [width]="photo.width" [height]="photo.height" loading="lazy" decoding="async"></button></figure>
  }</section>
  <dialog #lightbox class="lightbox travel-lightbox" (click)="closeOnBackdrop($event)" [attr.aria-label]="'text.photo_viewer' | translate"><div class="lightbox-toolbar"><span aria-live="polite">{{ 'text.photo' | translate }} {{ (selectedIndex() + 1) | translate }} {{ 'text.of' | translate }} {{ (photos.length) | translate }}</span><button autofocus type="button" class="lightbox-close" (click)="lightbox.close()">{{ 'text.close' | translate }}</button></div>@if (selected; as photo) {<img draggable="false" (contextmenu)="$event.preventDefault()" (dragstart)="$event.preventDefault()" [src]="photo.image" [alt]="(i18n.t(photo.alt)) | translate"><div class="lightbox-controls"><button type="button" (click)="move(-1)" [attr.aria-label]="'text.previous_photo' | translate">{{ 'text.previous' | translate }}</button><button type="button" (click)="move(1)" [attr.aria-label]="'text.next_photo' | translate">{{ 'text.next' | translate }}</button></div>}</dialog>`
})
export class Gallery {
  readonly i18n = inject(TranslateService);

  readonly photos = galleryPhotos;
  readonly selectedIndex = signal(0);
  readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('lightbox');
  get selected() { return this.photos[this.selectedIndex()]; }
  open(index: number) { this.selectedIndex.set(index); this.dialog().nativeElement.showModal(); }
  move(step: number) { this.selectedIndex.update(index => (index + step + this.photos.length) % this.photos.length); }
  onKeydown(event: KeyboardEvent) {
    if (!this.dialog().nativeElement.open) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); this.move(-1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); this.move(1); }
  }
  closeOnBackdrop(event: MouseEvent) { if (event.target === this.dialog().nativeElement) this.dialog().nativeElement.close(); }
}
