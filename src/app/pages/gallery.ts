import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { galleryPhotos } from '../gallery-photos';

@Component({
  selector: 'app-gallery',
  host: { '(document:keydown)': 'onKeydown($event)' },
  template: `<section class="container page-intro"><p class="eyebrow">Моменти, які хочеться зберегти</p><h1>Трансильванія в кадрі</h1><p class="page-description">Наші справжні світлини з подорожей: прогулянки, замкові дворики, краєвиди та маленькі відкриття в дорозі.</p><p class="gallery-count">{{ photos.length }} світлин · Натисніть на фото, щоб роздивитися ближче</p></section>
  <section class="container travel-gallery" aria-label="Наші фотографії з подорожей">@for (photo of photos; track photo.id; let i = $index) {
    <figure [id]="photo.id"><button type="button" class="travel-photo" (contextmenu)="$event.preventDefault()" (click)="open(i)" [attr.aria-label]="'Збільшити фото ' + (i + 1) + ': ' + photo.alt"><img draggable="false" (dragstart)="$event.preventDefault()" [src]="photo.thumbnail" [alt]="photo.alt" [width]="photo.width" [height]="photo.height" loading="lazy" decoding="async"></button></figure>
  }</section>
  <dialog #lightbox class="lightbox travel-lightbox" (click)="closeOnBackdrop($event)" aria-label="Перегляд фотографій"><div class="lightbox-toolbar"><span aria-live="polite">Фото {{ selectedIndex() + 1 }} з {{ photos.length }}</span><button autofocus type="button" class="lightbox-close" (click)="lightbox.close()">Закрити ✕</button></div>@if (selected; as photo) {<img draggable="false" (contextmenu)="$event.preventDefault()" (dragstart)="$event.preventDefault()" [src]="photo.image" [alt]="photo.alt"><div class="lightbox-controls"><button type="button" (click)="move(-1)" aria-label="Попередня фотографія">← Попередня</button><button type="button" (click)="move(1)" aria-label="Наступна фотографія">Наступна →</button></div>}</dialog>`
})
export class Gallery {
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
