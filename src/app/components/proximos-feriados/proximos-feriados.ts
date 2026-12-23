import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FeriadoService } from '../../services/feriado.service';
import { paraDate } from '../../utils/prazo';

// Componente novo da Semana 6: mostra o resultado da API com os três estados
// (carregando, erro com botão de tentar de novo, e sucesso).
@Component({
  selector: 'app-proximos-feriados',
  imports: [DatePipe],
  template: `
    <aside class="card space-y-3" aria-labelledby="titulo-feriados">
      <h2 id="titulo-feriados" class="font-titulo font-bold">Próximos feriados</h2>

      @switch (servico.estado().status) {
        @case ('carregando') {
          <div class="space-y-2" aria-busy="true">
            <div class="h-4 animate-pulse rounded bg-borda"></div>
            <div class="h-4 w-3/4 animate-pulse rounded bg-borda"></div>
            <div class="h-4 w-1/2 animate-pulse rounded bg-borda"></div>
            <p class="text-sm text-suave">Buscando feriados na BrasilAPI…</p>
          </div>
        }
        @case ('erro') {
          <p class="text-sm text-red-600 dark:text-red-400">{{ mensagemErro() }}</p>
          <p class="text-sm text-suave">Os prazos continuam funcionando, só sem descontar os feriados.</p>
          <button type="button" class="btn btn-sm btn-contorno" (click)="servico.carregar()">Tentar de novo</button>
        }
        @case ('ok') {
          <ul class="space-y-2">
            @for (feriado of servico.proximos(); track feriado.date) {
              <li class="flex items-baseline justify-between gap-3 text-sm">
                <span>{{ feriado.name }}</span>
                <span class="shrink-0 font-mono text-suave">{{ paraDate(feriado.date) | date: 'dd/MM' }}</span>
              </li>
            } @empty {
              <li class="text-sm text-suave">Nenhum feriado nos próximos meses.</li>
            }
          </ul>
          <p class="text-xs text-suave">Fonte: BrasilAPI. Usados no cálculo de dias úteis.</p>
        }
      }
    </aside>
  `,
})
export class ProximosFeriados {
  protected readonly servico = inject(FeriadoService);
  protected readonly paraDate = paraDate;

  protected mensagemErro(): string {
    const estado = this.servico.estado();
    return estado.status === 'erro' ? estado.mensagem : '';
  }
}
