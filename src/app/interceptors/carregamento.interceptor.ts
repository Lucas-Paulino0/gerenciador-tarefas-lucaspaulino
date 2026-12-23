import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';
import { CarregamentoService } from '../services/carregamento.service';

// Interceptor funcional: toda requisição HTTP passa por aqui.
// Marca o início e, com finalize, o fim (com sucesso ou com erro), para a barra de carregamento global.
export const carregamentoInterceptor: HttpInterceptorFn = (requisicao, proximo) => {
  const carregamento = inject(CarregamentoService);
  carregamento.iniciar();
  return proximo(requisicao).pipe(finalize(() => carregamento.terminar()));
};
