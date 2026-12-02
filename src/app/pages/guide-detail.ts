import { TranslatePipe } from '../i18n/translate.pipe';
import { TranslateService } from '../i18n/translate.service';
import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Guide, GuideCertificate } from '../guides-data';
@Component({ selector: 'app-guide-detail', imports: [TranslatePipe, RouterLink], templateUrl: './guide-detail.html', styleUrl: './guides.scss' })
export class GuideDetail {
  readonly i18n = inject(TranslateService);

  readonly guide = inject(ActivatedRoute).snapshot.data['guide'] as Guide;
  readonly selected = signal<GuideCertificate | null>(null);
  readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('certificateDialog');
  open(certificate: GuideCertificate): void { this.selected.set(certificate); this.dialog().nativeElement.showModal(); }
  closeOnBackdrop(event: MouseEvent): void { if (event.target === this.dialog().nativeElement) this.dialog().nativeElement.close(); }
}
