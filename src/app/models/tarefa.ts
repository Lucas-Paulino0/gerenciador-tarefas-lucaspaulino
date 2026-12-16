// Modelagem trazida da Lista de Tarefas tipada (Semana 3).

export enum Status {
  Pendente = 'pendente',
  Concluida = 'concluida',
}

export enum Prioridade {
  Baixa = 'baixa',
  Media = 'media',
  Alta = 'alta',
}

export type SituacaoPrazo = 'sem-prazo' | 'em-dia' | 'vence-hoje' | 'atrasada';

export type FiltroStatus = Status | 'todas' | 'atrasadas';

export interface Tarefa {
  readonly id: string;
  titulo: string;
  descricao: string;
  prioridade: Prioridade;
  status: Status;
  criadaEm: string; // ISO 8601
  prazo: string | null; // "AAAA-MM-DD" ou null
}

export interface NovaTarefa {
  titulo: string;
  descricao: string;
  prioridade: Prioridade;
  prazo: string | null;
}

export const ROTULO_PRIORIDADE: Record<Prioridade, string> = {
  [Prioridade.Alta]: 'Alta',
  [Prioridade.Media]: 'Média',
  [Prioridade.Baixa]: 'Baixa',
};

export const ROTULO_STATUS: Record<Status, string> = {
  [Status.Pendente]: 'Pendente',
  [Status.Concluida]: 'Concluída',
};
