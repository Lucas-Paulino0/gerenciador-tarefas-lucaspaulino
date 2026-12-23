import { Pipe, PipeTransform } from '@angular/core';
import { Tarefa } from '../models/tarefa';
import { calcularSituacao, dataDeHoje, diasEntre, diasUteisEntre } from '../utils/prazo';

// Pipe customizado: transforma uma tarefa no texto do selo de prazo.
// Uso: {{ tarefa | situacaoPrazo: feriados }}. Com os feriados, conta também os dias úteis.
@Pipe({ name: 'situacaoPrazo' })
export class SituacaoPrazoPipe implements PipeTransform {
  transform(tarefa: Tarefa, feriados: ReadonlyMap<string, string> = new Map(), hoje: string = dataDeHoje()): string {
    const situacao = calcularSituacao(tarefa, hoje);
    switch (situacao) {
      case 'sem-prazo':
        return '';
      case 'vence-hoje':
        return 'Vence hoje';
      case 'em-dia': {
        const prazo = tarefa.prazo ?? hoje;
        const dias = diasEntre(hoje, prazo);
        const uteis = diasUteisEntre(hoje, prazo, feriados);
        const textoUteis = uteis === 1 ? '1 dia útil' : `${uteis} dias úteis`;
        return dias === 1 ? `Vence amanhã (${textoUteis})` : `Vence em ${dias} dias (${textoUteis})`;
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
