import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Prioridade, ROTULO_PRIORIDADE, Status, Tarefa } from '../../models/tarefa';
import { SituacaoPrazoPipe } from '../../pipes/situacao-prazo-pipe';
import { calcularSituacao, paraDate } from '../../utils/prazo';
import { Badge, VarianteBadge } from '../badge/badge';

// Um item da lista. Recebe dados pelos @Input e avisa o pai pelos @Output.
// Não tem regra de negócio: não altera tarefas nem acessa services.
@Component({
  selector: 'app-tarefa-item',
  imports: [Badge, DatePipe, RouterLink, SituacaoPrazoPipe],
  template: `
    <article class="card flex items-center gap-4"
             [class.atrasada]="estaAtrasada()"
             [class.opacity-70]="estaConcluida()">
      <input type="checkbox" class="size-5 cursor-pointer accent-marca-600"
             [checked]="estaConcluida()"
             [attr.aria-label]="'Concluir ' + tarefa.titulo"
             (change)="concluir.emit(tarefa.id)" />

      <div class="flex min-w-0 flex-1 flex-col gap-1">
        <a [routerLink]="['/tarefas', tarefa.id]"
           class="truncate font-semibold hover:text-marca-600 dark:hover:text-marca-300"
           [class.line-through]="estaConcluida()">{{ tarefa.titulo }}</a>
        <div class="flex flex-wrap items-center gap-2 text-sm text-suave">
          <app-badge [texto]="'Prioridade ' + rotuloPrioridade[tarefa.prioridade]" [variante]="variantePrioridade()" />
          @if (tarefa.prazo) {
            <span>Prazo {{ paraDate(tarefa.prazo) | date: 'dd/MM/yyyy' }}</span>
          }
          @if (tarefa | situacaoPrazo: feriados; as selo) {
            <app-badge [texto]="selo" [variante]="estaAtrasada() ? 'perigo' : 'alerta'" />
          }
          @if (nomeFeriado(); as feriado) {
            <app-badge [texto]="'Feriado: ' + feriado" variante="marca" />
          }
        </div>
      </div>

      <button type="button" class="btn btn-sm btn-contorno text-red-700 dark:text-red-400" (click)="remover.emit(tarefa.id)"
              [attr.aria-label]="'Remover ' + tarefa.titulo">Remover</button>
    </article>
  `,
})
export class TarefaItem {
  @Input({ required: true }) tarefa!: Tarefa;
  @Input() feriados: ReadonlyMap<string, string> = new Map();
  @Output() concluir = new EventEmitter<string>();
  @Output() remover = new EventEmitter<string>();

  protected readonly rotuloPrioridade = ROTULO_PRIORIDADE;
  protected readonly paraDate = paraDate;

  protected estaConcluida(): boolean {
    return this.tarefa.status === Status.Concluida;
  }

  protected estaAtrasada(): boolean {
    return calcularSituacao(this.tarefa) === 'atrasada';
  }

  protected nomeFeriado(): string | undefined {
    return this.tarefa.prazo && !this.estaConcluida() ? this.feriados.get(this.tarefa.prazo) : undefined;
  }

  protected variantePrioridade(): VarianteBadge {
    const variantes: Record<Prioridade, VarianteBadge> = {
      [Prioridade.Alta]: 'perigo',
      [Prioridade.Media]: 'alerta',
      [Prioridade.Baixa]: 'sucesso',
    };
    return variantes[this.tarefa.prioridade];
  }
}
