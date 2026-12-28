# AdminJS: um painel pronto, e as três portas que você precisa fechar

**O que é.** A ficha do AdminJS, que monta um painel de administração a partir das tabelas do seu banco, e o que dá para aprender com ele.

**Para quem.** Quem fez uma API com Node.js e agora precisa de telas para cuidar dos dados.

**O que foi lido.** Um projeto de estudo inteiro e quatro páginas da documentação oficial, em 26/12/2026.

## Ficha
| \ | |
|---|---|
| O que faz | lista, busca, cria, edita e apaga registros, sem você desenhar as telas |
| Licença | MIT: pode usar, mudar e vender, mantendo o aviso de autoria |
| Versão vista | 7.8.17, que pede Node 16 ou mais novo |
| Site oficial | [docs.adminjs.co](https://docs.adminjs.co) |
| Bom para | equipe pequena, uso interno, dados simples |
| Ruim para | a tela do cliente final, ou regras muito próprias |

## A ideia central: o painel sai do desenho dos dados
Você já disse ao banco que um livro tem título, preço e estoque. Um painel comum repete isso em cada tela. O AdminJS lê o desenho e monta as telas.

São três peças: o **painel**, um **encaixe para o servidor** (Express, Nest, Fastify…) e um **adaptador para o banco** (Prisma, TypeORM, Mongoose…). Cada tabela entregue ao painel vira um **recurso**.

## O que o projeto de estudo mostra
Ele é o exemplo mais simples da documentação: sobe o painel vazio em `/admin`. Falta ligar o banco: o desenho da tabela existe, mas o `app.js` não registra o adaptador nem passa recurso. Dois avisos para quem retomar:

- As versões são da linha 6. **A linha 7 usa `import`**, e o `app.js` usa `require`. Para subir de versão, siga o guia de migração.
- O exemplo usa `buildRouter`, **que não pede senha**. Serve para o seu computador, e só para ele.

## As três portas
Um painel dá acesso a tudo. Antes de pôr no ar, feche na ordem:

**1. Entrar.** Troque `buildRouter` por `buildAuthenticatedRouter`. Ele pede uma função que recebe e-mail e senha e devolve a pessoa, ou nada.

**2. Fazer.** Cada ação pode ter `isAccessible`. A documentação diz que ele tira o botão **e** recusa o pedido na API. É a trava de verdade.

**3. Ver.** `isVisible` só esconde o campo da tela. **O valor continua indo na resposta.** Uma senha escondida assim aparece para quem abrir a aba de rede do navegador. Tire o valor da resposta, no `after` da ação.

A confusão entre a segunda e a terceira é a falha mais comum: esconder não é proteger.

## Exemplo completo: o painel de um sebo
Um sebo tem três papéis. As regras, antes de qualquer código:

| \ | livro: ver | livro: editar | livro: apagar | pessoa: ver | pessoa: editar |
|---|---|---|---|---|---|
| caixa | sim | não | não | não | não |
| estoque | sim | sim | não | não | não |
| dona | sim | sim | sim | sim | sim |

**A regra vira uma função pura**, que se testa sem painel e sem banco:

```js
const REGRAS = {
  caixa: { livro: ['ver'] },
  estoque: { livro: ['ver', 'editar'] },
  dona: { livro: ['ver', 'editar', 'apagar'], pessoa: ['ver', 'editar'] },
};

function pode(pessoa, acao, recurso) {
  const doPapel = Object.hasOwn(REGRAS, pessoa?.papel ?? '') ? REGRAS[pessoa.papel] : {};
  return Object.hasOwn(doPapel, recurso) && doPapel[recurso].includes(acao);
}

function semSegredo(registro, segredos = ['senha']) {
  return Object.fromEntries(Object.entries(registro).filter(([campo]) => !segredos.includes(campo)));
}
```

Repare no que acontece com um papel desconhecido, uma ação nova ou ninguém logado: **a resposta é não**. Permitir é a exceção escrita, e proibir é o padrão.

**No painel, a função entra em cada ação.** Este trecho depende do AdminJS e não foi rodado aqui:

```js
const acao = (nome) => ({ isAccessible: ({ currentAdmin }) => pode(currentAdmin, nome, 'livro') });
const livro = {
  resource: { model: getModelByName('Livro'), client: prisma },
  options: {
    actions: { list: acao('ver'), show: acao('ver'), new: acao('editar'), edit: acao('editar'), delete: acao('apagar'), bulkDelete: acao('apagar') },
  },
};
```

Quase todo mundo esquece `bulkDelete`, o apagar em lote. Sem ele, quem não pode apagar um livro apaga cinquenta.

**A senha.** Guarde sempre o embaralhado, feito com scrypt ou argon2, e nunca o texto. Na edição, senha vazia quer dizer "não mudar", e não "senha em branco".

## Painel pronto, ou tela sua?
| Pergunta | Se sim |
|---|---|
| Só a equipe usa? | painel pronto |
| A tarefa é "achar um registro e corrigir"? | painel pronto |
| A tarefa tem etapas, como conferir, aprovar e avisar? | tela sua |
| Um erro mexe com dinheiro ou estoque? | tela sua, com a regra no servidor |
| O cliente vai ver? | tela sua |

Os dois convivem: painel para o cadastro, tela própria para o que é do negócio.

## Passo a passo
1. Escreva a tabela de papéis e ações, no papel.
2. Suba o painel vazio no seu computador.
3. Ligue o banco **de teste**, com uma tabela só.
4. Troque para a entrada com senha.
5. Ponha a regra em todas as ações, inclusive as de lote.
6. Tire os segredos das respostas e confira na aba de rede.
7. Entre com cada papel e tente o que ele não pode.

## Exercícios resolvidos
### 1. O painel está num endereço que ninguém conhece. Preciso de senha?

<details>
<summary>Resposta do exercício 1</summary>

Precisa. Robôs testam `/admin` em todo site. Endereço secreto não é trava.

</details>

### 2. `pode({ papel: 'caixa' }, 'editar', 'livro')` devolve o quê?

<details>
<summary>Resposta do exercício 2</summary>

`false`. O caixa só tem `ver`.

</details>

### 3. E `pode(null, 'ver', 'livro')`?

<details>
<summary>Resposta do exercício 3</summary>

`false`. Sem pessoa não há papel, e sem papel não há regra.

</details>

### 4. O campo `senha` está com `isVisible: false`. Está protegido?

<details>
<summary>Resposta do exercício 4</summary>

Não. Ele some da tela e continua na resposta. Use `semSegredo` antes de responder.

</details>

### 5. O estoque precisa criar livro, mas não mudar o preço. A tabela dá conta?

<details>
<summary>Resposta do exercício 5</summary>

Não: ela é por recurso, e o preço é um campo. Uma saída é a ação `editar_preco`, só da dona, conferida no servidor antes de gravar.

</details>

### 6. Um papel novo, `estagio`, foi criado no banco e esquecido no código. O que acontece?

<details>
<summary>Resposta do exercício 6</summary>

Ele não pode nada. É o lado certo para errar: alguém reclama, e você libera. Do outro lado, ninguém avisaria.

</details>

### 7. Três papéis, dois recursos e três ações. Quantos testes cobrem tudo?

<details>
<summary>Resposta do exercício 7</summary>

3 × 2 × 3 = **18**. Com "ninguém logado", mais 6: 24. Um laço escreve todos.

</details>

### 8. O painel apagou um livro por engano. Como evitar o próximo?

<details>
<summary>Resposta do exercício 8</summary>

Trocar apagar por desativar: um campo `ativo`, e a lista mostra só os ativos. Apagar de verdade fica fora do painel.

</details>

### 9. Por que não ligar o painel direto no banco de produção para testar?

<details>
<summary>Resposta do exercício 9</summary>

Porque o primeiro clique errado é real. Teste com uma cópia sem dados de pessoas.

</details>

## Para fazer hoje
- [ ] Escrevi a tabela de papéis e ações do meu projeto.
- [ ] Papel desconhecido recebe não.
- [ ] Conferi, na aba de rede, que nenhuma senha sai na resposta.
