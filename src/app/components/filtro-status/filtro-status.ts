import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FiltroStatus, Status } from '../../models/tarefa';

// Componente reutilizável: botões de filtro.
// @Input filtro + @Output filtroChange permitem usar two-way binding no pai: [(filtro)]="...".
@Component({
  selector: 'app-filtro-status',
  template: `
    <div class="flex flex-wrap gap-2" role="group" aria-label="Filtrar tarefas">
      @for (opcao of opcoes; track opcao.valor) {
        <button
          type="button"
          class="btn btn-sm"
          [class.btn-primario]="filtro === opcao.valor"
          [class.btn-contorno]="filtro !== opcao.valor"
          [attr.aria-pressed]="filtro === opcao.valor"
          (click)="selecionar(opcao.valor)"
        >
          {{ opcao.rotulo }}
        </button>
      }
    </div>
  `,
})
export class FiltroStatusComponent {
  @Input({ required: true }) filtro: FiltroStatus = 'todas';
  @Output() filtroChange = new EventEmitter<FiltroStatus>();

  protected readonly opcoes: { valor: FiltroStatus; rotulo: string }[] = [
    { valor: 'todas', rotulo: 'Todas' },
    { valor: Status.Pendente, rotulo: 'Pendentes' },
    { valor: Status.Concluida, rotulo: 'Concluídas' },
    { valor: 'atrasadas', rotulo: 'Atrasadas' },
  ];

  protected selecionar(valor: FiltroStatus): void {
    this.filtroChange.emit(valor);
  }
}
