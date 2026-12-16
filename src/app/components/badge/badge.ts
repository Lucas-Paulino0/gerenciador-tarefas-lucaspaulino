import { Component, Input } from '@angular/core';

export type VarianteBadge = 'neutro' | 'alerta' | 'perigo' | 'sucesso' | 'marca';

// Componente reutilizável: o selo usado para prioridade, status e prazo.
@Component({
  selector: 'app-badge',
  template: `<span class="badge" [class]="'badge badge-' + variante">{{ texto }}</span>`,
})
export class Badge {
  @Input({ required: true }) texto = '';
  @Input() variante: VarianteBadge = 'neutro';
}
