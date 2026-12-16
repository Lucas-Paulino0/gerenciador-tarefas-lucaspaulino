# Gerenciador de Tarefas

Projeto da capacitação 2026.2 da área de Desktop da Asimov Jr., construído em Angular a partir da Semana 5. Ele evolui a cada semana até o Projeto Final.

**Link publicado:** [lucas-paulino0.github.io/gerenciador-tarefas-lucaspaulino](https://lucas-paulino0.github.io/gerenciador-tarefas-lucaspaulino/)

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
