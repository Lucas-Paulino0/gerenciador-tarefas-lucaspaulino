import { DatePipe } from '@angular/common';
import { Component, Input, computed, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ROTULO_PRIORIDADE, ROTULO_STATUS, Status } from '../../models/tarefa';
import { Badge } from '../../components/badge/badge';
import { SituacaoPrazoPipe } from '../../pipes/situacao-prazo-pipe';
import { alternarConclusao, buscarTarefa, removerTarefa, tarefas } from '../../state/tarefas-state';

// Página da rota "/tarefas/:id".
// O :id da URL chega pelo @Input graças ao withComponentInputBinding() em app.config.ts.
@Component({
  selector: 'app-detalhe',
  imports: [Badge, DatePipe, RouterLink, SituacaoPrazoPipe],
  template: `
    <a routerLink="/tarefas" class="mb-6 inline-block text-marca-600 hover:underline">← Voltar para a lista</a>

    @if (tarefa(); as tarefa) {
      <article class="card space-y-4">
        <div class="flex flex-wrap items-center gap-2">
          <app-badge [texto]="rotuloStatus[tarefa.status]" [variante]="tarefa.status === Status.Concluida ? 'sucesso' : 'marca'" />
          <app-badge [texto]="'Prioridade ' + rotuloPrioridade[tarefa.prioridade]" />
          @if (tarefa | situacaoPrazo; as selo) {
            <app-badge [texto]="selo" variante="alerta" />
          }
        </div>
        <h1 class="font-titulo text-3xl font-bold">{{ tarefa.titulo }}</h1>
        <p class="text-suave">{{ tarefa.descricao || 'Sem descrição.' }}</p>
        <dl class="grid gap-2 text-sm sm:grid-cols-2">
          <div><dt class="font-semibold">Criada em</dt><dd>{{ tarefa.criadaEm | date: 'dd/MM/yyyy HH:mm' }}</dd></div>
          <div><dt class="font-semibold">Prazo</dt><dd>{{ tarefa.prazo ? (tarefa.prazo | date: 'dd/MM/yyyy') : 'Sem prazo' }}</dd></div>
        </dl>
        <div class="flex flex-wrap gap-3">
          <button type="button" class="btn btn-primario" (click)="alternar(tarefa.id)">
            {{ tarefa.status === Status.Concluida ? 'Reabrir' : 'Concluir' }}
          </button>
          <button type="button" class="btn btn-contorno text-red-700" (click)="remover(tarefa.id)">Remover</button>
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

  private readonly idAtual = signal('');

  @Input() set id(valor: string) {
    this.idAtual.set(valor);
  }

  // Lê tarefas() para recalcular quando a tarefa é concluída aqui mesmo.
  protected readonly tarefa = computed(() => {
    tarefas();
    return buscarTarefa(this.idAtual());
  });

  constructor(private readonly router: Router) {}

  protected alternar(id: string): void {
    alternarConclusao(id);
  }

  protected remover(id: string): void {
    removerTarefa(id);
    this.router.navigate(['/tarefas']);
  }
}
