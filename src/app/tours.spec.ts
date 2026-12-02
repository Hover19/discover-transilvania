import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { BOOKING_TRANSPORT, BookingRequest } from './booking';
import { BookingDialog } from './booking-dialog';
import { routes } from './app.routes';
import { tours } from './tours';
import { TranslateService } from './i18n/translate.service';

describe('Tour catalogue', () => {
  it('opens each unique tour and binds both order buttons to its booking form', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    expect(new Set(tours.map(t => t.id)).size).toBe(7);
    for (const tour of tours) {
      await harness.navigateByUrl(`/tours/${tour.slug}`);
      const page = harness.routeNativeElement!;
      expect(page.querySelector('h1')?.textContent).toBe(TestBed.inject(TranslateService).t(tour.title));
      expect(page.querySelectorAll('.tour-heading button, .tour-final button').length).toBe(2);
      expect(page.querySelector('.booking-id')?.textContent).toContain(tour.id);
      expect(page.querySelector('#booking-tour')?.textContent).toContain(TestBed.inject(TranslateService).t(tour.title));
    }
    await harness.navigateByUrl('/tours/nonexistent-tour');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Сторінку не знайдено');
  });
});

describe('Tour booking', () => {
  function createForm(index = 0) {
    const fixture = TestBed.createComponent(BookingDialog);
    fixture.componentRef.setInput('tour', tours[index]);
    fixture.detectChanges();
    return fixture;
  }

  it('validates required fields, phone, integer traveler count and optional email', () => {
    const form = createForm().componentInstance.form;
    expect(form.invalid).toBe(true);
    form.setValue({ name: '   ', phone: 'abc', travelers: 1.5, email: 'bad' });
    expect(form.controls.name.invalid).toBe(true);
    expect(form.controls.phone.invalid).toBe(true);
    expect(form.controls.travelers.invalid).toBe(true);
    expect(form.controls.email.invalid).toBe(true);
    form.setValue({ name: 'Олена', phone: '+380 (67) 123-45-67', travelers: 2, email: '' });
    expect(form.valid).toBe(true);
    form.controls.travelers.setValue(0);
    expect(form.invalid).toBe(true);
  });

  it('does not claim success before a transport is configured', async () => {
    const component = createForm().componentInstance;
    component.form.setValue({ name: 'Олена', phone: '+380671234567', travelers: 2, email: '' });
    await component.submit();
    expect(component.status()).toBe('not-configured');
  });

  it('sends the correct stable tour identity and waits for server acceptance', async () => {
    const requests: BookingRequest[] = [];
    let accept: (() => void) | undefined;
    TestBed.configureTestingModule({ providers: [{ provide: BOOKING_TRANSPORT, useValue: (request: BookingRequest) => {
      requests.push(request);
      return new Promise<void>(resolve => { accept = resolve; });
    } }] });
    const component = createForm(5).componentInstance;
    component.form.setValue({ name: ' Олена ', phone: '+380671234567', travelers: 3, email: '' });
    const pending = component.submit();
    expect(component.busy()).toBe(true);
    expect(component.status()).toBe('idle');
    await component.submit(); // repeated click must not create a duplicate request
    expect(requests.length).toBe(1);
    expect(requests[0]).toEqual({ tourId: 'DT-006', tourSlug: tours[5].slug, tourTitle: TestBed.inject(TranslateService).t(tours[5].title, {}, 'ua'), name: 'Олена', phone: '+380671234567', travelers: 3 });
    accept!();
    await pending;
    expect(component.status()).toBe('sent');
  });

  it('keeps entered data and shows an error if the transport fails', async () => {
    TestBed.configureTestingModule({ providers: [{ provide: BOOKING_TRANSPORT, useValue: async () => { throw new Error('Unavailable'); } }] });
    const component = createForm().componentInstance;
    component.form.setValue({ name: 'Олена', phone: '+380671234567', travelers: 1, email: 'olena@example.com' });
    await component.submit();
    expect(component.status()).toBe('error');
    expect(component.form.controls.email.value).toBe('olena@example.com');
    expect(component.busy()).toBe(false);
  });
});
