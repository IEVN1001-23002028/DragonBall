import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Personaje } from './modelos';

@Injectable({ providedIn: 'root' })
export class DragonApi {
  private elCartero = inject(HttpClient);
  private direccion = 'https://dragonball-api.com/api/characters';

  traerATodosLosMonos(): Observable<Personaje[]> {
    return this.elCartero
      .get<{ items: Personaje[] }>(this.direccion + '?limit=100')
      .pipe(map((respuesta) => respuesta.items));
  }

  traerUnMono(id: number): Observable<Personaje> {
    return this.elCartero.get<Personaje>(this.direccion + '/' + id);
  }
}
