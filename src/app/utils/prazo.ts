import { SituacaoPrazo, Status, Tarefa } from '../models/tarefa';

// Data de hoje em "AAAA-MM-DD", no fuso do computador.
export function dataDeHoje(agora: Date = new Date()): string {
  const ano = agora.getFullYear();
  const mes = String(agora.getMonth() + 1).padStart(2, '0');
  const dia = String(agora.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

export function somarDias(data: string, dias: number): string {
  const [ano, mes, dia] = data.split('-').map(Number);
  return dataDeHoje(new Date(ano ?? 0, (mes ?? 1) - 1, (dia ?? 1) + dias));
}

export function diasEntre(de: string, ate: string): number {
  const UM_DIA = 24 * 60 * 60 * 1000;
  return Math.round((Date.parse(ate) - Date.parse(de)) / UM_DIA);
}

export function calcularSituacao(tarefa: Tarefa, hoje: string = dataDeHoje()): SituacaoPrazo {
  if (tarefa.prazo === null || tarefa.status === Status.Concluida) {
    return 'sem-prazo';
  }
  const dias = diasEntre(hoje, tarefa.prazo);
  if (dias < 0) {
    return 'atrasada';
  }
  return dias === 0 ? 'vence-hoje' : 'em-dia';
}
