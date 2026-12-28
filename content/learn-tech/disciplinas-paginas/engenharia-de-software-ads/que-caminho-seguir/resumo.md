# Que caminho seguir

Conversar, desenhar, construir, testar, entregar. Todo projeto passa por isso. A pergunta é outra: passa **uma vez** só, ou várias?

## A ideia central: quanto custa descobrir tarde

| Caminho | Como anda | Combina com |
|---|---|---|
| Cascata | cada etapa uma vez, em ordem | pedido conhecido e estável; mudança cara ou proibida |
| Incremental | entregas em partes já planejadas | dá para usar um pedaço antes do resto |
| Evolucionário | cada versão ensina o que pedir na próxima | o pedido ainda está sendo descoberto |
| Protótipo | um modelo rápido para tirar uma dúvida | tela nova, tecnologia desconhecida |
| Espiral | cada volta começa pelo maior risco | projeto grande, com muito a perder |

Eles se misturam. Uma equipe pode entregar por partes e fazer um protótipo só da parte arriscada.

## Exemplo completo: a mesma agenda, dois caminhos
A agenda tem quatro partes, de 5 dias cada. Mostrar a seu Nilo e ouvir a resposta custa 1 dia. Suponha que Rita **entendeu errado a base** do pedido, e que o engano só aparece quando seu Nilo vê a tela.

- **Uma entrega no fim:** as quatro partes foram feitas sobre o engano. Refaz-se tudo, e mostra-se de novo.
- **Quatro entregas:** só a primeira parte está errada.

```js
function dias(entregas, houveEngano) {
  const partes = 4, porParte = 5, mostrar = 1;
  const umaEntrega = (partes / entregas) * porParte + mostrar;
  return entregas * umaEntrega + (houveEngano ? umaEntrega : 0);
}
for (const entregas of [1, 4]) {
  console.log(`${entregas} entrega(s): ${dias(entregas, false)} dias sem engano, ${dias(entregas, true)} com engano`);
}
```
```tela
1 entrega(s): 21 dias sem engano, 42 com engano
4 entrega(s): 24 dias sem engano, 30 com engano
```

Mostrar mais vezes custa 3 dias quando tudo dá certo. Quando não dá, economiza 12. A escolha depende de **quanto você confia no pedido**. É uma conta de brinquedo, mas a pergunta é a de verdade.

## A cascata, sem caricatura
Ela organiza bem quando nada muda no meio: cumprir uma lei com texto já publicado, trocar um aparelho por outro igual. Barry Boehm, criador do modelo em espiral, reconhece que escrever tudo antes é o melhor caminho para um compilador, por exemplo. O problema é usá-la quando o pedido ainda está vago:

- quem pediu só vê algo no fim;
- o engano do começo passa por todas as etapas;
- o teste, que é onde o erro aparece, fica para quando não há mais prazo.

## A espiral: o risco manda
Barry Boehm publicou o modelo em espiral em 1986, e de novo em [1988](https://www.cse.msu.edu/~cse435/Homework/HW3/boehm.pdf), na revista *Computer*. Para ele, a marca do modelo é ser guiado pelo **risco**, e não por documentos nem por código. Cada volta faz quatro perguntas:

1. O que queremos nesta volta, e que saídas existem?
2. Qual é o maior risco, e como tirar a dúvida?
3. O que construímos agora?
4. Com o que aprendemos, vale dar outra volta? Quem é afetado revê e decide junto.

Na oficina, a primeira volta poderia ser só isto: "os voluntários tocam no celular com a mão suja de graxa?". Um protótipo de papel e uma manhã respondem.

## O processo unificado: fases e assuntos
O Processo Unificado veio no fim dos anos 1990, da empresa que também cuidava da UML. A versão dela se chama RUP. São quatro fases:

| Fase | Termina quando | Na oficina |
|---|---|---|
| Iniciação | sabemos se vale a pena | seu Nilo aprova o objetivo e o custo |
| Elaboração | a base está de pé, e os riscos grandes, controlados | marcar um conserto funciona de ponta a ponta |
| Construção | o sistema inteiro funciona | lista, limite, aviso, guarda |
| Transição | quem usa está usando | dados do caderno copiados, voluntários ensinados |

A novidade é que **fase não é atividade**. Em todas as fases há um pouco de requisito, desenho, código e teste; o que muda é a dose. Na elaboração já se programa, para provar que a base aguenta.

Três ideias o guiam: partir dos usos (os casos do capítulo 3), cuidar cedo da arquitetura e andar em voltas. Por ter muitos papéis e documentos, pede adaptação em equipe pequena.

## Como escolher

| Pergunta | Se sim | Se não |
|---|---|---|
| O pedido está claro e não vai mudar? | cascata pode servir | ande em voltas |
| Dá para usar uma parte antes do resto? | incremental | protótipo, para não ficar no escuro |
| Um erro machuca alguém? | mais registro e revisão, em qualquer caminho | documento leve |
| A tecnologia é nova para a equipe? | tire essa dúvida primeiro | siga |

## Passo a passo: escolher em uma reunião
1. Dê uma nota de 0 a 10 para "sabemos o que queremos".
2. Liste o que é caro de desfazer: contrato, aparelho, lei.
3. Ache a menor parte que já serve a alguém.
4. Ache a maior dúvida e a prova mais barata para ela.
5. Marque a data em que quem pediu verá algo funcionando.
6. Escreva a escolha como uma decisão (capítulo 4) e reveja depois da primeira entrega.

## Para fazer hoje
- [ ] Marquei a data em que alguém verá a primeira parte do meu projeto funcionando.
