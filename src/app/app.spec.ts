import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Meta, Title } from '@angular/platform-browser';
import { TitleStrategy } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { PageTitleStrategy } from './seo';

describe('Site navigation', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter(routes), { provide: TitleStrategy, useClass: PageTitleStrategy }] }));
  it('prerenderable pages have distinct headings and metadata', async () => {
    const harness = await RouterTestingHarness.create();
    for (const [url, heading] of [['/', 'Ближче до казки.'], ['/tours', 'Наші тури'], ['/guides', 'Наші екскурсоводи'], ['/transport', 'Наш транспорт'], ['/gallery', 'Трансильванія в кадрі'], ['/contacts', 'Контакти'], ['/missing', 'Сторінку не знайдено']]) {
      await harness.navigateByUrl(url);
      expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain(heading);
      expect(TestBed.inject(Title).getTitle()).toContain('Трансильванію');
      expect(TestBed.inject(Meta).getTag('name="description"')?.content.length).toBeGreaterThan(20);
    }
  });
  it('provides mobile menu state and all requested navigation links', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('.menu-toggle');
    expect(button.getAttribute('aria-expanded')).toBe('false');
    button.click(); fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    const links: NodeListOf<HTMLAnchorElement> = fixture.nativeElement.querySelectorAll('nav a');
    expect(Array.from(links).map(link => link.textContent)).toEqual(['Головна', 'Наші тури', 'Наші екскурсоводи', 'Наш транспорт', 'Галерея', 'Контакти']);
    links[2].click(); fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });
});
