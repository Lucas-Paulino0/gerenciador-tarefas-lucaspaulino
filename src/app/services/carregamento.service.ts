import { Injectable, computed, signal } from '@angular/core';

// Conta as requisições HTTP em andamento. Alimentado pelo carregamentoInterceptor.
@Injectable({ providedIn: 'root' })
export class CarregamentoService {
  private readonly pendentes = signal(0);
  readonly carregando = computed(() => this.pendentes() > 0);

  iniciar(): void {
    this.pendentes.update((n) => n + 1);
  }

  terminar(): void {
    this.pendentes.update((n) => Math.max(0, n - 1));
  }
}
