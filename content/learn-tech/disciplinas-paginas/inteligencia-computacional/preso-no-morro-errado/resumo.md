# Preso no morro errado

Neblina fechada, e você quer o ponto mais alto da serra. Dê sempre um passo para cima. Uma hora, todo passo desce: chegou. Mas chegou a um **morro**. O pico pode estar logo ali, do outro lado do vale.

**Antes de começar:** a rota do guloso, do [capítulo 2](/disciplinas/inteligencia-computacional/o-guloso-e-quando-ele-paga-caro).

## A ideia central: vizinhos
Pegue uma solução e mude **pouco**. Cada resultado possível é um **vizinho**. Vá ao melhor deles. Repita até nenhum ser melhor. É a **busca local**.

Onde ela para é o melhor **da vizinhança**. Chama-se ótimo local. Pode não ser o melhor de todos.

## Exemplo completo: oito alturas
```text
posição   0  1  2  3  4  5  6  7
altura    1  3  5  4  2  6  9  7
```

Saindo da posição 0: 1, 3, **5**. Dos lados há 3 e 4. Parou. O pico é 9.

| Quem começa em | Chega a |
|---|---|
| 0, 1, 2 ou 3 | 5 |
| 4, 5, 6 ou 7 | **9** |

O método é o mesmo. O que decide é o ponto de partida.

## O que é "mudar pouco" numa rota
Três jeitos, na rota do guloso de 427,4:

| Troca | O que faz | Vizinhos | Onde para |
|---|---|---|---|
| **inverter** um trecho | desfaz cruzamentos | 91 | 397,8 |
| **mudar** um ponto de lugar | leva a entrega para outra hora | 182 | **393,0** |
| **permutar** dois pontos | um no lugar do outro | 91 | 411,7 |

O melhor possível é 373,5. Os três melhoraram bastante, e os três ficaram presos, em lugares diferentes.

Permutar parece o mais natural, e foi o pior: mexe em quatro ligações de uma vez, e quase sempre estraga alguma. Inverter mexe em duas.

## Cortar mais ligações
Inverter corta **duas** ligações e religa de outro jeito. Por isso se chama [2-opt](https://en.wikipedia.org/wiki/2-opt). Pode-se cortar três, quatro, *k*: é a família **k-opt**. A conta de cada tentativa é curta. Cortando a–b e c–d, e religando a–c e b–d:

> ganho = ab + cd − ac − bd

Não é preciso somar a rota de novo: o que ficou no meio só mudou de sentido. Na mesma rota de 427,4:

| Nome | O que faz | Tentativas por passo | Para em |
|---|---|---|---|
| 2-opt | inverte um trecho | 91 | 397,8 |
| Or-opt | leva um trecho de até 3 pontos para outro lugar, de frente ou virado | 783 | **373,5** |
| 3-opt | corta em três, e religa de todos os jeitos | 3.185 | **373,5** |

As duas últimas acharam o melhor possível. E não foi só neste mapa. Em 100 mapas de 10 pontos, saindo do guloso, acharam o melhor:

| Nome | Vezes em 100 |
|---|---|
| só o guloso | 16 |
| 2-opt | 84 |
| Or-opt | 97 |
| 3-opt | 98 |

O Or-opt quase empata com o 3-opt, com um quarto das tentativas. Com *n* pontos, o 2-opt cresce como n², e o 3-opt, como n³. Com mil pontos, a diferença entre os dois passa de duas mil vezes. O Or-opt é um 3-opt com freio: corta em três lugares, mas só move trechos curtos. Os programas fortes, como o de **Lin e Kernighan**, não fixam o *k*: vão cortando enquanto a conta promete.

## Quando a solução é um conjunto
Nem tudo é ordem. Onde abrir depósitos? Cada um custa 15 por mês, e cada bairro é servido pelo aberto mais perto:

| Lugar \ bairro | b1 | b2 | b3 | b4 | b5 | b6 |
|---|---|---|---|---|---|---|
| N | 13 | 11 | 6 | 2 | 16 | 5 |
| S | 3 | 1 | 13 | 14 | 9 | 17 |
| L | 17 | 13 | 1 | 2 | 14 | 6 |
| O | 19 | 1 | 1 | 2 | 20 | 20 |

A vizinhança natural é **abrir** um ou **fechar** um (*Add-Drop*):

| Método | Passos | Termina com | Custo |
|---|---|---|---|
| só abrir, do zero | N (68), S (56) | N, S | 56 |
| só fechar, de todos | L (66), O (56) | N, S | 56 |
| abrir, fechar e **trocar** | N (68), S (56), N por L (52) | L, S | **52** |

Sozinhos, N e L empatam em 68, e o N entrou só por vir antes na lista. Com o S aberto, o L combina melhor. Um empate desfeito sem pensar, e a busca ficou presa. Fechar o N e depois abrir o L também chegaria lá, mas o meio do caminho é pior, e a busca não aceita piorar. A troca faz os dois de uma vez.

No "só fechar" também houve empate: fechar o O primeiro levaria ao 52.

## O truque de quem programa
Para saber se inverter ajuda, não some a rota inteira. Só duas ligações saem e duas entram. Compare as quatro. Com mil pontos, são 4 contas em vez de mil. É o que faz este programa, que continua o dos capítulos [1](/disciplinas/inteligencia-computacional/quarenta-e-tres-bilhoes-de-caminhos) e [2](/disciplinas/inteligencia-computacional/o-guloso-e-quando-ele-paga-caro):

```js
function descer(rota, d) {
  let r = rota;
  for (;;) {
    let maior = 1e-9;                    // só vale melhora maior que um tiquinho
    let troca = null;
    for (let i = 1; i < r.length - 1; i++)
      for (let j = i + 1; j < r.length; j++) {
        const [a, b, c, e] = [r[i - 1], r[i], r[j], r[(j + 1) % r.length]];
        const ganho = d[a][b] + d[c][e] - d[a][c] - d[b][e];
        if (ganho > maior) [maior, troca] = [ganho, [i, j]];
      }
    if (!troca) return r;
    const [i, j] = troca;
    r = [...r.slice(0, i), ...r.slice(i, j + 1).reverse(), ...r.slice(j + 1)];
  }
}
console.log(tamanho(descer(maisPerto(d), d), d).toFixed(1)); // 397.8
```

Isso só vale quando a ida e a volta custam igual. Senão, inverter muda também o miolo.

A [demonstração](/laboratorio/preso-no-morro-errado) sobe os dois morros, desfaz um cruzamento, faz a conta do ganho com quatro ligações e abre, fecha e troca depósitos.

## Passo a passo: uma busca local
1. Escolha uma troca pequena que mantenha as regras.
2. Confira que, de troca em troca, se chega a **qualquer** solução.
3. Calcule só a diferença.
4. Decida: o melhor vizinho, ou o primeiro que melhora? O segundo costuma ser mais rápido.
5. Só aceite melhora maior que um tiquinho. O arredondamento já fez programa rodar para sempre.
6. Parou? Está num morro. Vá ao [próximo capítulo](/disciplinas/inteligencia-computacional/sacudir-sem-estragar).

## Para fazer hoje
Desenhe 8 pontos numa folha e uma rota qualquer. Desfaça os cruzamentos, um por um.
