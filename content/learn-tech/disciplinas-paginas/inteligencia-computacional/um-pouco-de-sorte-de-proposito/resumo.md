# Um pouco de sorte, de propósito

O guloso, rodado mil vezes, dá mil vezes a mesma resposta. Se ela é ruim, será sempre ruim. A saída parece loucura: deixe o método errar um pouco, várias vezes, e fique com o melhor.

**Antes de começar:** o guloso, do [capítulo 2](/disciplinas/inteligencia-computacional/o-guloso-e-quando-ele-paga-caro).

## A ideia central: sortear entre os bons
Em cada passo, não pegue **o** mais perto. Faça uma lista dos quase tão perto e **sorteie** um. O tamanho da lista é a **folga**:

- folga 0: só o mais perto. É o guloso;
- folga 1: qualquer um. É sorteio puro;
- no meio: guloso com variedade.

A lista vai do menor até menor + folga × (maior − menor). Distâncias 10, 14, 20 e 50, folga 0,1: o limite é 10 + 0,1 × 40 = 14. Sorteia-se entre 10 e 14.

## Exemplo completo: quanta sorte?
No mapa de 15 pontos do capítulo anterior, foram construídas mil rotas com cada folga. O melhor possível é 373,5.

| Folga | Média | A melhor das mil | A pior |
|---|---|---|---|
| 0 | 427,4 | 427,4 | 427,4 |
| 0,1 | 455,0 | 405,1 | 509,9 |
| 0,2 | 481,8 | **393,8** | 599,3 |
| 0,4 | 561,2 | 409,4 | 730,2 |
| 1 | 775,3 | 577,7 | 965,9 |

A linha da folga 0,2 sai deste programa, que continua o dos capítulos [1](/disciplinas/inteligencia-computacional/quarenta-e-tres-bilhoes-de-caminhos) e [2](/disciplinas/inteligencia-computacional/o-guloso-e-quando-ele-paga-caro):

```js
function construir(d, folga, s) {
  const rota = [0];
  while (rota.length < d.length) {
    const daqui = d[rota.at(-1)];
    const livres = d.map((_, i) => i).filter((i) => !rota.includes(i));
    const menor = Math.min(...livres.map((i) => daqui[i]));
    const maior = Math.max(...livres.map((i) => daqui[i]));
    const perto = livres.filter((i) => daqui[i] <= menor + folga * (maior - menor) + 1e-12);
    rota.push(perto[Math.floor(s() * perto.length)]);
  }
  return rota;
}
const s = sorteador(9);                  // a semente 9
const mil = Array.from({ length: 1000 }, () => tamanho(construir(d, 0.2, s), d));
console.log(Math.min(...mil).toFixed(1), Math.max(...mil).toFixed(1)); // 393.8 599.3
```

A **média piora** a cada linha. A **melhor das mil** melhora até 0,2 e depois piora. Só a melhor importa, porque só ela é usada.

## O sorteio e o conserto
Agora, cada rota construída passa por um conserto, que troca pedaços enquanto melhora (é o [próximo capítulo](/disciplinas/inteligencia-computacional/preso-no-morro-errado)). De 300 rotas, quantas chegam à melhor possível?

| Folga | Chegaram |
|---|---|
| 0 | 0 |
| 0,1 | 31 |
| 0,2 | 61 |
| 0,4 | 115 |
| 1 | **143** |

A ordem virou: **neste mapa**, valeu mais começar de lugares diferentes do que de lugares bons. Não é regra. No mapa 5, do mesmo tamanho, as mesmas cinco linhas dão 300, 251, 222, 139 e 150: ali, o guloso já caía no lugar certo.

E a tabela conta **tentativas**, não gasto. Partir de rotas ruins faz cada conserto demorar mais. O [capítulo 7](/disciplinas/inteligencia-computacional/ganhou-mesmo) mostra como isso engana.

Construir com sorteio, consertar, repetir e guardar a melhor: é o método **GRASP**.

## A semente
Um sorteio que ninguém consegue repetir não se conserta. O `Math.random()` do JavaScript é assim: não há como pedir a mesma sequência de novo. Por isso o nosso programa tem um sorteador que parte de um número, a **semente**. Mesma semente, mesma rota. Guarde-a junto com o resultado.

A [demonstração](/laboratorio/um-pouco-de-sorte-de-proposito) monta a lista do sorteio com três folgas, constrói rotas e guarda a melhor, soma as chances e repete uma semente.

## Passo a passo: usar o sorteio
1. Comece pelo guloso que já funciona.
2. Ponha a folga: teste 0,1, 0,2 e 0,4.
3. Conserte cada construção.
4. Repita até acabar o **tempo**, e não um número de vezes.
5. Guarde a melhor, e a semente dela.
6. Meça a folga nos **seus** casos. A tabela acima não é sua.

## Para fazer hoje
Num programa seu que sorteia, registre a semente. Repita uma execução com ela.
