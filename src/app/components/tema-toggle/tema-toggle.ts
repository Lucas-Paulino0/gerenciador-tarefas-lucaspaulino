import { Component, inject } from '@angular/core';
import { TemaService } from '../../services/tema.service';

// Botão de alternância de tema. A lógica fica no TemaService.
@Component({
  selector: 'app-tema-toggle',
  template: `
    <button type="button" class="btn btn-sm btn-contorno" (click)="tema.alternar()"
            [attr.aria-label]="tema.tema() === 'escuro' ? 'Mudar para o tema claro' : 'Mudar para o tema escuro'">
      <span aria-hidden="true">{{ tema.tema() === 'escuro' ? '☀️' : '🌙' }}</span>
      {{ tema.tema() === 'escuro' ? 'Claro' : 'Escuro' }}
    </button>
  `,
})
export class TemaToggle {
  protected readonly tema = inject(TemaService);
}
