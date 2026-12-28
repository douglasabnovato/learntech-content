# Do pedido ao desenho

A lista de requisitos diz **o que** a agenda faz. Falta decidir **como**. É nesta hora que se escolhe o que será fácil mudar daqui a um ano, e o que será um sofrimento.

## A ideia central: separe o que muda por motivos diferentes

A cor da tela muda por gosto. O limite de quatro por dia muda porque a oficina cresceu. O banco muda porque o antigo ficou pequeno. Se os três assuntos moram na mesma função, mexer em um quebra os outros.

A solução mais comum são as **camadas**:

| Camada | Cuida de | Muda quando |
|---|---|---|
| Tela | mostrar e receber | o visual ou o aparelho muda |
| Aplicação | a ordem dos passos de cada uso | o jeito de trabalhar muda |
| Regras | o que vale na oficina | o combinado da oficina muda |
| Serviços | banco, e-mail, arquivo | a tecnologia muda |

A regra é uma: **quem está em cima conhece quem está embaixo, nunca o contrário**. A tela pede à regra; a regra não sabe que existe tela. E do que está embaixo, a regra conhece só as funções que pede, e não quem as cumpre.

Duas palavras resumem um bom desenho:

- **coesão alta:** o que está junto trata do mesmo assunto;
- **acoplamento baixo:** cada parte sabe pouco das outras.

O MVC é uma divisão parecida, em três: o *modelo* guarda os dados e as regras, a *visão* mostra, e o *controle* recebe o pedido e chama os outros.

## Exemplo completo: a regra que não conhece o banco
A função abaixo recebe pronta a peça que guarda. Não sabe se é um banco, um arquivo ou uma lista:

```js
function criarAgenda(guarda, limite = 4) {
  return {
    marcar(dia, bicicleta) {
      const doDia = guarda.listar().filter((c) => c.dia === dia);
      if (doDia.length >= limite) return 'Este dia está cheio';
      guarda.gravar({ dia, bicicleta });
      return `Marcado: ${bicicleta}, ${dia}`;
    },
  };
}

function guardaNaMemoria() {
  const lista = [];
  return { listar: () => lista, gravar: (c) => lista.push(c) };
}

const agenda = criarAgenda(guardaNaMemoria(), 2);
console.log(agenda.marcar('sábado', 'azul'));
console.log(agenda.marcar('sábado', 'vermelha'));
console.log(agenda.marcar('sábado', 'verde'));
console.log(agenda.marcar('domingo', 'verde'));
```
```tela
Marcado: azul, sábado
Marcado: vermelha, sábado
Este dia está cheio
Marcado: verde, domingo
```

O teste usou a memória e um limite de 2: rápido, e sem banco. Para caber aqui, a regra já devolve a frase pronta; o primeiro exercício mostra um jeito melhor. No ar, entra outra peça com as mesmas duas funções. Nada na regra muda.

E dá para vigiar a direção das setas. Aqui, alguém fez a regra chamar a tela:

```js
const camada = { tela: 4, aplicacao: 3, regras: 2, servicos: 1 };
const usa = [
  ['tela', 'aplicacao'],
  ['aplicacao', 'regras'],
  ['aplicacao', 'servicos'],
  ['regras', 'tela'],
];
for (const [quem, aQuem] of usa) {
  if (camada[quem] < camada[aQuem]) console.log(`seta para cima: ${quem} usa ${aQuem}`);
}
```
```tela
seta para cima: regras usa tela
```

## O que se decide nesta etapa

| Decisão | Pergunta |
|---|---|
| As peças | que dados e ações andam juntos? |
| A conversa | quem chama quem, e com o quê? |
| A arquitetura | quais são as camadas ou partes? |
| Os dados | que tabelas guardam isso? |
| A tela | o que a pessoa faz primeiro? e quando erra? |
| O lugar | em que computadores cada parte roda? |

Para dúvida grande, faça um **protótipo** só dela: "o celular da oficina abre a lista sem internet?". Meia tarde responde o que uma semana de reunião não responde.

Muitos problemas de desenho já têm solução conhecida, com nome: são os **padrões de projeto**. Eles têm uma disciplina própria. As tabelas estão em Banco de Dados; os diagramas, em Modelagem UML.

## Escreva a decisão, e o porquê
Daqui a um ano, alguém vai perguntar "por que a agenda não usa um banco na internet?". Uma folha responde:

> **Decisão 3 · Guardar os dados no computador da oficina**
> **Situação:** aceita, 12 de março.
> **Contexto:** a internet cai em quase todo sábado, o dia mais cheio. É um dos riscos do capítulo 2.
> **Decisão:** a agenda grava no computador do balcão e copia para fora à noite.
> **Consequências:** funciona sem internet, e aquele risco sai da lista. Mas ninguém marca de casa, e uma pessoa precisa conferir a cópia toda semana.

Se um dia a decisão mudar, a folha **não é apagada**: ganha a marca "trocada pela decisão 9".

## Passo a passo: desenhar sem exagero
1. Pegue um uso só: marcar um conserto.
2. Escreva os passos e circule os assuntos diferentes.
3. Dê a cada assunto um lugar.
4. Desenhe as setas de "quem usa quem". Alguma sobe? Inverta.
5. Construa esse uso de ponta a ponta antes de desenhar o resto.
6. Registre a decisão mais cara de desfazer.

## Para fazer hoje
- [ ] Escrevi em cinco linhas uma decisão do meu projeto: contexto, decisão e o que ela custa.
