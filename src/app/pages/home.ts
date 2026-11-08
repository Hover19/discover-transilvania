import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { places } from '../places';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
})
export class Home { readonly places = places; }
