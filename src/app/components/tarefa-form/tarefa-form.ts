import { Component, EventEmitter, Input, OnInit, Output, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NovaTarefa, Prioridade, Tarefa } from '../../models/tarefa';
import { FeriadoService } from '../../services/feriado.service';
import { dataDeHoje, ehFimDeSemana } from '../../utils/prazo';
import { prazoNaoPassado } from '../../validators/prazo.validators';
import { CampoErro } from '../campo-erro/campo-erro';

// Formulário reativo, usado para criar (na lista) e para editar (na página de edição).
// Não altera dados: valida e emite o resultado pelo @Output "salvar".
@Component({
  selector: 'app-tarefa-form',
  imports: [ReactiveFormsModule, CampoErro],
  template: `
    <form [formGroup]="form" (ngSubmit)="enviar()" class="card grid gap-4 md:grid-cols-2" novalidate>
      <div class="md:col-span-2">
        <label for="titulo" class="rotulo">Tarefa</label>
        <input id="titulo" formControlName="titulo" class="input" placeholder="Ex.: Estudar formulários reativos" />
        <app-campo-erro [controle]="form.controls.titulo" />
      </div>

      <div class="md:col-span-2">
        <label for="descricao" class="rotulo">Descrição (opcional)</label>
        <textarea id="descricao" formControlName="descricao" rows="2" class="input"></textarea>
        <app-campo-erro [controle]="form.controls.descricao" />
      </div>

      <div>
        <label for="prioridade" class="rotulo">Prioridade</label>
        <select id="prioridade" formControlName="prioridade" class="input">
          <option [value]="Prioridade.Baixa">Baixa</option>
          <option [value]="Prioridade.Media">Média</option>
          <option [value]="Prioridade.Alta">Alta</option>
        </select>
      </div>

      <div>
        <label for="prazo" class="rotulo">Prazo (opcional)</label>
        <input id="prazo" type="date" formControlName="prazo" class="input" [min]="hoje" />
        <app-campo-erro [controle]="form.controls.prazo" />
        @if (avisoPrazo(); as aviso) {
          <p class="mt-1 text-sm text-amber-700 dark:text-amber-300">{{ aviso }}</p>
        }
      </div>

      <div class="flex flex-wrap gap-3 md:col-span-2">
        <button type="submit" class="btn btn-primario">{{ tarefa ? 'Salvar alterações' : 'Adicionar tarefa' }}</button>
        @if (tarefa) {
          <button type="button" class="btn btn-contorno" (click)="cancelar.emit()">Cancelar</button>
        }
      </div>
    </form>
  `,
})
export class TarefaForm implements OnInit {
  @Input() tarefa: Tarefa | null = null;
  @Output() salvar = new EventEmitter<NovaTarefa>();
  @Output() cancelar = new EventEmitter<void>();

  private readonly feriados = inject(FeriadoService);
  protected readonly Prioridade = Prioridade;
  protected readonly hoje = dataDeHoje();

  // nonNullable: ao resetar, os campos voltam ao valor inicial em vez de virar null.
  protected readonly form = inject(FormBuilder).nonNullable.group({
    titulo: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(80)]],
    descricao: ['', Validators.maxLength(300)],
    prioridade: [Prioridade.Media, Validators.required],
    prazo: ['', prazoNaoPassado()],
  });

  // toSignal transforma o Observable valueChanges em signal e cancela a inscrição sozinho
  // quando o componente é destruído (sem vazamento de memória).
  private readonly prazo = toSignal(this.form.controls.prazo.valueChanges, { initialValue: '' });

  // Visão única: avisa se o prazo cai num feriado nacional ou num fim de semana.
  protected readonly avisoPrazo = computed(() => {
    const data = this.prazo();
    if (!data) {
      return null;
    }
    const feriado = this.feriados.porData().get(data);
    if (feriado) {
      return `Atenção: esta data é feriado nacional (${feriado}).`;
    }
    return ehFimDeSemana(data) ? 'Atenção: esta data cai num fim de semana.' : null;
  });

  ngOnInit(): void {
    if (this.tarefa) {
      this.form.setValue({
        titulo: this.tarefa.titulo,
        descricao: this.tarefa.descricao,
        prioridade: this.tarefa.prioridade,
        prazo: this.tarefa.prazo ?? '',
      });
      // Ao editar, aceita manter o prazo original mesmo que ele já tenha passado.
      this.form.controls.prazo.setValidators(prazoNaoPassado(this.tarefa.prazo));
      this.form.controls.prazo.updateValueAndValidity();
    }
  }

  protected enviar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // mostra as mensagens de erro de todos os campos
      return;
    }
    const { titulo, descricao, prioridade, prazo } = this.form.getRawValue();
    this.salvar.emit({ titulo: titulo.trim(), descricao: descricao.trim(), prioridade, prazo: prazo || null });
    if (!this.tarefa) {
      this.form.reset();
    }
  }
}
