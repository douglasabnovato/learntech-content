# O que o sistema precisa fazer

Seu Nilo pediu "uma agenda que não vire bagunça". Rita entendeu "uma agenda com cores". Caio entendeu "uma agenda com senha". Os três estão certos, e nenhum sistema atende a essa frase.

## A ideia central: se não dá para conferir, ainda não é requisito

**Requisito** é o que o sistema precisa fazer, ou um limite que ele precisa respeitar. Há três tipos:

| Tipo | Responde a | Na oficina |
|---|---|---|
| Funcional | o que ele faz? | marcar um conserto para um dia |
| Não funcional | com que qualidade ou limite? | abrir em até 2 segundos no celular da oficina |
| Regra do negócio | o que vale aqui, com ou sem computador? | no máximo quatro consertos por dia |

A regra do negócio já existia no caderno. O sistema só passa a cumpri-la.

Para cada requisito, escreva **como alguém vai conferir**:

| Vago | Conferível |
|---|---|
| "tem de ser rápido" | com cem consertos marcados, a lista abre em até 2 segundos |
| "fácil de usar" | uma voluntária nova marca um conserto sozinha, em até 1 minuto |
| "não pode lotar" | o quinto conserto do mesmo dia é recusado, com um aviso |

## O caminho do pedido

| Etapa | O que se faz |
|---|---|
| Começar | quem é afetado? qual é o problema? |
| Levantar | ouvir, observar, perguntar |
| Detalhar | contar o uso passo a passo, com o que dá errado |
| Negociar | pôr em ordem; resolver pedidos que brigam |
| Escrever | um texto só, que todos conseguem ler |
| Validar | quem pediu lê e diz "é isso" |
| Cuidar | anotar o que muda, por que, e quem aceitou |

E há mais de um jeito de levantar:

| Jeito | Bom para | Cuidado |
|---|---|---|
| Observar o trabalho | ver o que ninguém conta, porque "é óbvio" | leva tempo; peça licença |
| Entrevista | entender o porquê | a pessoa conta o ideal, não o de ontem |
| Questionário | muita gente, longe | só responde ao que você lembrou de perguntar |
| Reunião com todos | resolver desacordo | quem fala alto não pode decidir sozinho |

## Exemplo completo: do pedido ao critério
Uma **história de usuário** cabe num cartão: quem, o que e para quê.

> Como **voluntário que atende no balcão**, quero **marcar um conserto para um dia com vaga**, para que **ninguém venha à toa**.

O "para quê" é a parte mais importante: se outra solução cumprir o objetivo, ela também serve. Atrás do cartão ficam os critérios de aceite:

- fica pronto quando o conserto aparece na lista do dia escolhido;
- fica pronto quando o quinto do dia é recusado, com a frase "Este dia está cheio";
- fica pronto quando uma data que já passou é recusada.

O uso passo a passo, chamado de **caso de uso**, conta também os desvios:

| Passo | O caminho comum | O desvio |
|---|---|---|
| 1 | a pessoa diz o nome e o defeito | não sabe o defeito: grava "a descobrir" |
| 2 | escolhe o dia | dia cheio: o sistema mostra o próximo com vaga |
| 3 | o sistema grava e mostra o número | não gravou: avisa e **mantém o que foi digitado** |

Falta a pergunta que evita surpresa no fim: **todo requisito tem um teste?** A resposta cabe numa tabela, e num programa de poucas linhas:

```js
const requisitos = {
  R1: 'marcar um conserto',
  R2: 'recusar o quinto conserto do dia',
  R3: 'avisar quando a bicicleta fica pronta',
  R4: 'abrir a lista em até 2 segundos',
};
const testes = [
  { nome: 'conserto marcado aparece na lista', cobre: ['R1'] },
  { nome: 'quinto do dia é recusado', cobre: ['R1', 'R2'] },
  { nome: 'lista com cem consertos', cobre: ['R4'] },
  { nome: 'botão fica azul', cobre: [] },
];
const cobertos = new Set(testes.flatMap((t) => t.cobre));
for (const r in requisitos) {
  if (!cobertos.has(r)) console.log(`sem teste: ${r}, ${requisitos[r]}`);
}
for (const t of testes) {
  if (t.cobre.length === 0) console.log(`ninguém pediu: ${t.nome}`);
}
```
```tela
sem teste: R3, avisar quando a bicicleta fica pronta
ninguém pediu: botão fica azul
```

Essa ligação entre o pedido, o código e o teste se chama **rastreabilidade**. Ela responde a duas perguntas caras: "o que faltou?" e "por que isto existe?".

Os casos de uso também têm um desenho próprio, na linguagem UML. Ele fica para a disciplina de Modelagem.

## Passo a passo: um requisito por vez
1. Peça o último caso de verdade: "me conte o conserto de ontem".
2. Escreva a história: quem, o que, para quê.
3. Pergunte três vezes "e se não der certo?".
4. Escreva como alguém vai conferir, com número ou com a frase da tela.
5. Leia em voz alta para quem pediu.
6. Dê um código (R1, R2…) e nunca reaproveite o código de um que saiu.

## Para fazer hoje
- [ ] Peguei um pedido vago que recebi e escrevi como alguém conferiria se ele foi atendido.
