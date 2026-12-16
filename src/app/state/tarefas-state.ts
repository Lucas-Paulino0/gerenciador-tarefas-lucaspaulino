import { computed, signal } from '@angular/core';
import { NovaTarefa, Prioridade, Status, Tarefa } from '../models/tarefa';
import { dataDeHoje, somarDias } from '../utils/prazo';

// Estado das tarefas em memória, com Signals.
// Fica num módulo próprio para a lista e o detalhe (duas rotas) enxergarem os mesmos dados.
// Na Semana 6 este arquivo vira um service com injeção de dependência.

const hoje = dataDeHoje();

const tarefasIniciais: Tarefa[] = [
  {
    id: crypto.randomUUID(),
    titulo: 'Estudar Signals no Angular',
    descricao: 'Seção 9 do curso: signal, computed e effect.',
    prioridade: Prioridade.Alta,
    status: Status.Pendente,
    criadaEm: new Date().toISOString(),
    prazo: hoje,
  },
  {
    id: crypto.randomUUID(),
    titulo: 'Revisar a entrega da Semana 4',
    descricao: 'Conferir o design system antes de reaproveitar no Gerenciador.',
    prioridade: Prioridade.Media,
    status: Status.Pendente,
    criadaEm: new Date().toISOString(),
    prazo: somarDias(hoje, -2),
  },
  {
    id: crypto.randomUUID(),
    titulo: 'Configurar o Tailwind no projeto',
    descricao: 'Usar o mesmo tema da Semana 4.',
    prioridade: Prioridade.Baixa,
    status: Status.Concluida,
    criadaEm: new Date().toISOString(),
    prazo: null,
  },
  {
    id: crypto.randomUUID(),
    titulo: 'Gravar o vídeo da Semana 5',
    descricao: 'Até 5 minutos, com a visão única e a localização no código.',
    prioridade: Prioridade.Alta,
    status: Status.Pendente,
    criadaEm: new Date().toISOString(),
    prazo: somarDias(hoje, 3),
  },
];

// O signal guarda o estado. Ele é privado ao módulo: de fora, só dá para ler
// (asReadonly) e mudar pelas funções abaixo.
const _tarefas = signal<Tarefa[]>(tarefasIniciais);

export const tarefas = _tarefas.asReadonly();

// computed: recalculado sozinho sempre que _tarefas muda.
export const resumo = computed(() => {
  const lista = _tarefas();
  return {
    total: lista.length,
    pendentes: lista.filter((t) => t.status === Status.Pendente).length,
    concluidas: lista.filter((t) => t.status === Status.Concluida).length,
  };
});

export function buscarTarefa(id: string): Tarefa | undefined {
  return _tarefas().find((t) => t.id === id);
}

export function criarTarefa(nova: NovaTarefa): void {
  const tarefa: Tarefa = {
    ...nova,
    id: crypto.randomUUID(),
    status: Status.Pendente,
    criadaEm: new Date().toISOString(),
  };
  // update cria uma lista nova em vez de alterar a antiga: é assim que o signal percebe a mudança.
  _tarefas.update((lista) => [...lista, tarefa]);
}

export function alternarConclusao(id: string): void {
  _tarefas.update((lista) =>
    lista.map((t) =>
      t.id === id
        ? { ...t, status: t.status === Status.Concluida ? Status.Pendente : Status.Concluida }
        : t,
    ),
  );
}

export function removerTarefa(id: string): void {
  _tarefas.update((lista) => lista.filter((t) => t.id !== id));
}
