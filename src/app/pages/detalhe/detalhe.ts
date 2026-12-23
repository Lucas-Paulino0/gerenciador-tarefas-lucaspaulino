import { DatePipe } from '@angular/common';
import { Component, Input, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Badge } from '../../components/badge/badge';
import { ROTULO_PRIORIDADE, ROTULO_STATUS, Status } from '../../models/tarefa';
import { SituacaoPrazoPipe } from '../../pipes/situacao-prazo-pipe';
import { FeriadoService } from '../../services/feriado.service';
import { TarefaService } from '../../services/tarefa.service';
import { paraDate } from '../../utils/prazo';

// Página da rota /tarefas/:id. Protegida pelo tarefaExisteGuard.
@Component({
  selector: 'app-detalhe',
  imports: [Badge, DatePipe, RouterLink, SituacaoPrazoPipe],
  template: `
    <a routerLink="/tarefas" class="mb-6 inline-block text-marca-600 hover:underline dark:text-marca-300">← Voltar para a lista</a>

    @if (tarefa(); as tarefa) {
      <article class="card space-y-4">
        <div class="flex flex-wrap items-center gap-2">
          <app-badge [texto]="rotuloStatus[tarefa.status]" [variante]="tarefa.status === Status.Concluida ? 'sucesso' : 'marca'" />
          <app-badge [texto]="'Prioridade ' + rotuloPrioridade[tarefa.prioridade]" />
          @if (tarefa | situacaoPrazo: feriados(); as selo) {
            <app-badge [texto]="selo" variante="alerta" />
          }
          @if (tarefa.prazo && feriados().get(tarefa.prazo); as feriado) {
            <app-badge [texto]="'Feriado: ' + feriado" variante="marca" />
          }
        </div>
        <h1 class="font-titulo text-3xl font-bold">{{ tarefa.titulo }}</h1>
        <p class="text-suave">{{ tarefa.descricao || 'Sem descrição.' }}</p>
        <dl class="grid gap-2 text-sm sm:grid-cols-2">
          <div><dt class="font-semibold">Criada em</dt><dd>{{ tarefa.criadaEm | date: 'dd/MM/yyyy HH:mm' }}</dd></div>
          <div><dt class="font-semibold">Prazo</dt><dd>{{ tarefa.prazo ? (paraDate(tarefa.prazo) | date: 'dd/MM/yyyy') : 'Sem prazo' }}</dd></div>
        </dl>
        <div class="flex flex-wrap gap-3">
          <button type="button" class="btn btn-primario" (click)="tarefas.alternarConclusao(tarefa.id)">
            {{ tarefa.status === Status.Concluida ? 'Reabrir' : 'Concluir' }}
          </button>
          <a [routerLink]="['/tarefas', tarefa.id, 'editar']" class="btn btn-contorno">Editar</a>
          <button type="button" class="btn btn-contorno text-red-700 dark:text-red-400" (click)="remover(tarefa.id)">Remover</button>
        </div>
      </article>
    } @else {
      <p class="card text-center text-suave">Tarefa não encontrada.</p>
    }
  `,
})
export class Detalhe {
  protected readonly Status = Status;
  protected readonly rotuloStatus = ROTULO_STATUS;
  protected readonly rotuloPrioridade = ROTULO_PRIORIDADE;
  protected readonly paraDate = paraDate;

  protected readonly tarefas = inject(TarefaService);
  protected readonly feriados = inject(FeriadoService).porData;
  private readonly router = inject(Router);

  private readonly idAtual = signal('');
  @Input() set id(valor: string) {
    this.idAtual.set(valor);
  }

  protected readonly tarefa = computed(() => {
    this.tarefas.tarefas(); // recalcula quando a lista muda
    return this.tarefas.buscar(this.idAtual());
  });

  protected remover(id: string): void {
    this.tarefas.remover(id);
    this.router.navigate(['/tarefas']);
  }
}
