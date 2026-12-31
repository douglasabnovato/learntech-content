# Quem vai primeiro na máquina

Uma gráfica tem uma impressora e cinco encomendas. O trabalho é o mesmo, em qualquer ordem: 16 horas. Mesmo assim, uma ordem deixa quatro clientes na mão, e outra deixa um. Quem escolhe a ordem está escolhendo quem vai reclamar.

**Antes de começar:** as quatro peças ([capítulo 1](/disciplinas/inteligencia-computacional/quarenta-e-tres-bilhoes-de-caminhos)), o guloso ([capítulo 2](/disciplinas/inteligencia-computacional/o-guloso-e-quando-ele-paga-caro)) e os vizinhos ([capítulo 4](/disciplinas/inteligencia-computacional/preso-no-morro-errado)).

## A ideia central: primeiro a nota, depois a ordem
**Escalonar** é decidir quem faz o quê, e quando. A solução é uma ordem, como na rota. O que muda é a nota, e há várias, todas razoáveis:

| Nota | Quem se importa |
|---|---|
| soma das horas em que cada um fica pronto | todos os clientes, em média |
| o **pior** atraso | quem não pode ter um desastre |
| quantos atrasam | quem paga multa por pedido |
| atraso vezes o **peso** | quem tem clientes mais importantes |

Cada nota pede outra ordem.

## Exemplo completo: cinco encomendas, uma impressora
Os prazos são contados em horas, desde agora. Tudo aqui é inventado:

| Encomenda | Demora | Prazo | Peso |
|---|---|---|---|
| cartaz | 4 | 5 | 1 |
| convite | 1 | 8 | 1 |
| livro | 6 | 7 | 3 |
| crachá | 2 | 12 | 2 |
| banner | 3 | 9 | 4 |

Quatro regras, e a melhor ordem para a multa, achada testando as 120:

| Regra | Ordem | Soma | Pior atraso | Atrasados | Multa |
|---|---|---|---|---|---|
| **mais curto** primeiro | convite, crachá, banner, cartaz, livro | **36** | 9 | 2 | 32 |
| **prazo** primeiro | cartaz, livro, convite, banner, crachá | 55 | **5** | 4 | 40 |
| **peso por hora** | banner, convite, crachá, livro, cartaz | 41 | 11 | 2 | 26 |
| **prazo, tirando o mais longo** | cartaz, convite, banner, crachá, livro | 43 | 9 | 1 | 27 |
| a melhor multa | livro, banner, convite, crachá, cartaz | 53 | 11 | 2 | **13** |

Três das regras são **perfeitas**, cada uma na sua nota:

