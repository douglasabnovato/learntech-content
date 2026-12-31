# Mais memória do que existe

O computador da associação tem 4 GB de memória. Os programas abertos, somados, pedem 6. E funciona. O truque é o mesmo da mesa de estudo: só ficam abertos os livros da vez; o resto está na estante. Enquanto você não precisa ir à estante a cada linha, tudo vai bem.

**Para quem é.** Primeira leitura, depois do [capítulo 6](/disciplinas/sistemas-operacionais-ads/onde-cabe). Para ir mais fundo: [Quem sai para o próximo entrar](/disciplinas/sistemas-operacionais/quem-sai-para-o-proximo-entrar), que compara as regras com a melhor possível.

## A ideia central: a tabela que diz onde está
A memória do programa é cortada em **páginas**. A memória física é cortada em **quadros** do mesmo tamanho. Uma tabela liga uma coisa à outra, e uma página pode estar em qualquer quadro, ou em nenhum.

```js
const tabela = [5, 1, 7, null];
function onde(endereco, pagina = 4096) {
  const p = Math.floor(endereco / pagina), resto = endereco % pagina;
  if (p >= tabela.length) return `página ${p}: não é sua`;
  if (tabela[p] === null) return `página ${p}: falta, buscar no disco`;
  return `página ${p}, resto ${resto} → quadro ${tabela[p]}, endereço ${tabela[p] * pagina + resto}`;
}
for (const e of [10_000, 100, 13_000, 17_500]) console.log(onde(e));
```
```tela
página 2, resto 1808 → quadro 7, endereço 30480
página 0, resto 100 → quadro 5, endereço 20580
página 3: falta, buscar no disco
página 4: não é sua
```

| Resposta | O que o sistema faz |
|---|---|
| está num quadro | segue; o hardware resolveu sozinho |
| **falta de página** (*page fault*) | bloqueia o programa, traz a página, corrige a tabela, repete a instrução |
| não é sua | encerra o programa com erro de memória |

Falta de página não é defeito. É assim que um programa grande abre depressa: só entra o que foi usado.

## Exemplo completo: qual livro sai da mesa?
Quando não há quadro livre, alguém sai. Comparamos três regras: a **mais antiga** na mesa, a **menos usada recentemente**, e a **segunda chance**, que imita a anterior com um único bit.

```js
function faltas(regra, pedidos, quadros) {
  const mesa = []; let n = 0;
  for (const p of pedidos) {
    const i = mesa.findIndex((x) => x.p === p);
    if (i >= 0) { mesa[i].usada = 1; if (regra === 'recente') mesa.push(...mesa.splice(i, 1)); continue; }
    n++;
    if (mesa.length === quadros) {
      while (regra === 'chance' && mesa[0].usada) { const x = mesa.shift(); x.usada = 0; mesa.push(x); }
      mesa.shift();
    }
    mesa.push({ p, usada: regra === 'chance' ? 1 : 0 });
  }
  return n;
}
const dia = [1, 2, 3, 1, 4, 1, 5, 1, 2, 1, 3, 1];
for (const r of ['antiga', 'recente', 'chance']) console.log(r, faltas(r, dia, 3));
```
```tela
antiga 9
recente 7
chance 8
```

A página 1 é usada o tempo todo. A regra da mais antiga a joga fora mesmo assim, e paga para buscá-la de volta.

| Regra | Olha para | Custo |
|---|---|---|
| Mais antiga (FIFO) | quando entrou | quase nada |
| Usada há mais tempo (LRU) | o último uso | anotar **cada** acesso: caro demais |
| Segunda chance (relógio) | "foi usada desde a última volta?" | um bit, marcado pelo hardware |
| Menos usada (LFU) | quantas vezes foi usada | a recém-chegada tem conta baixa e sai logo |

Há mais um detalhe: página **alterada** precisa ser gravada antes de sair. Entre duas iguais, saia a que não mudou.

## Quanta memória resolve?
Vale a pena comprar mais? Repetimos o mesmo dia com mesas maiores:

```js
for (const q of [1, 2, 3, 4, 5, 6]) console.log(`${q} lugares:`, faltas('recente', dia, q), 'faltas');
```
```tela
1 lugares: 12 faltas
2 lugares: 8 faltas
3 lugares: 7 faltas
4 lugares: 7 faltas
5 lugares: 5 faltas
6 lugares: 5 faltas
```

São cinco páginas diferentes, e cada uma precisa entrar ao menos uma vez. De cinco lugares em diante, mais memória não muda nada. E, de 3 para 4, também não mudou. Por isso, meça antes de comprar.

Com a regra da mais antiga, há até sequências em que a mesa maior faz **mais** faltas. O nome disso é anomalia de Bélády.

## Por que uma falta rara já pesa
A memória responde em uns 100 nanossegundos; um disco de prato, em uns 8 milissegundos, 80 mil vezes mais. (Números redondos, para a conta.)

```js
const media = (umaEm) => (100 + 8_000_000 / umaEm).toFixed(0) + ' ns';
for (const n of [1_000_000, 100_000, 1_000]) console.log(`uma falta a cada ${n}:`, media(n));
```
```tela
uma falta a cada 1000000: 108 ns
uma falta a cada 100000: 180 ns
uma falta a cada 1000: 8100 ns
```

Uma falta a cada mil acessos deixa tudo **81 vezes** mais lento. Quando os programas precisam de mais páginas do que há quadros, o sistema passa o dia trocando. É a **hiperpaginação** (*thrashing*): disco a toda, processador quase parado, mouse aos saltos. Abrir mais um programa piora. Fechar um resolve.

O que salva é a **localidade**: quem usou uma página tende a usá-la de novo. O conjunto que o programa está usando agora é o seu *working set*. Se ele cabe, tudo voa.

## Cuidado com o que se lê por aí
- **Tamanho da página.** Há apostila que fala em 512 bytes a 2 KB. No Linux de um computador comum, `getconf PAGESIZE` responde 4096.
- **Segmentação não veio para corrigir a paginação.** São dois cortes com objetivos diferentes: páginas, de tamanho fixo, para caber; segmentos, de tamanho variado, para separar por sentido (código, dados, pilha). Segmento traz de volta a fragmentação externa do [capítulo 6](/disciplinas/sistemas-operacionais-ads/onde-cabe).

## Passo a passo: "está lento, e o disco não para"
1. No Linux, `free -m`: quanto está **disponível**? (Não olhe só o "livre": o sistema usa a sobra como cache e a devolve.)
2. `vmstat 1` (Ctrl+C para parar): as colunas `si` e `so` ficam acima de zero o tempo todo? Está trocando.
3. Quem usa mais? Feche ou limite um.
4. O programa percorre os dados em ordem, ou pula de um lado para outro?
5. Só então pense em mais memória.

## Para fazer hoje
- [ ] Vi quanto do meu computador é memória "disponível", com tudo o que uso aberto.
