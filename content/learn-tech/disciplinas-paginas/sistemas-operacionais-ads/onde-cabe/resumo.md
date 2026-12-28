# Onde cabe?

O armário da associação tem uma prateleira de 3 metros. Cabem três caixas de 1 metro. Tire a do meio e a prateleira tem 1 metro livre. Tire também um pedaço da ponta e há 1,5 metro livre **no total**, mas uma caixa de 1,2 não entra. O espaço existe; só não está junto.

Com a memória do computador é igual.

**Para quem é.** Primeira leitura. Ajuda a entender o [capítulo 7](/disciplinas/sistemas-operacionais-ads/mais-memoria-do-que-existe).

## A ideia central: o endereço que o programa vê não é o de verdade
Se cada programa usasse o endereço físico, dois não poderiam estar na memória no mesmo lugar, e um leria o do outro. Então todos acham que começam no zero, e o hardware traduz.

```js
function traduzir(endereco, base, limite) {
  if (endereco < 0 || endereco >= limite) return 'erro: fora da sua área';
  return base + endereco;
}
console.log('cadastro:', traduzir(275, 61000, 2000));
console.log('feira:   ', traduzir(275, 23000, 9000));
console.log('cadastro:', traduzir(2000, 61000, 2000));
```
```tela
cadastro: 61275
feira:    23275
cadastro: erro: fora da sua área
```

O endereço 275 dos dois é o mesmo número e outro lugar. A peça que traduz é a **MMU**, e só o núcleo pode mudar a base e o limite ([capítulo 1](/disciplinas/sistemas-operacionais-ads/quem-pode-mexer-na-maquina)). Repare no último: com limite 2.000, os endereços vão de 0 a **1.999**.

## O que há na área de um programa
| Parte | Guarda | Cresce? |
|---|---|---|
| Código | as instruções; só leitura | não |
| Dados | as variáveis que existem o tempo todo | não |
| *Heap* | o que é criado enquanto roda: listas, textos, objetos | sim |
| Pilha | as funções em andamento e suas variáveis | sim |

A pilha e o *heap* têm limites diferentes. Uma função que chama a si mesma sem parar estoura a **pilha**, mesmo com memória sobrando.

## Exemplo completo: em que buraco colocar?
Há buracos livres de tamanhos diferentes. Três regras conhecidas:

```js
const regras = {
  primeiro: (buracos, n) => buracos.findIndex((b) => b >= n),
  melhor: (buracos, n) => buracos.reduce((m, b, i) => (b >= n && (m < 0 || b < buracos[m]) ? i : m), -1),
  pior: (buracos, n) => buracos.reduce((m, b, i) => (b >= n && (m < 0 || b > buracos[m]) ? i : m), -1),
};
function guardar(regra, buracos, pedidos) {
  const livres = [...buracos];
  for (const n of pedidos) {
    const i = regras[regra](livres, n);
    if (i < 0) return `${regra}: não coube ${n}; sobram ${livres.join(', ')}`;
    livres[i] -= n;
  }
  return `${regra}: coube tudo; sobram ${livres.join(', ')}`;
}
for (const r in regras) console.log(guardar(r, [140, 210, 90], [50, 120, 100]));
```
```tela
primeiro: não coube 100; sobram 90, 90, 90
melhor: coube tudo; sobram 20, 110, 40
pior: coube tudo; sobram 40, 40, 90
```

Aqui a regra "primeiro" perdeu: há 270 livres, e 100 não cabe. Com outros números, quem perde é a "melhor":

```js
for (const r in regras) console.log(guardar(r, [20, 15], [13, 15, 7]));
```
```tela
primeiro: coube tudo; sobram 0, 0
melhor: não coube 7; sobram 5, 2
pior: coube tudo; sobram 0, 0
```

O nome "melhor" só quer dizer "o buraco mais justo". Ele deixa sobras tão pequenas que não servem para nada, e precisa olhar todos os buracos. **Nenhuma regra vence sempre.**

## Dois desperdícios
| | Fragmentação externa | Fragmentação interna |
|---|---|---|
| Onde | **entre** os blocos | **dentro** do bloco |
| Causa | pedaços livres separados | só se entrega em tamanho fixo |
| Exemplo | 90 + 90 + 90 = 270 livres, e 100 não cabe | pediu 10.000, recebeu 12.288 |
| Remédio | juntar tudo num canto (caro) | blocos menores (mais controle) |

A saída que venceu foi cortar tudo em **páginas** do mesmo tamanho e aceitar que elas fiquem espalhadas. Some a externa; fica um pouco da interna, na última página.

```js
const paginas = (bytes, pagina = 4096) => { const n = Math.ceil(bytes / pagina); return `${n} páginas, ${n * pagina - bytes} bytes de sobra`; };
console.log(paginas(10_000));
console.log(paginas(4096));
console.log(paginas(4097));
```
```tela
3 páginas, 2288 bytes de sobra
1 páginas, 0 bytes de sobra
2 páginas, 4095 bytes de sobra
```

## Como o sistema lembra o que está livre
| Jeito | Como é | Bom | Ruim |
|---|---|---|---|
| Mapa de bits | um 0 ou 1 por unidade | tamanho fixo e simples | procurar muitos zeros seguidos é lento |
| Lista | "livre a partir de 5, tamanho 3" | acha buracos rápido | ao liberar, é preciso juntar vizinhos livres |

Esquecer de juntar vizinhos cria dois buracos de 5 onde há um de 10.

## Passo a passo: "falta memória"
1. Falta no **total** ou só um pedaço grande e inteiro?
2. O gasto sobe sem parar? Pode ser vazamento: algo guardado que ninguém usa mais.
3. Sobe e fica num patamar? Pode ser só o pico.
4. Estourou a pilha? Procure uma função que se chama sem fim.
5. Antes de comprar memória, meça num dia cheio.

## Para fazer hoje
- [ ] Anotei quanta memória um programa meu usa ao abrir e depois de uma hora.
