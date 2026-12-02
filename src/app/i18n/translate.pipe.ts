import { Pipe, PipeTransform, inject } from '@angular/core';
import { TranslateService } from './translate.service';

@Pipe({ name: 'translate', standalone: true, pure: false })
export class TranslatePipe implements PipeTransform {
  private readonly service = inject(TranslateService);
  transform(value: unknown, params: Record<string, string | number> = {}): string {
    return this.service.t(value, params);
  }
}
