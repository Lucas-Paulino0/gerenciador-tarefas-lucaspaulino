import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NovaTarefa, Prioridade } from '../../models/tarefa';
import { dataDeHoje } from '../../utils/prazo';

// Componente reutilizável: formulário de nova tarefa.
// Os campos usam two-way binding com [(ngModel)]; ao enviar, avisa o pai pelo @Output.
@Component({
  selector: 'app-tarefa-form',
  imports: [FormsModule],
  template: `
    <form class="card grid gap-4 md:grid-cols-[2fr_1fr_1fr_auto] md:items-end" (ngSubmit)="enviar()">
      <div>
        <label for="titulo" class="rotulo">Tarefa</label>
        <input id="titulo" name="titulo" class="input" placeholder="Ex.: Estudar rotas"
               [(ngModel)]="titulo" maxlength="80" />
      </div>
      <div>
        <label for="prioridade" class="rotulo">Prioridade</label>
        <select id="prioridade" name="prioridade" class="input" [(ngModel)]="prioridade">
          <option [value]="Prioridade.Baixa">Baixa</option>
          <option [value]="Prioridade.Media">Média</option>
          <option [value]="Prioridade.Alta">Alta</option>
        </select>
      </div>
      <div>
        <label for="prazo" class="rotulo">Prazo (opcional)</label>
        <input id="prazo" name="prazo" type="date" class="input" [min]="hoje" [(ngModel)]="prazo" />
      </div>
      <button type="submit" class="btn btn-primario" [disabled]="!tituloValido()">Adicionar</button>
      @if (titulo.length > 0 && !tituloValido()) {
        <p class="text-sm text-red-600 md:col-span-4">O título precisa ter pelo menos 3 caracteres.</p>
      }
    </form>
  `,
})
export class TarefaForm {
  @Output() criar = new EventEmitter<NovaTarefa>();

  protected readonly Prioridade = Prioridade;
  protected readonly hoje = dataDeHoje();

  protected titulo = '';
  protected prioridade: Prioridade = Prioridade.Media;
  protected prazo = '';

  protected tituloValido(): boolean {
    return this.titulo.trim().length >= 3;
  }

  protected enviar(): void {
    if (!this.tituloValido()) {
      return;
    }
    this.criar.emit({
      titulo: this.titulo.trim(),
      descricao: '',
      prioridade: this.prioridade,
      prazo: this.prazo === '' ? null : this.prazo,
    });
    this.titulo = '';
    this.prioridade = Prioridade.Media;
    this.prazo = '';
  }
}
