# Trabalhar em voltas curtas

Segunda-feira, três consertos na lista e uma só pessoa. Ela começa os três, para "ninguém ficar esperando". Na sexta, os três estão pela metade. Todo mundo está esperando.

## A ideia central: terminar vale mais que começar

Cada conserto dá 4 dias de trabalho. Compare: um pedaço de cada por dia, ou um de cada vez.

```js
const trabalho = { azul: 4, vermelha: 4, verde: 4 };

function umDeCadaVez(tarefas) {
  let dia = 0;
  return Object.entries(tarefas).map(([nome, dias]) => [nome, (dia += dias)]);
}
function tudoJunto(tarefas) {
  const falta = { ...tarefas };
  const prontas = [];
  for (let dia = 0; prontas.length < Object.keys(falta).length; ) {
    for (const nome in falta) {
      if (falta[nome] === 0) continue;
      dia++;
      if (--falta[nome] === 0) prontas.push([nome, dia]);
    }
  }
  return prontas;
}
for (const jeito of [tudoJunto, umDeCadaVez]) {
  const fim = jeito(trabalho);
  const media = fim.reduce((s, [, dia]) => s + dia, 0) / fim.length;
  console.log(`${jeito.name}: ${fim.map(([n, d]) => `${n} dia ${d}`).join(', ')} | média ${media}`);
}
```
```tela
tudoJunto: azul dia 10, vermelha dia 11, verde dia 12 | média 11
umDeCadaVez: azul dia 4, vermelha dia 8, verde dia 12 | média 8
```

O último fica pronto no mesmo dia. Mas a azul sai 6 dias antes, e a espera média cai de 11 para 8. Isso sem contar o tempo perdido ao trocar de tarefa.

Os **métodos ágeis** nascem daí: pouca coisa por vez, pronta de verdade, mostrada cedo.

## Os quatro valores
Em 2001, dezessete pessoas assinaram o [Manifesto Ágil](https://agilemanifesto.org/iso/ptbr/manifesto.html). Em resumo, ele dá **mais** valor a:

| Mais | Do que |
|---|---|
| pessoas conversando | processo e ferramenta |
| programa funcionando | papelada completa |
| trabalhar junto com quem pediu | discutir contrato |
| responder à mudança | seguir o plano |

O próprio texto avisa que a coluna da direita **também tem valor**. "Somos ágeis, não documentamos" não está escrito lá.

## Scrum: o ritmo da equipe
O Scrum organiza o trabalho em **sprints**: voltas de tamanho fixo, de um mês ou menos.

| Quem | Cuida de |
|---|---|
| *Product Owner* | o valor: decide a ordem da lista. É uma pessoa, não um comitê |
| *Scrum Master* | o método: ajuda a equipe a usá-lo e a tirar obstáculos |
| *Developers* | construir uma parte que dá para usar, a cada sprint |

| Encontro | Pergunta | Limite, num sprint de um mês |
|---|---|---|
| Planejamento | por que este sprint vale, o que cabe e como fazer? | 8 horas |
| Diária | estamos indo para o objetivo? | 15 minutos |
| Revisão | o que mudou? o que vem agora? (com quem usa) | 4 horas |
| Retrospectiva | como trabalhar melhor? (só a equipe) | 3 horas |

E três coisas à vista de todos, cada uma com um compromisso: a **lista do produto** (com o objetivo do produto), a **lista do sprint** (com o objetivo do sprint) e o **incremento**, a parte pronta (com a *definição de pronto*).

A definição de pronto é o que mais ajuda equipe pequena. Na oficina: "testado no celular do balcão, revisado por outra pessoa e com os testes antigos passando". Não cumpriu? Volta para a lista, nem aparece na revisão.

## XP: o cuidado com o código
O Scrum não diz como programar. O *Extreme Programming*, proposto por Kent Beck, diz. As doze práticas, em quatro grupos:

| Grupo | Práticas |
|---|---|
| Planejar | histórias em cartões, entregas pequenas, quem usa por perto, uma imagem comum do sistema |
| Desenhar | o desenho mais simples que serve; **refatorar**: melhorar por dentro sem mudar o que faz |
| Programar | em dupla, com padrão combinado; qualquer pessoa mexe em qualquer parte; ritmo que se aguenta |
| Conferir | teste escrito antes do código; juntar o trabalho de todos o tempo todo |

Elas se apoiam: refatorar sem testes é perigoso, e todos mexerem em tudo sem padrão vira confusão.

## Kanban: a fila à vista
Um quadro com colunas (*a fazer*, *fazendo*, *testando*, *pronto*) e um **limite** por coluna. Coluna cheia não recebe: ajude a esvaziar a da frente. Não há sprint nem papel novo. Por isso combina com quem recebe pedidos o tempo todo, como a oficina.

## Processo Unificado Ágil
É o RUP do capítulo 6 em versão simples: as mesmas quatro fases, com voltas curtas, modelos só até onde ajudam e a ferramenta que a equipe preferir. Serve a quem precisa de fases, por contrato, sem carregar todo o papel.

## Quantas voltas faltam?
Não prometa com o desejo. Use o que **já aconteceu**:

```js
const feitas = [5, 3, 6, 4];
const faltam = 18;
const media = feitas.reduce((a, b) => a + b) / feitas.length;
const voltas = (ritmo) => Math.ceil(faltam / ritmo);
console.log(`no melhor ritmo: ${voltas(Math.max(...feitas))}`);
console.log(`no ritmo médio: ${voltas(media)}`);
console.log(`no pior ritmo: ${voltas(Math.min(...feitas))}`);
```
```tela
no melhor ritmo: 3
no ritmo médio: 4
no pior ritmo: 6
```

A resposta honesta é "de 3 a 6 voltas, provavelmente 4".

Se uma das voltas terminou sem nada pronto, o pior ritmo é zero, e a tela mostra `Infinity`: nesse ritmo, o trabalho não acaba. Diga isso, e não um número.

## Cuidado com o material
O material do curso diz que o *Scrum Master* conduz a reunião diária. No [Guia do Scrum de 2020](https://scrumguides.org/scrum-guide.html), a diária é dos *Developers*, que escolhem o formato. O *Scrum Master* cuida para que ela aconteça e caiba no tempo.

## Passo a passo: a primeira volta
1. Liste o que falta e ponha em ordem. Uma pessoa decide a ordem.
2. Escreva a definição de pronto em três linhas.
3. Escolha pouco: o que cabe em uma ou duas semanas.
4. Limite o "fazendo" a uma tarefa por pessoa.
5. Mostre a quem usa, funcionando.
6. Mude **uma** coisa no jeito de trabalhar. Repita.

## Para fazer hoje
- [ ] Contei quantas coisas comecei e não terminei, e escolhi uma para terminar primeiro.
