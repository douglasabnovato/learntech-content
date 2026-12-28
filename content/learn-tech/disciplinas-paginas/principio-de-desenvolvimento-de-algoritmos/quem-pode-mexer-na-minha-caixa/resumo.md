# Quem pode mexer na minha caixa?

O Ivo fez uma rotina para mostrar os três sabores mais vendidos. Ela punha a lista em ordem e pegava os três primeiros. Funcionou.

No dia seguinte, a Dalva reclamou:

— O cardápio da parede está fora de ordem!

— Mas eu só **olhei** a lista…

**Para quem é.** Para quem já escreve funções e foi surpreendido por um valor que mudou sozinho, ou que não mudou. **Para ir mais fundo:** funções desde o começo, em [Funções](/disciplinas/algoritmos/funcoes); listas, em [Vetores](/disciplinas/algoritmos/vetores).

## A ideia central: entregar uma cópia ou dizer onde está

Quando você chama uma rotina, pode entregar o valor de dois jeitos:

| | Por valor | Por referência |
|---|---|---|
| Entrega | uma **cópia** | o **endereço** da caixa |
| Se a rotina muda | só a cópia muda | o original muda |
| Parecido com | dar uma foto do caderno | emprestar o caderno |

No pseudocódigo do VisuAlg, a palavra `var` antes do parâmetro pede a referência. Só para ler:

```text
procedimento area(raio: real; var resposta: real)
```

**Em JavaScript**, número e texto chegam como cópia. Com lista e objeto, a rotina recebe uma cópia do **endereço**: os dois lados olham para a mesma lista.

```js
function dobraNumero(n) { n = n * 2; }
function dobraLista(v) { for (let i = 0; i < v.length; i++) v[i] = v[i] * 2; }
function trocaLista(v) { v = [0, 0]; }
let preco = 5;
const precos = [5, 7];
dobraNumero(preco);
dobraLista(precos);
trocaLista(precos);
console.log(preco, precos.join(' '));
```
```tela
5 10 14
```

O número ficou igual. A lista mudou por dentro. E trocar a lista inteira, em `trocaLista`, não mexeu na de fora: só mudou para onde a variável de dentro aponta. Aqui está a diferença para o `var` do VisuAlg: com ele, trocar o valor inteiro também mudaria a variável de fora.

A [demonstração](/laboratorio/quem-pode-mexer-na-minha-caixa) mostra as duas entregas, passo a passo.

## Exemplo completo: os sabores e as sobras

**1. O conserto do Ivo.** O `sort` do JavaScript ordena a **própria** lista. Copie antes:

```js
const cardapio = [{ sabor: 'coco', vendas: 12 }, { sabor: 'uva', vendas: 30 }, { sabor: 'limão', vendas: 21 }];
function maisVendidos(lista, quantos) {
  const copia = [...lista];
  copia.sort((a, b) => b.vendas - a.vendas);
  return copia.slice(0, quantos).map((s) => s.sabor);
}
console.log(maisVendidos(cardapio, 2).join(', '));
console.log(cardapio.map((s) => s.sabor).join(', '));
```
```tela
uva, limão
coco, uva, limão
```

A cópia é rasa: a lista é nova, mas os sabores dentro dela são os mesmos. Mudar `copia[0].vendas` mudaria o cardápio. Para copiar também o que há dentro, existe `structuredClone(lista)`.

**2. Dez lugares, poucos ocupados.** Num programa de estudo de 2008, uma lista de resultados tinha dez lugares. O programa enchia só alguns e mostrava os dez. O resto saía como zero, e parecia resposta.

Refeito por nós, com cinco lugares:

```js
const vendas = [14, 9, 20, 7, 32];
const pares = new Array(5).fill(0);
let ocupados = 0;
for (const v of vendas) {
  if (v % 2 === 0) {
    pares[ocupados] = v;
    ocupados = ocupados + 1;
  }
}
console.log('todos os lugares:', pares.join(' '));
console.log('só os ocupados:  ', pares.slice(0, ocupados).join(' '));
```
```tela
todos os lugares: 14 20 32 0 0
só os ocupados:   14 20 32
```

**Tamanho e ocupação são números diferentes**, como em [Vetores](/disciplinas/algoritmos/vetores). Quem guarda numa lista de tamanho fixo precisa guardar também quantos já entraram. Em JavaScript, `push` faz essa conta por você; em C, ela é sua.

## Função que responde, rotina que faz

| | Responde | Faz |
|---|---|---|
| Exemplo | `media(a, b)` | `imprimeRecibo(venda)` |
| Como testar | compare a resposta | veja o que mudou fora |
| Nome bom | o que devolve | um verbo |

Prefira a que responde. Quando precisar mexer no que recebeu, **diga no nome**: `ordenaNoLugar`, e não `olhaLista`.

Rotina que guarda o resultado numa variável de fora, que todos usam, funciona num programa pequeno. No grande, fica difícil descobrir quem mudou o quê.

## Passo a passo: antes de escrever uma rotina

1. Escreva o que entra, o que sai e o que ela **pode mudar**.
2. Se não precisa mudar nada, faça-a devolver a resposta.
3. Se precisa ordenar ou apagar, copie primeiro.
4. Se muda o que recebeu, ponha isso no nome.
5. Teste olhando também a entrada, depois da chamada.
6. Em lista de tamanho fixo, devolva junto quantos lugares foram usados.

## Para fazer hoje

- [ ] Escolher uma função sua que recebe uma lista e conferir se a lista de fora muda.
