# Uma porta só: exercícios resolvidos

Antes de responder, pergunte de quem é o trabalho: da rota, do controlador, do modelo ou da tela.

## Quem faz o quê

### 1. Quem faz?
**Enunciado.** É trabalho da rota, do controlador, do modelo ou da tela? (a) "preço não pode ser negativo"; (b) preço em vermelho; (c) `/contato` abre o formulário; (d) buscar o pedido e, se não houver, responder 404.

**Resolução.** (a) modelo; (b) tela; (c) rota; (d) controlador.

## Rotas, ordem e códigos

### 2. A rota escondida
**Enunciado.** `/clientes/:id` vem antes de `/clientes/novo`. O que acontece ao abrir `/clientes/novo`?

**Resolução.** O sistema procura o cliente de número "novo" e responde 404. Troque a ordem.

### 3. 404 ou 405?
**Enunciado.** Existe só `GET /produtos`. Chega um `POST /produtos`. E um `GET /produto`?

**Resolução.** 405 no primeiro: o endereço existe. 404 no segundo: falta o "s".

### 4. Quatro rotas
**Enunciado.** Escreva as rotas para listar, ver, incluir e remover tarefas, usando só GET e POST.

**Resolução.** `GET /tarefas`, `GET /tarefas/:id`, `POST /tarefas`, `POST /tarefas/:id/remover`. Remover muda algo, e por isso não é GET.

## Cada coisa no seu lugar

### 5. Cem páginas
**Enunciado.** Cem arquivos repetem o menu. O que muda para incluir um item?

**Resolução.** Cem arquivos. Com uma tela-base que as outras preenchem, um.

### 6. O controlador gordo
**Enunciado.** Um controlador tem 200 linhas e calcula frete e desconto. O que sai dali?

**Resolução.** As contas vão para o modelo. Assim dá para testá-las sem abrir página nenhuma.

## Mostrar e desfazer

### 7. As chaves
**Enunciado.** O nome do produto é `Caderno <A5>`. O que mostram `{{ }}` e `{!! !!}`?

**Resolução.** `{{ }}` mostra `Caderno <A5>`. `{!! !!}` manda `<A5>` como etiqueta. O navegador não a conhece, e a tela mostra só "Caderno".

### 8. Desfazer
**Enunciado.** Uma migração criou a coluna `telefone`, já com dados de clientes. Descobriram que o tipo está errado. Rodar o `down`?

**Resolução.** Não: apaga os telefones. Faça outra migração que muda o tipo e guarda os dados, e teste antes numa cópia.
