import { Component, computed, signal } from '@angular/core';
import { FiltroStatus, NovaTarefa, Status } from '../../models/tarefa';
import { FiltroStatusComponent } from '../../components/filtro-status/filtro-status';
import { TarefaForm } from '../../components/tarefa-form/tarefa-form';
import { TarefaItem } from '../../components/tarefa-item/tarefa-item';
import { alternarConclusao, criarTarefa, removerTarefa, resumo, tarefas } from '../../state/tarefas-state';
import { calcularSituacao } from '../../utils/prazo';

// Página da rota "/tarefas": junta o formulário, o filtro e a lista.
@Component({
  selector: 'app-lista',
  imports: [TarefaForm, FiltroStatusComponent, TarefaItem],
  template: `
    <section class="space-y-6">
      <app-tarefa-form (criar)="aoCriar($event)" />

      <div class="flex flex-wrap items-center justify-between gap-3">
        <p class="text-sm text-suave">
          {{ resumo().total }} tarefas · {{ resumo().pendentes }} pendentes · {{ resumo().concluidas }} concluídas
        </p>
        <app-filtro-status [(filtro)]="filtro" />
      </div>

      <ul class="space-y-3">
        @for (tarefa of tarefasVisiveis(); track tarefa.id) {
          <li>
            <app-tarefa-item [tarefa]="tarefa" (concluir)="aoConcluir($event)" (remover)="aoRemover($event)" />
          </li>
        } @empty {
          <li class="card text-center text-suave">Nenhuma tarefa neste filtro.</li>
        }
      </ul>
    </section>
  `,
})
export class Lista {
  protected readonly resumo = resumo;

  // Estado local da página com Signal: qual filtro está selecionado.
  protected readonly filtro = signal<FiltroStatus>('todas');

  // computed: a lista visível se atualiza sozinha quando o filtro ou as tarefas mudam.
  protected readonly tarefasVisiveis = computed(() => {
    const filtro = this.filtro();
    return tarefas().filter((tarefa) => {
      switch (filtro) {
        case 'todas':
          return true;
        case 'atrasadas':
          return calcularSituacao(tarefa) === 'atrasada';
        case Status.Pendente:
        case Status.Concluida:
          return tarefa.status === filtro;
      }
    });
  });

  protected aoCriar(nova: NovaTarefa): void {
    criarTarefa(nova);
  }

  protected aoConcluir(id: string): void {
    alternarConclusao(id);
  }

  protected aoRemover(id: string): void {
    removerTarefa(id);
  }
}
