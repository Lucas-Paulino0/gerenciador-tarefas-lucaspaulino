import { Component, Input, computed, inject, signal } from '@angular/core';
import { FiltroStatusComponent } from '../../components/filtro-status/filtro-status';
import { ProximosFeriados } from '../../components/proximos-feriados/proximos-feriados';
import { TarefaForm } from '../../components/tarefa-form/tarefa-form';
import { TarefaItem } from '../../components/tarefa-item/tarefa-item';
import { FiltroStatus, NovaTarefa } from '../../models/tarefa';
import { FeriadoService } from '../../services/feriado.service';
import { TarefaService } from '../../services/tarefa.service';

// Página da rota /tarefas. Liga os componentes aos services; a regra de negócio fica nos services.
@Component({
  selector: 'app-lista',
  imports: [TarefaForm, FiltroStatusComponent, TarefaItem, ProximosFeriados],
  template: `
    @if (aviso === 'tarefa-nao-encontrada') {
      <p class="mb-6 rounded-componente bg-amber-100 p-4 text-amber-900 dark:bg-amber-950 dark:text-amber-200" role="status">
        A tarefa que você tentou abrir não existe mais. Você voltou para a lista.
      </p>
    }

    <div class="grid gap-6 lg:grid-cols-[1fr_17rem]">
      <section class="min-w-0 space-y-6">
        <app-tarefa-form class="block" (salvar)="aoCriar($event)" />

        <div class="flex flex-wrap items-center justify-between gap-3">
          <p class="text-sm text-suave">
            {{ resumo().total }} tarefas · {{ resumo().pendentes }} pendentes ·
            {{ resumo().concluidas }} concluídas · {{ resumo().atrasadas }} atrasadas
          </p>
          <app-filtro-status [(filtro)]="filtro" />
        </div>

        <ul class="space-y-3">
          @for (tarefa of tarefasVisiveis(); track tarefa.id) {
            <li>
              <app-tarefa-item [tarefa]="tarefa" [feriados]="feriados()"
                               (concluir)="tarefas.alternarConclusao($event)" (remover)="tarefas.remover($event)" />
            </li>
          } @empty {
            <li class="card text-center text-suave">Nenhuma tarefa neste filtro.</li>
          }
        </ul>
      </section>

      <app-proximos-feriados />
    </div>
  `,
})
export class Lista {
  // Query param ?aviso=... chega como @Input (withComponentInputBinding). Vem do guard.
  @Input() aviso?: string;

  protected readonly tarefas = inject(TarefaService);
  protected readonly feriados = inject(FeriadoService).porData;
  protected readonly resumo = this.tarefas.resumo;

  protected readonly filtro = signal<FiltroStatus>('todas');
  protected readonly tarefasVisiveis = computed(() => this.tarefas.filtrar(this.filtro()));

  protected aoCriar(nova: NovaTarefa): void {
    this.tarefas.criar(nova);
  }
}
