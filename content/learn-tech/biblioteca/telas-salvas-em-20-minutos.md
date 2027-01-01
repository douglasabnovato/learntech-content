# Telas salvas: 20 minutos por semana para decidir

**O que é.** Um jeito de esvaziar a pilha de telas salvas no celular: uma pergunta, cinco tipos e um prazo para cada um.

**Para quem.** Quem salva vaga, dica e curso grátis todo dia, e nunca volta para ler.

**O que foi lido.** Dezessete telas salvas entre setembro e dezembro de 2022: vaga, treinamento, dicas em rede social e listas de habilidades. Algumas têm rosto, nome ou contato de outras pessoas, e nenhuma aparece aqui. O método, as telas do exemplo, o código e os exercícios são nossos. A parte sobre React vem da [documentação do React](https://pt-br.react.dev/learn/responding-to-events), lida em 01/01/2027.

**De qual site é.** Este texto é do [Bootcamps](https://douglasabnovato.github.io/bootcamps), o site de eventos e formações do LearnTech, e mora aqui na Biblioteca.

## A ideia central: o que eu faço com isto?
Salvar dá a sensação de estudar, e não é estudar. A tela salva é uma decisão adiada. Uma vez por semana, por 20 minutos, passe cada tela por **uma** pergunta: **o que eu faço com isto?**

| Tipo | O que fazer | Até quando |
|---|---|---|
| Vaga | candidatar-se ou descartar | 2 dias, ou antes, se ela fechar |
| Dica técnica | testar num arquivo pequeno | na hora |
| Lista de habilidades | comparar com o que você já prova | na hora |
| Curso ou evento | pôr na agenda ou descartar | na hora |
| Inspiração | escrever em uma frase por que gostou | na hora |

Depois disso, apague a tela: ela já cumpriu o papel. Se a dica não cabe nos 20 minutos, marque um dia na agenda. Se não merece um dia, descarte.

## Exemplo completo: cinco telas numa segunda-feira
| Tela | Decisão | O que fica |
|---|---|---|
| **Vaga:** estágio em suporte, fecha na sexta | candidatar-se na terça | um lembrete na agenda |
| **Dica:** "Por que minha função roda sozinha?" | testar agora | um arquivo de dez linhas |
| **Lista:** "O que um back-end precisa saber" | comparar | a palavra "testes", que falta |
| **Evento:** oficina grátis, sábado, 9 h | sábado tem prova: descartar | nada |
| **Inspiração:** um site com letras enormes | escrever a frase | "dá para ler de longe" |

Cinco telas viraram um compromisso, um teste, uma palavra para estudar e uma frase. **Descartar também é decidir.**

### Parte 1: A dica, testada
A dica salva falava de um botão em React que executa a função sozinho, sem clique:

```jsx
<button onClick={salvar()}>Salvar</button>
<button onClick={salvar}>Salvar</button>
<button onClick={() => salvar(7)}>Salvar</button>
```

- **Primeira linha:** os parênteses **executam**. `salvar` roda enquanto a tela é desenhada, e não no clique.
- **Segunda linha:** entrega a função. O React a chama no clique.
- **Terceira linha:** entrega uma função nova, que chama `salvar(7)` no clique. Use quando precisa passar um valor.

Dois minutos de teste ensinam mais que a tela guardada por um ano.

### Parte 2: A lista, lida com calma
Uma lista de habilidades é a opinião de quem escreveu, e não uma regra da profissão. Marque o que você **prova** com um projeto, e escolha **uma** coisa que falta. Uma lista de 30 itens sem escolha vira outra tela salva.

### Parte 3: Em quantas semanas a pilha acaba?
```js
/** Semanas até zerar a pilha; null se ela nunca zera. */
function semanas(guardadas, novas, porSemana) {
  if (guardadas + novas > porSemana && novas >= porSemana) return null;
  let n = 0;
  while (guardadas > 0) {
    guardadas = Math.max(0, guardadas + novas - porSemana);
    n++;
  }
  return n;
}

console.log(semanas(45, 8, 15)); // 7
console.log(semanas(45, 15, 15)); // null
```

Com 45 telas guardadas, 8 novas por semana e 15 decididas em cada sessão, a pilha acaba em **7 semanas**. Se entram 15 novas, ela **nunca** acaba: o conserto é salvar menos, e não correr mais.

## A tela tem outra pessoa dentro
Um rosto, um nome ou um telefone na tela são de alguém. Não repasse no grupo. Quer guardar a dica? Escreva a dica com as suas palavras e apague a imagem. O celular pode manter uma cópia na lixeira ou na nuvem: olhe lá também.

## Exercícios resolvidos
### 1. Em 20 minutos você decide 15 telas. Quanto tempo dá para cada uma?

<details>
<summary>Resposta do exercício 1</summary>

20 × 60 = 1.200 segundos, e 1.200 ÷ 15 = **80 segundos**, ou 1 minuto e 20. Dá para decidir, e não para estudar. O que pede estudo vai para a agenda.

</details>

### 2. Há 30 telas guardadas, chegam 5 por semana, e você decide 10. Em quantas semanas a pilha acaba?

<details>
<summary>Resposta do exercício 2</summary>

A pilha cai 5 por semana: 25, 20, 15, 10, 5, 0. São **6 semanas**. Dividir 30 por 10 daria 3, e esquece as telas novas.

</details>

### 3. Chegam 12 por semana, e você decide 10. O que acontece em 8 semanas, com 20 guardadas no começo?

<details>
<summary>Resposta do exercício 3</summary>

A pilha **cresce** 2 por semana: 20 + 8 × 2 = **36**. Ou você salva menos, ou decide mais. Comece por salvar menos: antes de guardar, faça a pergunta da triagem ali mesmo.

</details>

### 4. A vaga que você salvou fechou ontem. O que fazer com a tela?

<details>
<summary>Resposta do exercício 4</summary>

Descarte, e aproveite duas coisas antes: o nome da empresa, para olhar a página de vagas dela, e o que a vaga pedia. Se isso acontece sempre, a sessão da semana está tarde demais para vagas: decida a vaga **no dia** em que a viu.

</details>

### 5. Uma lista mostra três tarefas, e cada uma tem este botão. O que acontece quando a página abre?

```jsx
<button onClick={apagar(tarefa.id)}>Apagar</button>
```

<details>
<summary>Resposta do exercício 5</summary>

No site publicado, `apagar` roda **3 vezes**, uma por tarefa, antes de qualquer clique. Durante o desenvolvimento, pode rodar mais: o [modo estrito do React](https://pt-br.react.dev/reference/react/StrictMode) desenha cada componente uma vez a mais, para mostrar erros assim. Se `apagar` tira a tarefa da lista, elas somem sozinhas. O certo é entregar uma função:

```jsx
<button onClick={() => apagar(tarefa.id)}>Apagar</button>
```

</details>

### 6. Agora o botão é este. Você clica, e nada acontece. Por quê?

```jsx
<button onClick={() => salvar}>Salvar</button>
```

<details>
<summary>Resposta do exercício 6</summary>

O clique chama a função de fora, e ela só **devolve** `salvar`, sem executar. Faltam os parênteses: `() => salvar()`. Ou tire a seta, e deixe `onClick={salvar}`.

</details>

### 7. A vaga pede 8 coisas, e você prova 5 com projetos. Vale se candidatar?

<details>
<summary>Resposta do exercício 7</summary>

Na maioria dos casos, **vale tentar**: 5 de 8 é mais da metade. Não existe uma porcentagem oficial. Veja antes se entre as 3 que faltam há alguma obrigatória, como um diploma, um registro ou morar na cidade. E escreva a verdade no currículo: "estudando testes" é honesto.

</details>

### 8. Um anúncio diz: "75% dos formados conseguiram vaga". A página conta que 200 pessoas entraram, 40 se formaram e 30 conseguiram vaga. O número está certo?

<details>
<summary>Resposta do exercício 8</summary>

Está certo, e conta **metade da história**. Dos formados: 30 ÷ 40 = **75%**. De quem entrou: 30 ÷ 200 = **15%**. Pergunte por que 160 pessoas não terminaram, em quanto tempo veio a vaga e se ela é na área. Os números daqui são inventados.

</details>

### 9. Um amigo pede a tela da vaga. Nela aparecem o nome e o telefone pessoal de quem recruta. Você manda?

<details>
<summary>Resposta do exercício 9</summary>

Mande o **endereço da página** da vaga, e não a tela. Assim, seu amigo vê se ela ainda está aberta, e o telefone de outra pessoa não circula. Sem a página, escreva o cargo, a empresa e o prazo, e pergunte a quem recruta se pode passar o contato.

</details>

### 10. Você fez a triagem por um mês, e a pilha continua igual. O que olhar primeiro?

<details>
<summary>Resposta do exercício 10</summary>

Conte as telas que **entram** numa semana. Se entram tantas quanto saem, a sessão está boa, e o problema está em salvar. Depois veja o tipo que mais aparece. Se é curso grátis, pare de seguir quem só publica isso. Se é dica técnica, escolha **uma** por semana para testar.

</details>

## Para fazer hoje
- [ ] Pus na agenda 20 minutos, no mesmo dia de toda semana.
- [ ] Decidi dez telas salvas e apaguei as dez.
- [ ] Testei uma dica num arquivo pequeno.
