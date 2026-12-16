import { Pipe, PipeTransform } from '@angular/core';
import { Tarefa } from '../models/tarefa';
import { calcularSituacao, dataDeHoje, diasEntre } from '../utils/prazo';

// Pipe customizado: transforma uma tarefa no texto do selo de prazo.
// Uso no template: {{ tarefa | situacaoPrazo }}
@Pipe({ name: 'situacaoPrazo' })
export class SituacaoPrazoPipe implements PipeTransform {
  transform(tarefa: Tarefa, hoje: string = dataDeHoje()): string {
    const situacao = calcularSituacao(tarefa, hoje);
    switch (situacao) {
      case 'sem-prazo':
        return '';
      case 'vence-hoje':
        return 'Vence hoje';
      case 'em-dia': {
        const dias = diasEntre(hoje, tarefa.prazo ?? hoje);
        return dias === 1 ? 'Vence amanhã' : `Vence em ${dias} dias`;
      }
      case 'atrasada': {
        const dias = diasEntre(tarefa.prazo ?? hoje, hoje);
        return dias === 1 ? 'Atrasada há 1 dia' : `Atrasada há ${dias} dias`;
      }
      default: {
        const casoNaoTratado: never = situacao;
        return casoNaoTratado;
      }
    }
  }
}
