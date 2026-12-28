# A mesma resposta, com menos contas

O banco de alimentos do bairro recebe doações todo dia. Dalva cuida do depósito e quer saber: "quantos quilos entraram entre o dia 2 e o dia 5?" Renan fez um programa que responde certo. Com um ano de dados e mil perguntas por dia, ele começou a travar.

**Para quem é.** Quem já escreve laços e funções e nunca parou para contar o trabalho deles. **Para ir mais fundo:** a contagem linha a linha, em [Introdução à análise de complexidade](/disciplinas/estrutura-de-dados-1/introducao-e-complexidade).

## A ideia central: conte passos, e não segundos
O relógio muda com a máquina, com o que mais está aberto e até com a temperatura. O **número de passos** não muda. Por isso, para comparar dois jeitos de resolver, escolha uma operação que represente o trabalho e conte quantas vezes ela acontece.

Que operação? A que mais se repete: uma soma, uma comparação, uma leitura no disco. Diga sempre qual você contou.

## Exemplo completo: os quilos entre dois dias
O jeito direto soma tudo de novo a cada pergunta:

```js
const quilos = [12, 30, 0, 45, 8, 22, 17];
function somarDeNovo(lista, de, ate) {
  let total = 0, contas = 0;
  for (let dia = de; dia <= ate; dia++) { total += lista[dia]; contas++; }
  return { total, contas };
}
console.log(somarDeNovo(quilos, 2, 5));
```
```tela
{ total: 75, contas: 4 }
```

Os dias começam em 0, como as posições da lista. A resposta está certa. Agora, a outra ideia: guardar o **acumulado**. Na casa `d`, fica a soma de tudo o que entrou **antes** do dia `d`.

```js
function acumular(lista) {
  const ate = [0];
  for (const kg of lista) ate.push(ate[ate.length - 1] + kg);
  return ate;
}
const acumulado = acumular(quilos);
console.log(acumulado);
const entre = (de, ate) => acumulado[ate + 1] - acumulado[de];
console.log(entre(2, 5));
```
```tela
[
   0, 12,  42,  42,
  87, 95, 117, 134
]
75
```

Uma subtração, qualquer que seja o tamanho do intervalo. O preço foi pago antes: sete somas e uma lista a mais na memória.

Vale a pena? Depende de quantas perguntas vêm:

```js
function trabalho(dias, perguntas) {
  return { deNovo: dias * perguntas, comAcumulado: dias + perguntas };
}
console.log(trabalho(365, 1), trabalho(365, 1000));
```
```tela
{ deNovo: 365, comAcumulado: 366 } { deNovo: 365000, comAcumulado: 1365 }
```

Aqui, cada pergunta cobre o ano inteiro, que é o caso mais caro. Para uma pergunta só, o jeito direto ganha por uma conta. Para mil, perde de longe. **Não existe o melhor algoritmo. Existe o melhor para um uso.**

## O que mais se pode economizar
Tempo é um dos gastos. Há outros:

| Gasto | Pergunta |
|---|---|
| tempo | quantos passos? |
| memória | quanto guarda a mais, além da entrada? |
| leitura e escrita | quantas idas ao disco ou à rede? |
| gente | alguém consegue entender e consertar? |

O acumulado troca memória por tempo. É uma das trocas mais comuns da programação.

## Dividir em partes, sem surpresa
Um programa grande se escreve de cima para baixo: primeiro as partes, depois o miolo de cada uma. Cada parte vira uma função, que recebe algo e devolve algo.

O cuidado é com o que ela **estraga**. Em JavaScript, a função recebe uma cópia do número, mas, no caso da lista, recebe o acesso à **mesma** lista:

```js
const chegada = [30, 12, 45];
const maiorErrado = (lista) => lista.sort((a, b) => b - a)[0];
console.log(maiorErrado(chegada), chegada);
```
```tela
45 [ 45, 30, 12 ]
```

A resposta saiu certa, e a ordem de chegada se perdeu. Quem pediu só o maior não esperava por isso. Além de estragar, ela trabalha demais: para achar o maior, uma passada basta.

## Passo a passo: antes de otimizar
1. Escreva o jeito direto e teste. Ele será a sua régua.
2. Escolha a operação e conte, com uma variável `contas`.
3. Pergunte quantas vezes a função será chamada, e com que tamanho.
4. Procure trabalho repetido. Dá para guardar?
5. Escreva o segundo jeito e compare as **respostas** dos dois em muitos casos.
6. Só então compare as contas.
7. Se a diferença não importa para quem usa, fique com o mais fácil de ler.

## Para fazer hoje
- [ ] Escolha uma função sua, ponha uma variável `contas` no laço e rode com 10 e com 20 itens.
