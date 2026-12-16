import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Prioridade, ROTULO_PRIORIDADE, Status, Tarefa } from '../../models/tarefa';
import { SituacaoPrazoPipe } from '../../pipes/situacao-prazo-pipe';
import { calcularSituacao } from '../../utils/prazo';
import { Badge, VarianteBadge } from '../badge/badge';

// Componente reutilizável: um item da lista.
// Recebe a tarefa pelo @Input e avisa o pai pelos @Output (concluir e remover).
// Ele não altera dados: quem decide o que fazer é o pai.
@Component({
  selector: 'app-tarefa-item',
  imports: [Badge, DatePipe, RouterLink, SituacaoPrazoPipe],
  template: `
    <article class="card flex items-center gap-4"
             [class.bg-red-50]="estaAtrasada()"
             [class.opacity-70]="estaConcluida()">
      <input type="checkbox" class="size-5 cursor-pointer accent-marca-600"
             [checked]="estaConcluida()"
             [attr.aria-label]="'Concluir ' + tarefa.titulo"
             (change)="concluir.emit(tarefa.id)" />

      <div class="flex min-w-0 flex-1 flex-col gap-1">
        <a [routerLink]="['/tarefas', tarefa.id]"
           class="truncate font-semibold hover:text-marca-600"
           [class.line-through]="estaConcluida()">{{ tarefa.titulo }}</a>
        <div class="flex flex-wrap items-center gap-2 text-sm text-suave">
          <app-badge [texto]="'Prioridade ' + rotuloPrioridade[tarefa.prioridade]" [variante]="variantePrioridade()" />
          @if (tarefa.prazo) {
            <span>Prazo {{ tarefa.prazo | date: 'dd/MM/yyyy' }}</span>
          }
          @if (tarefa | situacaoPrazo; as selo) {
            <app-badge [texto]="selo" [variante]="estaAtrasada() ? 'perigo' : 'alerta'" />
          }
        </div>
      </div>

      <button type="button" class="btn btn-sm btn-contorno text-red-700" (click)="remover.emit(tarefa.id)"
              [attr.aria-label]="'Remover ' + tarefa.titulo">Remover</button>
    </article>
  `,
})
export class TarefaItem {
  @Input({ required: true }) tarefa!: Tarefa;
  @Output() concluir = new EventEmitter<string>();
  @Output() remover = new EventEmitter<string>();

  protected readonly rotuloPrioridade = ROTULO_PRIORIDADE;

  protected estaConcluida(): boolean {
    return this.tarefa.status === Status.Concluida;
  }

  protected estaAtrasada(): boolean {
    return calcularSituacao(this.tarefa) === 'atrasada';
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
