import { TestBed } from '@angular/core/testing';
import { provideRouter, TitleStrategy } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Meta, Title } from '@angular/platform-browser';
import { App } from '../app';
import { routes } from '../app.routes';
import { tours } from '../tours';
import { BookingDialog } from '../booking-dialog';
import { BOOKING_TRANSPORT, BookingRequest } from '../booking';
import { PageTitleStrategy } from '../seo';
import { LANGUAGE_STORAGE_KEY, TranslateService } from './translate.service';
import ua from './ua.json';
import en from './en.json';

describe('Runtime translations', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter(routes), { provide: TitleStrategy, useClass: PageTitleStrategy }] });
  });

  it('has a complete English dictionary with no untranslated Ukrainian entries', () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(ua).sort());
    for (const [key, value] of Object.entries(en)) {
      expect(value.trim().length, key).toBeGreaterThan(0);
      expect(value, key).not.toMatch(/[А-Яа-яІіЇїЄєҐґ]/u);
    }
  });

  it('switches every route and its metadata without untranslated content or exposed keys', async () => {
    const harness = await RouterTestingHarness.create();
    const service = TestBed.inject(TranslateService);
    for (const route of routes.filter(route => route.path !== '**')) {
      service.setLanguage('ua');
      await harness.navigateByUrl('/' + route.path);
      harness.detectChanges();
      const uaHeading = harness.routeNativeElement?.querySelector('h1')?.textContent;
      expect(uaHeading, route.path).toMatch(/[А-Яа-яІіЇїЄєҐґ]/u);
      service.setLanguage('en');
      harness.detectChanges();
      await harness.fixture.whenStable();
      const element = harness.routeNativeElement!;
      const text = element.textContent ?? '';
      expect(text, route.path).not.toMatch(/[А-Яа-яІіЇїЄєҐґ]/u);
      expect(text, route.path).not.toMatch(/text\.[a-z_]+/);
      for (const node of element.querySelectorAll('[alt], [aria-label]')) {
        expect((node.getAttribute('alt') ?? '') + (node.getAttribute('aria-label') ?? ''), route.path).not.toMatch(/[А-Яа-яІіЇїЄєҐґ]|text\.[a-z_]+/u);
      }
      expect(TestBed.inject(Title).getTitle(), route.path).not.toMatch(/[А-Яа-яІіЇїЄєҐґ]|text\.[a-z_]+/u);
      expect(TestBed.inject(Meta).getTag('name="description"')?.content, route.path).not.toMatch(/[А-Яа-яІіЇїЄєҐґ]|text\.[a-z_]+/u);
      expect(TestBed.inject(Meta).getTag('property="og:locale"')?.content).toBe('en_GB');
      service.setLanguage('ua');
      harness.detectChanges();
      expect(element.querySelector('h1')?.textContent, route.path).toBe(uaHeading);
    }
  });

  it('provides an accessible language switcher and saves the selection', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const buttons: NodeListOf<HTMLButtonElement> = fixture.nativeElement.querySelectorAll('.language-switcher button');
    buttons[1].click(); fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('nav a').textContent).toBe('Home');
    expect(buttons[1].getAttribute('aria-pressed')).toBe('true');
    expect(document.documentElement.lang).toBe('en');
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('en');
    buttons[0].click(); fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('nav a').textContent).toBe('Головна');
    expect(document.documentElement.lang).toBe('uk');
  });

  it('restores a saved language after the initial render', async () => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, 'en');
    const service = TestBed.inject(TranslateService);
    expect(service.language()).toBe('ua');
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(service.language()).toBe('en');
  });

  it('keeps entered booking details and canonical tour identity when language changes', async () => {
    const requests: BookingRequest[] = [];
    TestBed.overrideProvider(BOOKING_TRANSPORT, { useValue: async (request: BookingRequest) => { requests.push(request); } });
    const fixture = TestBed.createComponent(BookingDialog);
    fixture.componentRef.setInput('tour', tours[0]);
    fixture.detectChanges();
    fixture.componentInstance.form.setValue({ name: 'Олена', phone: '+380671234567', travelers: 2, email: '' });
    const service = TestBed.inject(TranslateService);
    service.setLanguage('en'); fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('label').textContent).toContain('Name');
    expect(fixture.componentInstance.form.controls.name.value).toBe('Олена');
    await fixture.componentInstance.submit();
    expect(requests[0].tourId).toBe('DT-001');
    expect(requests[0].tourTitle).toBe(service.t(tours[0].title, {}, 'ua'));
  });

  it('falls back safely for missing keys and non-text values', () => {
    const service = TestBed.inject(TranslateService);
    expect(service.t('missing.key')).toBe('missing.key');
    expect(service.t(7)).toBe('7');
    expect(service.t(null)).toBe('');
  });
});
