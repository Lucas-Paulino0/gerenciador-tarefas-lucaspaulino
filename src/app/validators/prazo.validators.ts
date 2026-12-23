import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { dataDeHoje } from '../utils/prazo';

// Validador customizado do formulário reativo: o prazo não pode estar no passado.
// "permitido" deixa manter o prazo original ao editar uma tarefa que já está atrasada.
export function prazoNaoPassado(permitido: string | null = null): ValidatorFn {
  return (controle: AbstractControl<string | null>): ValidationErrors | null => {
    const valor = controle.value;
    if (!valor || valor === permitido || valor >= dataDeHoje()) {
      return null;
    }
    return { prazoNoPassado: true };
  };
}
