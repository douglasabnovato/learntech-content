# Para que serve a norma

Uma rede de pet shops quer contratar a clínica e pergunta: "vocês seguem a 27001?" Nair pensou em comprar um programa. Não é programa, nem selo de computador seguro. É um jeito combinado de **provar que se cuida**, todo mês, e não só no dia da visita.

**Para quem é.** Quem ouviu a sigla e quer entender sem decorar cláusula. Quem quer escrever a primeira regra comece por [Uma regra que dá para cumprir](/disciplinas/redes-e-seguranca/uma-regra-que-da-para-cumprir). **Para ir mais fundo:** a própria norma, que é paga e vendida pela ABNT.

## A ideia central: "deve" e "convém"
Duas normas andam juntas, e um verbo separa as duas:

| \ | ISO/IEC 27001 | ISO/IEC 27002 |
|---|---|---|
| Verbo | **deve** | **convém** |
| Diz | o que o **sistema de gestão** precisa ter | como pôr em prática cada cuidado |
| Dá certificado? | sim, à organização | não |
| Imagem | as regras do campeonato | o livro de treinos |

O sistema de gestão tem uma sigla, **SGSI**. É menos do que parece: um conjunto de decisões, papéis e revisões. Quem manda, o que se protege, quais riscos, que cuidados, como se confere e o que se melhora.

A 27001 **não diz** "use tal antivírus". Ela diz: conheça os seus riscos, escolha os cuidados, **justifique** e mostre que funciona. Por isso serve a um banco e a uma clínica.

> **Atenção à edição.** Muitos materiais ainda falam da de 2013, com 114 cuidados em 14 seções. A atual é de [2022](https://en.wikipedia.org/wiki/ISO/IEC_27001), com **93** cuidados em quatro temas: organização, pessoas, físico e tecnologia. Ela recebeu um pequeno acréscimo em 2024.

## Exemplo completo: de cuidado a prova
A lista de cuidados é um cardápio. Para cada um, a organização diz se usa **e por quê**. Esse documento é a **declaração de aplicabilidade**. A clínica fez uma pequena, com nomes nossos:

```js
const cuidados = [
  { nome: 'cópia de segurança', usa: true, porque: 'risco do disco', prova: 'volta testada', ha: 20 },
  { nome: 'saída de pessoas', usa: true, porque: 'acesso esquecido', prova: 'lista assinada', ha: 200 },
  { nome: 'segunda prova', usa: true, porque: 'e-mail invadido', prova: null, ha: null },
  { nome: 'desenvolver software', usa: false, porque: 'a clínica não faz programas' },
  { nome: 'filmar a sala', usa: false, porque: '' },
];
function parecer(c) {
  if (!c.porque) return 'FALTA o motivo';
  if (!c.usa) return 'fora, com motivo';
  if (!c.prova) return 'FALTA a prova';
  return c.ha > 90 ? `prova VELHA (${c.ha} dias)` : 'em dia';
}
for (const c of cuidados) console.log(`${c.nome}: ${parecer(c)}`);
```
```tela
cópia de segurança: em dia
saída de pessoas: prova VELHA (200 dias)
segunda prova: FALTA a prova
desenvolver software: fora, com motivo
filmar a sala: FALTA o motivo
```

Os 90 dias são escolha **da clínica**. Repare em três coisas:

- **Ficar de fora é permitido.** Sem motivo escrito, não.
- **"Nós fazemos" não é prova.** Prova é algo que outra pessoa olha: uma data, uma lista, um registro.
- **Prova envelhece.**

## A roda que não para
| Etapa | Na clínica |
|---|---|
| **planejar** | escopo, riscos, cuidados escolhidos |
| **fazer** | pôr em prática, treinar |
| **conferir** | medir, auditoria interna, conversa com a direção |
| **agir** | corrigir a causa, e não só o caso |

Quando a conferência acha uma falha, ela se chama **não conformidade**. Uma boa resposta tem quatro partes: o que aconteceu, o conserto de hoje, a **causa** e o que muda para não repetir.

"Fulano esqueceu" quase nunca é a causa. Pergunte por que o processo dependia de alguém lembrar.

## O que o certificado diz, e o que não diz
Quem certifica é um organismo independente, depois de uma auditoria. O certificado vale para um **escopo**: talvez só um sistema, ou só um endereço. Ele diz que a organização **cuida do assunto de modo organizado**. Não diz que o produto não tem falhas, nem que nunca haverá um vazamento.

Peça sempre: qual é o escopo? Qual é a edição? Até quando vale? Quem emitiu?

## Passo a passo: aproveitar a norma sem certificar
1. Escolha um escopo pequeno: "o sistema de fichas".
2. Faça a lista de riscos de [Quanto risco dá para aceitar](/disciplinas/seguranca-da-informacao/quanto-risco-da-para-aceitar).
3. Escolha de cinco a dez cuidados que respondem a eles.
4. Para cada um: dono, prova e de quanto em quanto tempo.
5. Peça a alguém de **fora daquele trabalho** para conferir.
6. Corrija a causa. Aumente o escopo só depois.

Certificar custa caro e faz sentido quando o cliente, o contrato ou a lei pede.

## Para fazer hoje
- [ ] Escolha um cuidado que a sua equipe "sempre faz". Procure a prova dos últimos 90 dias. Achou em cinco minutos?
