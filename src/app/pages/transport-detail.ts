import { TranslatePipe } from '../i18n/translate.pipe';
import { TranslateService } from '../i18n/translate.service';
import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TransportGroup } from '../transport-data';
@Component({ selector: 'app-transport-detail', imports: [TranslatePipe, RouterLink], templateUrl: './transport-detail.html', styleUrl: './transport.scss', host: { '(document:keydown)': 'onKeydown($event)' } })
export class TransportDetail {
  readonly i18n = inject(TranslateService);

  readonly group = inject(ActivatedRoute).snapshot.data['transport'] as TransportGroup;
  readonly photos = this.group.photos;
  readonly selectedIndex = signal(0);
  readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('photoDialog');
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
