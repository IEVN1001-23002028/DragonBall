import { Component, input, output } from '@angular/core';
import { Personaje } from '../modelos';

@Component({
  selector: 'app-tarjeta',
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.css',
})
export class Tarjeta {
  elMono = input.required<Personaje>();   // lo que nos manda el papa (app)
  leDieronClic = output<void>();          // el aviso que le mandamos al papa
}
