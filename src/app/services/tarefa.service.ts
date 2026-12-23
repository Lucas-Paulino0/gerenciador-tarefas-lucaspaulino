import { Injectable, computed, effect, signal } from '@angular/core';
import { FiltroStatus, NovaTarefa, Prioridade, Status, Tarefa } from '../models/tarefa';
import { calcularSituacao, dataDeHoje, somarDias } from '../utils/prazo';

const CHAVE = 'gerenciador-tarefas:v2';

// Toda a regra de negócio das tarefas mora aqui. Os componentes só chamam estes métodos.
// providedIn: 'root' = uma única instância para o app inteiro, entregue por injeção de dependência.
@Injectable({ providedIn: 'root' })
export class TarefaService {
  // Estado com Signals: privado para escrita, público só para leitura.
  private readonly _tarefas = signal<Tarefa[]>(this.carregarDoArmazenamento());
  readonly tarefas = this._tarefas.asReadonly();

  readonly resumo = computed(() => {
    const lista = this._tarefas();
    return {
      total: lista.length,
      pendentes: lista.filter((t) => t.status === Status.Pendente).length,
      concluidas: lista.filter((t) => t.status === Status.Concluida).length,
      atrasadas: lista.filter((t) => calcularSituacao(t) === 'atrasada').length,
    };
  });

  constructor() {
    // effect: roda de novo sempre que _tarefas muda, salvando no localStorage.
    effect(() => {
      try {
        localStorage.setItem(CHAVE, JSON.stringify(this._tarefas()));
      } catch {
        // Navegador sem armazenamento disponível: o app continua funcionando em memória.
      }
    });
  }

  buscar(id: string): Tarefa | undefined {
    return this._tarefas().find((t) => t.id === id);
  }

  filtrar(filtro: FiltroStatus): Tarefa[] {
    const lista = this._tarefas();
    switch (filtro) {
      case 'todas':
        return lista;
      case 'atrasadas':
        return lista.filter((t) => calcularSituacao(t) === 'atrasada');
      case Status.Pendente:
      case Status.Concluida:
        return lista.filter((t) => t.status === filtro);
      default: {
        const casoNaoTratado: never = filtro;
        return casoNaoTratado;
      }
    }
  }

  criar(nova: NovaTarefa): Tarefa {
    const tarefa: Tarefa = {
      ...nova,
      id: crypto.randomUUID(),
      status: Status.Pendente,
      criadaEm: new Date().toISOString(),
    };
    this._tarefas.update((lista) => [...lista, tarefa]);
    return tarefa;
  }

  atualizar(id: string, dados: NovaTarefa): void {
    this._tarefas.update((lista) => lista.map((t) => (t.id === id ? { ...t, ...dados } : t)));
  }

  alternarConclusao(id: string): void {
    this._tarefas.update((lista) =>
      lista.map((t) =>
        t.id === id
          ? { ...t, status: t.status === Status.Concluida ? Status.Pendente : Status.Concluida }
          : t,
      ),
    );
  }

  remover(id: string): void {
    this._tarefas.update((lista) => lista.filter((t) => t.id !== id));
  }

  private carregarDoArmazenamento(): Tarefa[] {
    try {
      const texto = localStorage.getItem(CHAVE);
      if (texto !== null) {
        const dados: unknown = JSON.parse(texto);
        if (Array.isArray(dados) && dados.every(ehTarefa)) {
          return dados;
        }
      }
    } catch {
      // Dados corrompidos ou armazenamento indisponível: volta para os exemplos.
    }
    return tarefasDeExemplo();
  }
}

function ehTarefa(valor: unknown): valor is Tarefa {
  return (
    typeof valor === 'object' &&
    valor !== null &&
    'id' in valor &&
    typeof valor.id === 'string' &&
    'titulo' in valor &&
    typeof valor.titulo === 'string' &&
    'descricao' in valor &&
    typeof valor.descricao === 'string' &&
    'criadaEm' in valor &&
    typeof valor.criadaEm === 'string' &&
    'prazo' in valor &&
    (valor.prazo === null || typeof valor.prazo === 'string') &&
    'status' in valor &&
    Object.values(Status).some((s) => s === valor.status) &&
    'prioridade' in valor &&
    Object.values(Prioridade).some((p) => p === valor.prioridade)
  );
}

function tarefasDeExemplo(): Tarefa[] {
  const hoje = dataDeHoje();
  const agora = new Date().toISOString();
  return [
    {
      id: 'exemplo-1',
      titulo: 'Estudar Services e injeção de dependência',
      descricao: 'Seção 18 do curso.',
      prioridade: Prioridade.Alta,
      status: Status.Pendente,
      criadaEm: agora,
      prazo: hoje,
    },
    {
      id: 'exemplo-2',
      titulo: 'Revisar a entrega da Semana 5',
      descricao: 'Conferir o que precisa ir para o service.',
      prioridade: Prioridade.Media,
      status: Status.Pendente,
      criadaEm: agora,
      prazo: somarDias(hoje, -2),
    },
    {
      id: 'exemplo-3',
      titulo: 'Configurar o Tailwind no projeto',
      descricao: 'Mesmo tema da Semana 4.',
      prioridade: Prioridade.Baixa,
      status: Status.Concluida,
      criadaEm: agora,
      prazo: null,
    },
    {
      id: 'exemplo-4',
      titulo: 'Gravar o vídeo da Semana 6',
      descricao: 'Até 5 minutos, com a visão única e a localização no código.',
      prioridade: Prioridade.Alta,
      status: Status.Pendente,
      criadaEm: agora,
      prazo: somarDias(hoje, 4),
    },
  ];
}
