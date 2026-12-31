# Sacudir sem estragar

A busca parou, e você sabe que há coisa melhor. Recomeçar do zero joga fora tudo o que ela achou. Ficar não adianta. Resta sacudir: forte o bastante para sair do morro, fraco o bastante para não perder o caminho.

**Antes de começar:** as três trocas e o ótimo local, do [capítulo 4](/disciplinas/inteligencia-computacional/preso-no-morro-errado).

## A ideia central: três jeitos de sair
| Método | Quando fica preso |
|---|---|
| **VND** | muda o **tipo** de troca |
| **ILS** | sacode a melhor rota e conserta de novo |
| **VNS** | sacode pouco; não deu, sacode mais |

**VND.** Um morro para "inverter" pode ser ladeira para "mudar". Tente a primeira troca. Presa? A segunda. Melhorou? Volte à primeira. Só pare quando **todas** estiverem presas.

**ILS.** Guarde a melhor. Sacuda uma cópia, conserte, compare. Melhor? Passa a ser ela.

**VNS.** O mesmo, com a força variando: 1, 2, 3 sacudidas. Melhorou, volta para 1.

## Exemplo completo: a mesma rota de 427,4
O melhor possível é 373,5.

| Método | Resultado |
|---|---|
| guloso | 427,4 |
| só inverter | 397,8 |
| VND, as três trocas | 393,0 |
| ILS, 20 consertos | 373,5 em **19** de 20 sementes |
| VNS, 20 consertos | 373,5 em **20** de 20 |

O VND parou em 393,0, onde "mudar" sozinha já parava. Aquele ponto é preso para as três. Trocar o tipo ajuda, e não é garantia.

A sacudida resolveu. (Não compare o ILS com o VNS por aqui: o nosso VNS conserta com as três trocas, e gasta mais.) Mas 15 pontos é pouco. Com mais, as diferenças aparecem, e medi-las direito é o [capítulo 7](/disciplinas/inteligencia-computacional/ganhou-mesmo).

## Como sacudir uma rota
Corte-a em quatro pedaços, A B C D, e troque os dois do meio: A **C B** D.

```text
antes:   0 1 2 | 3 4 5 | 6 7 | 8 9
depois:  0 1 2 | 6 7 | 3 4 5 | 8 9
```

Em código, continuando os programas dos capítulos [1](/disciplinas/inteligencia-computacional/quarenta-e-tres-bilhoes-de-caminhos), [2](/disciplinas/inteligencia-computacional/o-guloso-e-quando-ele-paga-caro) e [4](/disciplinas/inteligencia-computacional/preso-no-morro-errado):

```js
function sacudir(r, s) {
  const corte = () => 1 + Math.floor(s() * (r.length - 1));
  const [a, b, c] = [corte(), corte(), corte()].sort((x, y) => x - y);
  return [...r.slice(0, a), ...r.slice(b, c), ...r.slice(a, b), ...r.slice(c)];
}
function ils(d, vezes, s) {
  let melhor = descer(maisPerto(d), d);
  for (let i = 1; i < vezes; i++) {
    const nova = descer(sacudir(melhor, s), d);
    if (tamanho(nova, d) < tamanho(melhor, d)) melhor = nova;
  }
  return melhor;
}
let chegou = 0;
for (let semente = 1; semente <= 20; semente++)
  if (tamanho(ils(d, 20, sorteador(semente)), d) < 373.6) chegou++;
console.log(chegou); // 19
```

Os pedaços continuam inteiros: o que estava bom fica. E uma inversão só não desfaz isso. Se a sacudida for do tipo que o conserto desfaz em um passo, você volta sempre ao mesmo morro.

## Força demais, força de menos
- Fraca demais: o conserto volta ao mesmo lugar.
- Forte demais: virou recomeço do zero.

Um sinal fácil: conte quantas vezes o conserto voltou à **mesma** rota. Quase sempre? Aumente. Nunca volta e nunca melhora? Diminua.

A [demonstração](/laboratorio/sacudir-sem-estragar) troca o tipo de mudança, corta e remonta uma rota, sacode até sair do morro e regula a força.

## Passo a passo: do conserto ao ILS
1. Tenha um conserto rápido.
2. Escreva uma sacudida que ele não desfaça num passo.
3. Repita: sacudir, consertar, comparar.
4. Guarde a melhor **separada** da atual.
5. Conte as voltas ao mesmo lugar e ajuste a força.
6. Pare pelo tempo. Registre quando foi a última melhora.

## Para fazer hoje
Rode o ILS com dois tamanhos de sacudida. Conte quantas vezes cada um volta à mesma rota.
