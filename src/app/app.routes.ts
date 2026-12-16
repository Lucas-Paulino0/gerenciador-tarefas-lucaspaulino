import { Routes } from '@angular/router';
import { Detalhe } from './pages/detalhe/detalhe';
import { Lista } from './pages/lista/lista';

export const routes: Routes = [
  { path: '', redirectTo: 'tarefas', pathMatch: 'full' },
  { path: 'tarefas', component: Lista, title: 'Tarefas | Gerenciador' },
  { path: 'tarefas/:id', component: Detalhe, title: 'Detalhe | Gerenciador' },
  { path: '**', redirectTo: 'tarefas' },
];
