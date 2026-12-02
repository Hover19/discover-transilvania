import { TranslatePipe } from './i18n/translate.pipe';
import { TranslateService } from './i18n/translate.service';
import { Component, ElementRef, inject, input, signal, viewChild } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { BookingService } from './booking';
import { Tour } from './tours';

export function phoneValidator(control: AbstractControl): ValidationErrors | null {
  const value = String(control.value ?? '').trim();
  const digits = value.replace(/\D/g, '');
  return /^\+?[\d\s()\-]+$/.test(value) && digits.length >= 9 && digits.length <= 15 ? null : { phone: true };
}
function nameValidator(control: AbstractControl): ValidationErrors | null {
  return String(control.value ?? '').trim().length >= 2 ? null : { name: true };
}
function integerValidator(control: AbstractControl): ValidationErrors | null {
  return Number.isInteger(control.value) ? null : { integer: true };
}
@Component({ selector: 'app-booking-dialog', imports: [TranslatePipe, ReactiveFormsModule], templateUrl: './booking-dialog.html' })
export class BookingDialog {
  readonly i18n = inject(TranslateService);

  readonly tour = input.required<Tour>();
  readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly booking = inject(BookingService);
  readonly busy = signal(false);
  readonly status = signal<'idle' | 'not-configured' | 'sent' | 'error'>('idle');
  readonly form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, nameValidator, Validators.maxLength(100)] }),
    phone: new FormControl('', { nonNullable: true, validators: [Validators.required, phoneValidator] }),
    travelers: new FormControl<number | null>(1, [Validators.required, Validators.min(1), Validators.max(100), integerValidator]),
    email: new FormControl('', { nonNullable: true, validators: [Validators.email, Validators.maxLength(254)] }),
  });
  open(): void {
    this.form.reset({ name: '', phone: '', travelers: 1, email: '' });
    this.status.set('idle');
    this.dialog().nativeElement.showModal();
  }
  close(): void { if (!this.busy()) this.dialog().nativeElement.close(); }
  backdrop(event: MouseEvent): void { if (event.target === this.dialog().nativeElement) this.close(); }
  async submit(): Promise<void> {
    if (this.busy()) return;
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const value = this.form.getRawValue();
    const tour = this.tour();
    this.busy.set(true); this.status.set('idle');
    try {
      const result = await this.booking.submit({ tourId: tour.id, tourSlug: tour.slug, tourTitle: this.i18n.t(tour.title, {}, 'ua'), name: value.name.trim(), phone: value.phone.trim(), travelers: value.travelers!, ...(value.email.trim() ? { email: value.email.trim() } : {}) });
      this.status.set(result);
    } catch { this.status.set('error'); }
    finally { this.busy.set(false); }
  }
}
