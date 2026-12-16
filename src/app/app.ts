import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="border-b border-borda bg-superficie">
      <nav class="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-3">
        <a routerLink="/tarefas" class="font-titulo font-bold">Gerenciador de Tarefas</a>
        <a routerLink="/tarefas" routerLinkActive="text-marca-600" class="text-suave hover:text-marca-600">Tarefas</a>
      </nav>
    </header>
    <main class="mx-auto max-w-4xl px-5 py-8">
      <router-outlet />
    </main>
  `,
})
export class App {}
