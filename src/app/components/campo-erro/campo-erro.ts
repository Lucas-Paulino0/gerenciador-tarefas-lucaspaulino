import { Component, computed, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { AbstractControl } from '@angular/forms';
import { map, startWith, switchMap } from 'rxjs';

// Componente novo da Semana 6: mostra a mensagem de erro de um campo do formulário reativo.
// Só aparece depois que o usuário mexeu no campo (touched ou dirty).
@Component({
  selector: 'app-campo-erro',
  template: `
    @if (mensagem(); as texto) {
      <p class="mt-1 text-sm text-red-600 dark:text-red-400" role="alert">{{ texto }}</p>
    }
  `,
})
export class CampoErro {
  readonly controle = input.required<AbstractControl>();

  // No Angular 22 os componentes são OnPush por padrão: a tela só atualiza quando um signal muda.
  // control.events avisa toda mudança do campo (valor, validade, touched). A cada evento guardamos
  // uma "foto" nova do campo (objeto novo, para o signal perceber a mudança). toSignal cancela a
  // inscrição sozinho quando o componente é destruído, então não há vazamento de memória.
  private readonly estado = toSignal(
    toObservable(this.controle).pipe(
      switchMap((controle) =>
        controle.events.pipe(
          startWith(null),
          map(() => ({ erros: controle.errors, mexeu: controle.touched || controle.dirty })),
        ),
      ),
    ),
  );

  protected readonly mensagem = computed(() => {
    const estado = this.estado();
    if (!estado || !estado.erros || !estado.mexeu) {
      return null;
    }
    const erros = estado.erros;
    if (erros['required']) {
      return 'Campo obrigatório.';
    }
    if (erros['minlength']) {
      return `Use pelo menos ${erros['minlength'].requiredLength} caracteres.`;
    }
    if (erros['maxlength']) {
      return `Use no máximo ${erros['maxlength'].requiredLength} caracteres.`;
    }
    if (erros['prazoNoPassado']) {
      return 'O prazo não pode estar no passado.';
    }
    return 'Valor inválido.';
  });
}
