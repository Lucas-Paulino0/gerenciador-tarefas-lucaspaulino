import { Component, Input, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TarefaForm } from '../../components/tarefa-form/tarefa-form';
import { NovaTarefa, Tarefa } from '../../models/tarefa';
import { TarefaService } from '../../services/tarefa.service';

// Página nova da Semana 6: rota /tarefas/:id/editar. Reaproveita o TarefaForm em modo de edição.
@Component({
  selector: 'app-editar',
  imports: [TarefaForm, RouterLink],
  template: `
    @if (tarefa) {
      <a [routerLink]="['/tarefas', tarefa.id]" class="mb-6 inline-block text-marca-600 hover:underline dark:text-marca-300">← Voltar para a tarefa</a>
      <h1 class="mb-4 font-titulo text-2xl font-bold">Editar tarefa</h1>
      <app-tarefa-form [tarefa]="tarefa" (salvar)="salvar($event)" (cancelar)="voltar()" />
    }
  `,
})
export class Editar {
  private readonly tarefas = inject(TarefaService);
  private readonly router = inject(Router);
  protected tarefa: Tarefa | undefined;

  // O guard já garantiu que a tarefa existe.
  @Input() set id(valor: string) {
    this.tarefa = this.tarefas.buscar(valor);
  }

  protected salvar(dados: NovaTarefa): void {
    if (this.tarefa) {
      this.tarefas.atualizar(this.tarefa.id, dados);
      this.voltar();
    }
  }

  protected voltar(): void {
    this.router.navigate(['/tarefas', this.tarefa?.id ?? '']);
  }
}
