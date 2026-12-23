# Gerenciador de Tarefas

Projeto da capacitação 2026.2 da área de Desktop da Asimov Jr., construído em Angular a partir da Semana 5. Ele evolui a cada semana até o Projeto Final.

**Link publicado:** [lucas-paulino0.github.io/gerenciador-tarefas-lucaspaulino](https://lucas-paulino0.github.io/gerenciador-tarefas-lucaspaulino/)

## Semana 06 - Angular Pt.2 (v2)

### O que foi feito

- **Services com injeção de dependência:** toda a regra de negócio saiu dos componentes e foi para `TarefaService`, `FeriadoService`, `TemaService` e `CarregamentoService` (`src/app/services/`), todos com `providedIn: 'root'` e usados com `inject()`.
- **Formulário reativo** (`components/tarefa-form`) com `FormBuilder`, validações (`required`, `minLength`, `maxLength` e o validador customizado `prazoNaoPassado`) e mensagens de erro por campo, mostradas pelo componente novo `CampoErro`.
- **Consumo de API com HttpClient:** a [BrasilAPI](https://brasilapi.com.br/docs#tag/Feriados-Nacionais) devolve os feriados nacionais do ano atual e do próximo, com estado de carregamento (esqueleto animado e barra no topo), tratamento de erro (mensagem e botão "Tentar de novo") e validação da resposta por type guard.
- **Estado com Signals:** tarefas, resumo, feriados e tema são `signal`/`computed`. As tarefas são salvas no `localStorage` por um `effect`.
- **Guard de rota:** `tarefaExisteGuard` protege `/tarefas/:id` e `/tarefas/:id/editar`. Se a tarefa não existe, volta para a lista com um aviso.
- **Componentes novos:** `CampoErro`, `ProximosFeriados`, `TemaToggle` e a página `Editar` (`/tarefas/:id/editar`), que reaproveita o `TarefaForm` em modo de edição.

### Onde está cada requisito

| Requisito | Onde |
|---|---|
| Lógica de dados em service com DI | `services/tarefa.service.ts` (criar, atualizar, concluir, remover, filtrar, resumo) |
| Formulário reativo com validações e mensagens | `components/tarefa-form/tarefa-form.ts` + `components/campo-erro/campo-erro.ts` + `validators/prazo.validators.ts` |
| HttpClient com erro e carregamento | `services/feriado.service.ts` (estado `carregando`/`ok`/`erro`) + `components/proximos-feriados` |
| Observables ou Signals no estado | Signals em todos os services; Observables no HttpClient, `forkJoin` e `valueChanges` |
| Guard de rota | `guards/tarefa-existe.guard.ts`, usado em `app.routes.ts` |
| Componente novo | `CampoErro`, `ProximosFeriados`, `TemaToggle` e `pages/editar` |

### Bônus

- **Lazy loading:** todas as páginas usam `loadComponent` em `app.routes.ts`. O build gera um arquivo separado para cada uma (`lista`, `detalhe`, `editar`).
- **Interceptors HTTP:** `carregamentoInterceptor` conta as requisições em andamento para a barra de carregamento global; `erroHttpInterceptor` transforma erros HTTP em mensagens claras (sem conexão, 404, erro no servidor).
- **Tema claro/escuro:** `TemaService` + `TemaToggle`. Os neutros do design system viraram variáveis CSS que mudam com a classe `dark` no `<html>`, e a escolha fica salva.

### Visão única: prazos que conhecem os feriados

O selo de prazo agora conta **dias úteis**, descontando fins de semana e os feriados nacionais vindos da API: "Vence em 4 dias (2 dias úteis)". Tarefas com prazo num feriado ganham o selo "Feriado: Natal", e o formulário avisa na hora se a data escolhida é feriado ou fim de semana. Se a API falhar, o app continua funcionando, só sem descontar os feriados.

**Onde está no código:** `diasUteisEntre()` em `utils/prazo.ts`, `pipes/situacao-prazo-pipe.ts` (recebe os feriados como argumento), `porData` em `services/feriado.service.ts` e o `avisoPrazo` em `components/tarefa-form/tarefa-form.ts`.

### Inscrições sem vazamento de memória

- As requisições do HttpClient completam sozinhas depois da resposta, então a inscrição do `forkJoin` no `FeriadoService` termina por conta própria.
- Nos componentes não há `subscribe` manual: os Observables (`valueChanges`, `control.events`) viram signals com `toSignal`, que cancela a inscrição quando o componente é destruído.

### Decisões

- **API de feriados em vez de JSON Server:** o GitHub Pages só serve arquivos estáticos, e o JSON Server precisa de um servidor rodando. Uma API pública funciona no site publicado e, ligada aos prazos, virou parte da regra de negócio.
- **Componentes OnPush (padrão do Angular 22):** a tela só atualiza quando um signal muda. Por isso o `CampoErro` transforma os eventos do campo (`control.events`) em signal.

### Dificuldades encontradas (Semana 06)

- [Uma dificuldade sua]
- [Produtividade nesta semana]

## Semana 05 - Angular Pt.1 (v1)

### O que foi feito

- Projeto criado com o Angular CLI, com componentes standalone e Tailwind CSS configurado pelo próprio CLI.
- **Criar, listar, concluir e remover tarefas**, com os dados em memória.
- **Duas rotas:** `/tarefas` (lista) e `/tarefas/:id` (detalhe), com navegação pelo `routerLink`.
- Modelagem reaproveitada da Semana 3 (enums `Status` e `Prioridade`, interface `Tarefa`) e design system da Semana 4 (tokens no `@theme` e componentes `.btn`, `.card`, `.input` e `.badge` em `src/styles.css`).

### Onde está cada requisito

| Requisito | Onde |
|---|---|
| 4+ componentes reutilizáveis | `components/`: `Badge`, `TarefaForm`, `TarefaItem` e `FiltroStatusComponent` |
| 2 rotas com navegação | `app.routes.ts` + `pages/lista` e `pages/detalhe` |
| `@Input` e `@Output` | `TarefaItem` recebe a tarefa (`@Input`) e emite `concluir` e `remover` (`@Output`); `TarefaForm` emite `criar`; `FiltroStatusComponent` tem `@Input filtro` + `@Output filtroChange` |
| Interpolação | `{{ tarefa.titulo }}`, `{{ resumo().total }}` |
| Property binding | `[tarefa]`, `[checked]`, `[disabled]`, `[class.line-through]` |
| Event binding | `(click)`, `(change)`, `(ngSubmit)`, `(criar)` |
| Two-way binding | `[(ngModel)]` no formulário e `[(filtro)]` no filtro, que é um componente próprio |
| `@if` / `@for` | `@for ... track tarefa.id` com `@empty` na lista; `@if` no detalhe e nos selos |
| Pipe | `date` (datas) e o pipe customizado `situacaoPrazo` |
| Tailwind configurado | `src/styles.css` + `.postcssrc.json` |

### Bônus

- **Pipe customizado:** `pipes/situacao-prazo-pipe.ts` transforma uma tarefa no texto do selo ("Vence hoje", "Vence em 3 dias", "Atrasada há 2 dias").
- **Filtro por status:** todas, pendentes, concluídas e atrasadas.
- **Estado com Signals:** `state/tarefas-state.ts` guarda as tarefas num `signal` e o resumo num `computed`; na lista, o filtro é um `signal` local e as tarefas visíveis são um `computed`.

### Visão única: prazos com detecção de atraso

A visão única da Semana 3 virou um pipe Angular. Cada tarefa pode ter prazo, e a situação dele é calculada a partir da data, nunca guardada: selo amarelo quando vence hoje ou em breve, vermelho e com o card destacado quando está atrasada. Há também um filtro só de atrasadas. Uma tarefa concluída nunca conta como atrasada.

**Onde está no código:** `utils/prazo.ts` (`calcularSituacao`), `pipes/situacao-prazo-pipe.ts` e o uso em `components/tarefa-item/tarefa-item.ts` e `pages/detalhe/detalhe.ts`.

### Decisões

- **Estado num módulo com Signals, e não num service:** a lista e o detalhe precisam ver os mesmos dados. Na Semana 6, o requisito é justamente mover essa lógica para um service com injeção de dependência, e este arquivo é o ponto de partida.
- **Componentes sem acesso ao estado:** `TarefaItem` e `TarefaForm` só recebem dados e emitem eventos. Quem altera o estado é a página. Isso deixa cada componente com uma responsabilidade só.
- **`withHashLocation()`:** as URLs ficam como `/#/tarefas/1`. Sem isso, recarregar a página do detalhe no GitHub Pages daria 404, porque o Pages não sabe redirecionar rotas do Angular.
- **`withComponentInputBinding()`:** o `:id` da rota chega direto como `@Input` no componente de detalhe.

### Como rodar

Requer Node.js 20 ou mais recente.

```bash
npm install
npm start          # http://localhost:4200
```

Build de produção:

```bash
npm run build
```