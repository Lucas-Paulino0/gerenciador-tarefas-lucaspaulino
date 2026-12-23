import { SituacaoPrazo, Status, Tarefa } from '../models/tarefa';

// Funções puras sobre datas. Não conhecem Angular: recebem dados e devolvem resultados.

// Data de hoje em "AAAA-MM-DD", no fuso do computador.
export function dataDeHoje(agora: Date = new Date()): string {
  const ano = agora.getFullYear();
  const mes = String(agora.getMonth() + 1).padStart(2, '0');
  const dia = String(agora.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

export function paraDate(data: string): Date {
  const [ano, mes, dia] = data.split('-').map(Number);
  return new Date(ano ?? 0, (mes ?? 1) - 1, dia ?? 1);
}

export function somarDias(data: string, dias: number): string {
  const d = paraDate(data);
  d.setDate(d.getDate() + dias);
  return dataDeHoje(d);
}

export function diasEntre(de: string, ate: string): number {
  const UM_DIA = 24 * 60 * 60 * 1000;
  return Math.round((paraDate(ate).getTime() - paraDate(de).getTime()) / UM_DIA);
}

export function ehFimDeSemana(data: string): boolean {
  const diaDaSemana = paraDate(data).getDay();
  return diaDaSemana === 0 || diaDaSemana === 6;
}

// Dias úteis depois de "de" até "ate" (inclusive), sem sábados, domingos e feriados.
export function diasUteisEntre(de: string, ate: string, feriados: ReadonlyMap<string, string>): number {
  let uteis = 0;
  for (let dia = somarDias(de, 1); dia <= ate; dia = somarDias(dia, 1)) {
    if (!ehFimDeSemana(dia) && !feriados.has(dia)) {
      uteis++;
    }
  }
  return uteis;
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
