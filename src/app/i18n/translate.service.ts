import { DOCUMENT } from '@angular/common';
import { Injectable, afterNextRender, computed, effect, inject, signal } from '@angular/core';
import ua from './ua.json';
import en from './en.json';

export type Language = 'ua' | 'en';
export const LANGUAGE_STORAGE_KEY = 'discover-transilvania.language';
const dictionaries: Record<Language, Readonly<Record<string, string>>> = { ua, en };

@Injectable({ providedIn: 'root' })
export class TranslateService {
  private readonly document = inject(DOCUMENT);
  private readonly currentLanguage = signal<Language>('ua');
  readonly language = this.currentLanguage.asReadonly();
  readonly locale = computed(() => this.language() === 'ua' ? 'uk-UA' : 'en-GB');

  constructor() {
    effect(() => this.document.documentElement.setAttribute('lang', this.language() === 'ua' ? 'uk' : 'en'));
    // Restore only after hydration. The server and initial browser render always use Ukrainian.
    afterNextRender(() => {
      try {
        const stored = this.document.defaultView?.localStorage.getItem(LANGUAGE_STORAGE_KEY);
        if (stored === 'ua' || stored === 'en') this.currentLanguage.set(stored);
      } catch { /* Storage may be unavailable in private or restricted browsers. */ }
    });
  }

  setLanguage(language: Language): void {
    if (language !== 'ua' && language !== 'en') return;
    this.currentLanguage.set(language);
    try { this.document.defaultView?.localStorage.setItem(LANGUAGE_STORAGE_KEY, language); }
    catch { /* Switching remains available without persistent storage. */ }
  }

  t(value: unknown, params: Record<string, string | number> = {}, language: Language = this.language()): string {
    if (value === null || value === undefined) return '';
    const key = String(value);
    const text = dictionaries[language][key] ?? dictionaries.ua[key] ?? key;
    return text.replace(/{{\s*(\w+)\s*}}/g, (match, name: string) => Object.hasOwn(params, name) ? String(params[name]) : match);
  }
}