- **Mais curto primeiro** dá sempre a menor soma. Veja por quê: se um longo está logo antes de um curto, troque os dois. O curto ganha mais do que o longo perde, e ninguém mais muda.
- **Prazo primeiro** dá sempre o menor pior atraso. A prova é a mesma troca.
- **Prazo, tirando o mais longo** dá sempre o menor número de atrasados. É a [regra de Moore e Hodgson](https://en.wikipedia.org/wiki/Single-machine_scheduling): siga por prazo; quando alguém atrasar, mande para o fim o **mais longo** dos que já entraram. Aqui, o livro atrasa logo no segundo lugar, é o mais longo, e sai. Os outros quatro chegam na hora.

Para a multa com pesos, não se conhece regra simples que sempre acerte. "Peso por hora" deu 26, o dobro do melhor. Ela é perfeita para outra nota, a soma das horas de término vezes o peso: 80, aqui. Repare no que a melhor ordem faz: **desiste** do cartaz, que tem peso 1, deixa o convite atrasar 2 horas, e salva os três de peso maior. A regra de Moore também desiste de alguém, mas sem olhar o peso: tirou o livro, que vale 3.

O programa abaixo confere a tabela. A regra de Moore e Hodgson ocupa poucas linhas:

```js
const encomendas = [
  { nome: 'cartaz', dura: 4, prazo: 5, peso: 1 },
  { nome: 'convite', dura: 1, prazo: 8, peso: 1 },
  { nome: 'livro', dura: 6, prazo: 7, peso: 3 },
  { nome: 'crachá', dura: 2, prazo: 12, peso: 2 },
  { nome: 'banner', dura: 3, prazo: 9, peso: 4 },
];
function notas(ordem) {
  let hora = 0;
  const r = { soma: 0, pior: 0, atrasados: 0, multa: 0 };
  for (const t of ordem) {
    hora += t.dura;
    const atraso = Math.max(0, hora - t.prazo);
    r.soma += hora;
    r.pior = Math.max(r.pior, atraso);
    if (atraso) r.atrasados++;
    r.multa += atraso * t.peso;
  }
  return r;
}
function menosAtrasados(tarefas) {
  const dentro = [];
  const fim = [];                        // quem foi mandado para o fim
  let hora = 0;
  for (const t of [...tarefas].sort((a, b) => a.prazo - b.prazo)) {
    dentro.push(t);
    hora += t.dura;
    if (hora > t.prazo) {
      const longo = dentro.reduce((a, b) => (b.dura > a.dura ? b : a));
      dentro.splice(dentro.indexOf(longo), 1);
      fim.push(longo);
      hora -= longo.dura;
    }
  }
  return [...dentro, ...fim];
}
console.log(notas(menosAtrasados(encomendas))); // { soma: 43, pior: 9, atrasados: 1, multa: 27 }
```

O processador do seu computador faz contas parecidas, com um detalhe: ele pode **interromper** uma tarefa. Está em [Sistemas Operacionais, da UFJF, capítulo 2](/disciplinas/sistemas-operacionais/quem-e-o-proximo-e-quem-nunca-e), e [da ADS, capítulo 5](/disciplinas/sistemas-operacionais-ads/quem-passa-na-frente). E se uma tarefa só começa depois de outra, entra o caminho mais longo, de [Gestão de Projetos, capítulo 3](/disciplinas/gestao-de-projetos/o-caminho-que-manda-no-prazo).

## Consertar a ordem
É hora da busca local. Quem é vizinho de uma ordem?

| Troca | Saindo do mais curto | Saindo do prazo |
|---|---|---|
| dois **seguidos** trocam | 26 | 13 |
| um **muda** para qualquer lugar | 13 | 13 |

A primeira tem só 4 vizinhos, e uma das vezes ficou presa em 26. A segunda tem mais, e chegou ao 13 dos dois lados.

Foi sorte? Em **200** casos sorteados de 7 tarefas, começando pelo prazo:

| Método | Achou a melhor em |
|---|---|
| só o prazo | 70 |
| e trocar seguidos | 144 |
| e mudar de lugar | **198** |

Com 7 tarefas, há 5.040 ordens, e dá para saber a resposta. Com 50, não dá, e valem o [capítulo 5](/disciplinas/inteligencia-computacional/sacudir-sem-estragar) e o [capítulo 6](/disciplinas/inteligencia-computacional/esfriar-lembrar-e-seguir-o-rastro): sacudir, esfriar, lembrar.

## Várias máquinas iguais
Agora são duas impressoras, e trabalhos de 2, 3, 4, 2, 3 e 6 horas. Quando acaba tudo?

1. **Na ordem em que chegam**, cada um para a que ficar livre primeiro: **12** horas.
2. **Os maiores primeiro**: 6, 4, 3, 3, 2, 2. Dá **11**.
3. A melhor divisão: **10**. É 6, 2, 2 de um lado, e 4, 3, 3 do outro.

Como saber que 10 é o melhor, sem testar tudo? Some: são 20 horas, para duas máquinas. Menos de 10 não dá. É o **piso**.

Por que os maiores primeiro? Os pequenos, no fim, tapam os buracos. Um grande no fim abre um. Ronald Graham [estudou essa regra](https://en.wikipedia.org/wiki/Longest-processing-time-first_scheduling) nos anos 1960, e provou que ela nunca passa muito do melhor: no máximo um terço a mais. É raro um guloso vir com garantia. A ordem de chegada também tem a sua, mais fraca: menos que o dobro do melhor.

E por que não calcular a melhor divisão sempre? Porque ninguém conhece um jeito rápido que sirva para todos os casos. O problema é **NP-difícil**, já com duas máquinas.

## Duas etapas em fila
Cada trabalho passa por **imprimir** e depois por **cortar**. Uma máquina para cada etapa:

| Trabalho | Imprimir | Cortar |
|---|---|---|
| A | 3 | 6 |
| B | 7 | 2 |
| C | 4 | 4 |
| D | 5 | 3 |
| E | 1 | 5 |

Na ordem das letras, acaba em **27** horas. A cortadora fica parada, à espera. A [regra de Johnson](https://en.wikipedia.org/wiki/Johnson%27s_rule) é perfeita para duas etapas:

1. Quem imprime em menos tempo (ou igual) do que corta vai na frente, do menor imprimir ao maior: E, A, C.
2. Os outros vão atrás, do **maior** cortar ao menor: D, B.

E, A, C, D, B acaba em **22**. O começo enche logo a fila da cortadora, e o fim a esvazia depressa.

```js
const trabalhos = { A: [3, 6], B: [7, 2], C: [4, 4], D: [5, 3], E: [1, 5] };
function acaba(ordem) {
  let [imprimiu, cortou] = [0, 0];
  for (const t of ordem) {
    imprimiu += trabalhos[t][0];
    cortou = Math.max(imprimiu, cortou) + trabalhos[t][1]; // espera a folha e a cortadora
  }
  return cortou;
}
console.log(acaba('ABCDE'), acaba('EACDB')); // 27 22
```

Com três etapas ou mais, em geral não há regra perfeita. Volta-se à busca.

A [demonstração](/laboratorio/quem-vai-primeiro-na-maquina) faz a mesma fila com três regras, manda o livro para o fim, divide entre duas impressoras e desenha a fila da cortadora.

## Passo a passo: uma fila de trabalho
1. Pergunte qual atraso dói mais. É a nota. Escreva-a em números.
2. Anote as regras: algum só pode começar depois de outro? Há tempo de preparar a máquina entre dois?
3. Comece pelo guloso certo para a nota.
4. Calcule o piso. Já está perto? Pare.
5. Melhore com "mudar de lugar".
6. Uma encomenda nova chegou no meio? Refaça o que ainda não começou, e só isso.
7. Mostre a quem opera. "Trocar a tinta de azul para amarelo leva uma hora" é a regra que faltava.

## Para fazer hoje
Liste cinco tarefas suas, com duração e prazo. Ordene por tempo e por prazo. Em qual das duas você faz o que faz de verdade?
