import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../i18n/translate.pipe';
@Component({ selector: 'app-contacts', imports: [RouterLink, TranslatePipe], templateUrl: './contacts.html', styleUrl: './contacts.scss' })
export class Contacts {
  readonly email = 'discover-transylvania@ukr.net';
  readonly emailLink = 'mailto:' + this.email;
  readonly career = [
    { period: '2011–2012', title: 'contacts.job1' },
    { period: '2012–2013', title: 'contacts.job2' },
    { period: '2013–2016', title: 'contacts.job3' },
    { period: 'contacts.present', title: 'contacts.job4' },
  ];
}
