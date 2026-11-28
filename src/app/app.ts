import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { DragonApi } from './dragon-api.service';
import { Personaje } from './modelos';
import { Tarjeta } from './tarjeta/tarjeta';

@Component({
  selector: 'app-root',
  imports: [Tarjeta],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private elMensajero = inject(DragonApi);

  todosLosMonos = signal<Personaje[]>([]);     
  loQueEscribioElUsuario = signal('');           
  estamosCargando = signal(true);                
  ups_Fallo = signal(false);                    
  elElegido = signal<Personaje | null>(null);    
  cargandoElDetalle = signal(false);

  losQueSeVen = computed(() => {
    const busqueda = this.limpiarTexto(this.loQueEscribioElUsuario());
    return this.todosLosMonos().filter((mono) =>
      this.limpiarTexto(mono.name).includes(busqueda)
    );
  });

  ngOnInit() {
    this.traerLosMonos();
  }

  traerLosMonos() {
    this.estamosCargando.set(true);
    this.ups_Fallo.set(false);

    this.elMensajero.traerATodosLosMonos().subscribe({
      next: (monos) => {
        this.todosLosMonos.set(monos);
        this.estamosCargando.set(false);
      },
      error: () => {
        this.ups_Fallo.set(true);
        this.estamosCargando.set(false);
      },
    });
  }

  alEscribir(evento: Event) {
    const caja = evento.target as HTMLInputElement;
    this.loQueEscribioElUsuario.set(caja.value);
  }

  abrirDetalle(mono: Personaje) {
    this.elElegido.set(mono);
    this.cargandoElDetalle.set(true);

    this.elMensajero.traerUnMono(mono.id).subscribe({
      next: (monoCompleto) => {
        this.elElegido.set(monoCompleto);
        this.cargandoElDetalle.set(false);
      },
      error: () => this.cargandoElDetalle.set(false),
    });
  }

  cerrarDetalle() {
    this.elElegido.set(null);
  }

  irAlInicio() {
    this.loQueEscribioElUsuario.set('');
    this.elElegido.set(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private limpiarTexto(texto: string): string {
    return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  }
}
