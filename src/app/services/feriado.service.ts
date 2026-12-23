import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, forkJoin, map, retry, timeout } from 'rxjs';
import { Feriado, ehListaDeFeriados } from '../models/feriado';
import { dataDeHoje } from '../utils/prazo';

const URL_API = 'https://brasilapi.com.br/api/feriados/v1';

// Union discriminada: o estado da requisição só pode ser um destes três.
export type EstadoFeriados =
  | { status: 'carregando' }
  | { status: 'ok'; feriados: Feriado[] }
  | { status: 'erro'; mensagem: string };

// Consumo da API pública de feriados nacionais (BrasilAPI) com HttpClient.
@Injectable({ providedIn: 'root' })
export class FeriadoService {
  private readonly http = inject(HttpClient);

  private readonly _estado = signal<EstadoFeriados>({ status: 'carregando' });
  readonly estado = this._estado.asReadonly();

  // Mapa data → nome do feriado, para consulta rápida ("2026-12-25" → "Natal").
  readonly porData = computed<ReadonlyMap<string, string>>(() => {
    const estado = this._estado();
    return new Map(estado.status === 'ok' ? estado.feriados.map((f) => [f.date, f.name]) : []);
  });

  readonly proximos = computed(() => {
    const estado = this._estado();
    const hoje = dataDeHoje();
    return estado.status === 'ok' ? estado.feriados.filter((f) => f.date >= hoje).slice(0, 5) : [];
  });

  constructor() {
    this.carregar();
  }

  carregar(): void {
    this._estado.set({ status: 'carregando' });
    const ano = new Date().getFullYear();

    // forkJoin espera as duas requisições (ano atual e o próximo) e entrega as duas juntas.
    // Requisições do HttpClient completam sozinhas depois da resposta, então esta inscrição
    // termina por conta própria e não deixa vazamento de memória.
    forkJoin([this.buscarAno(ano), this.buscarAno(ano + 1)])
      .pipe(
        map(([deste, doProximo]) => [...deste, ...doProximo]),
        // remove datas repetidas, por segurança
        map((lista) => lista.filter((f, i) => lista.findIndex((x) => x.date === f.date) === i)),
      )
      .subscribe({
        next: (feriados) => this._estado.set({ status: 'ok', feriados }),
        error: (erro: unknown) =>
          this._estado.set({
            status: 'erro',
            mensagem: erro instanceof Error ? erro.message : 'Não foi possível carregar os feriados.',
          }),
      });
  }

  private buscarAno(ano: number): Observable<Feriado[]> {
    return this.http.get<unknown>(`${URL_API}/${ano}`).pipe(
      timeout(10000),
      retry(1),
      map((resposta) => {
        if (!ehListaDeFeriados(resposta)) {
          throw new Error('A API de feriados respondeu em um formato inesperado.');
        }
        return resposta;
      }),
    );
  }
}
