import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TarefaService } from '../services/tarefa.service';

// Guard de rota: só deixa abrir /tarefas/:id (e /editar) se a tarefa existir.
// Se não existir, volta para a lista com um aviso, em vez de mostrar uma página vazia.
export const tarefaExisteGuard: CanActivateFn = (rota) => {
  const id = rota.paramMap.get('id') ?? '';
  if (inject(TarefaService).buscar(id)) {
    return true;
  }
  return inject(Router).createUrlTree(['/tarefas'], { queryParams: { aviso: 'tarefa-nao-encontrada' } });
};
