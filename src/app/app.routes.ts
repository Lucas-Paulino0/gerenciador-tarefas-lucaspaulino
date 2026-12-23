import { Routes } from '@angular/router';
import { tarefaExisteGuard } from './guards/tarefa-existe.guard';

// Lazy loading: cada página só é baixada quando a rota é acessada (loadComponent + import dinâmico).
export const routes: Routes = [
  { path: '', redirectTo: 'tarefas', pathMatch: 'full' },
  {
    path: 'tarefas',
    title: 'Tarefas | Gerenciador',
    loadComponent: () => import('./pages/lista/lista').then((m) => m.Lista),
  },
  {
    path: 'tarefas/:id',
    title: 'Detalhe | Gerenciador',
    canActivate: [tarefaExisteGuard],
    loadComponent: () => import('./pages/detalhe/detalhe').then((m) => m.Detalhe),
  },
  {
    path: 'tarefas/:id/editar',
    title: 'Editar | Gerenciador',
    canActivate: [tarefaExisteGuard],
    loadComponent: () => import('./pages/editar/editar').then((m) => m.Editar),
  },
  { path: '**', redirectTo: 'tarefas' },
];
