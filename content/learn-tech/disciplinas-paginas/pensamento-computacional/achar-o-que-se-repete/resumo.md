# Achar o que se repete e escrever o passo a passo

Depois de dividir e simplificar, vem uma pergunta boa: **já vi algo parecido?** Se sim, a solução se aproveita. Se ela for escrita sem buracos, outra pessoa, ou uma máquina, pode segui-la.

**Para quem é.** Quem resolve a mesma coisa toda semana e quer escrever o jeito. Leia antes [Partir o problema e escolher o que importa](/disciplinas/pensamento-computacional/partir-o-problema).

## A ideia central: do caso para a regra

| Etapa | O que faço |
|---|---|
| 1. Casos | resolvo dois ou três à mão |
| 2. Padrão | vejo o que mudou e o que ficou igual |
| 3. Regra | dou nome ao que muda |
| 4. Algoritmo | escrevo os passos, com começo e fim |
| 5. Prova | sigo os passos num caso novo **e nas pontas** |

## Exemplo completo: a escala de limpeza do prédio
Cinco apartamentos se revezam para limpar a escada: 11, 12, 21, 22 e 31. Quem limpa na semana 38?

**Casos à mão.**

| Semana | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| Apartamento | 11 | 12 | 21 | 22 | 31 | 11 | 12 |

**O padrão.** A lista volta ao começo a cada 5 semanas. A semana 6 é igual à 1, e a 7, igual à 2.

**A regra.** O que interessa é o **resto** da divisão por 5. A semana 7 dá resto 2: segundo da lista. A semana 38: 38 = 7 × 5 + 3. Resto 3: terceiro da lista, o **21**.

**A ponta que quebra a regra.** A semana 5 dá resto **zero**, e não existe apartamento na posição zero. O certo é o último.

**O algoritmo.**
1. Receba o número da semana e a lista de apartamentos.
2. Divida a semana pelo tamanho da lista e fique com o resto.
3. Se o resto for zero, a resposta é o último da lista.
4. Se não, a resposta é o apartamento na posição do resto.

O passo 2 diz "tamanho da lista", e não "5". Se um vizinho entrar, a regra continua servindo, com um cuidado: a ordem pula. Ao mudar a lista, recomece a contagem. E conte semanas corridas desde uma data: se o número volta a 1 em janeiro, a volta fica pela metade.

**Em código.** Não é preciso entender cada sinal agora. Compare com os quatro passos:

```js
function quemLimpa(semana, lista) {
  const resto = semana % lista.length;
  if (resto === 0) return lista[lista.length - 1];
  return lista[resto - 1];
}
const predio = [11, 12, 21, 22, 31];
console.log(quemLimpa(38, predio), quemLimpa(5, predio), quemLimpa(1, predio));
```
```tela
21 31 11
```

Falta um caso. Com a lista vazia, este código responde `undefined`, que quer dizer "sem valor". Alguém precisa decidir o que fazer.

## Conferir à mão
Antes de confiar, siga o algoritmo com lápis, uma linha por passo. É o **teste de mesa**:

| Semana | Resto | É zero? | Resposta |
|---|---|---|---|
| 1 | 1 | não | 11 |
| 5 | 0 | sim | 31 |
| 38 | 3 | não | 21 |

Escolha um caso comum, o primeiro, o último e um esquisito.

## Passo a passo
1. Resolva três casos à mão e anote como fez.
2. Risque o que é igual nos três. O que sobra é o que muda: dê um nome.
3. Escreva os passos com esses nomes, um verbo por linha.
4. Faça o teste de mesa com as pontas: zero, um, o último, a lista vazia.
5. Achou um erro? Corrija o **passo**, e não só aquele caso.
6. Só então automatize.

## Para fazer hoje
- [ ] Resolvi três casos parecidos, achei a regra e a testei na ponta.
