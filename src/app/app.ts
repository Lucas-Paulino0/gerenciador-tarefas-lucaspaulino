import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TemaToggle } from './components/tema-toggle/tema-toggle';
import { CarregamentoService } from './services/carregamento.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, TemaToggle],
  template: `
    @if (carregamento.carregando()) {
      <div class="fixed inset-x-0 top-0 z-20 h-1 animate-pulse bg-marca-500" role="progressbar" aria-label="Carregando"></div>
    }
    <header class="border-b border-borda bg-superficie">
      <nav class="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3">
        <a routerLink="/tarefas" class="font-titulo font-bold">Gerenciador de Tarefas</a>
        <div class="flex items-center gap-4">
          <a routerLink="/tarefas" routerLinkActive="text-marca-600 dark:text-marca-300" class="text-suave hover:text-marca-600">Tarefas</a>
          <app-tema-toggle />
        </div>
      </nav>
    </header>
    <main class="mx-auto max-w-5xl px-5 py-8">
      <router-outlet />
    </main>
  `,
})
export class App {
  protected readonly carregamento = inject(CarregamentoService);
}
