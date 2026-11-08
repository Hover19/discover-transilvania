import { Injectable, InjectionToken, inject } from '@angular/core';

export interface BookingRequest {
  tourId: string;
  tourSlug: string;
  tourTitle: string;
  name: string;
  phone: string;
  travelers: number;
  email?: string;
}
export type BookingTransport = (request: BookingRequest) => Promise<void>;
// SMTP belongs on the server. A future HTTP adapter will send this payload to an API.
export const BOOKING_TRANSPORT = new InjectionToken<BookingTransport>('BOOKING_TRANSPORT');
@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly transport = inject(BOOKING_TRANSPORT, { optional: true });
  async submit(request: BookingRequest): Promise<'sent' | 'not-configured'> {
    if (!this.transport) return 'not-configured';
    await this.transport(request);
    return 'sent';
  }
}
