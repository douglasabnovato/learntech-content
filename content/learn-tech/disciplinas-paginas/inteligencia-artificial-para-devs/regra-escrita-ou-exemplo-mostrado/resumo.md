# Regra escrita ou exemplo mostrado

Na cooperativa de reciclagem, Ivone separa materiais há vinte anos. Pega, olha, joga no monte certo. Téo programa e quer que uma câmera ajude. "Me diga a regra", ele pede. "Vidro é pesado", ela responde. E a garrafa de plástico cheia de água? "Ah, essa eu sei que é plástico." Como ela sabe? Ela não consegue dizer.

**Para quem é.** Quem programa e nunca fez um sistema que aprende.

## A ideia central: duas maneiras de ensinar
**Inteligência artificial** é o nome da área que faz programas para tarefas que associamos a gente esperta: reconhecer, decidir, conversar, jogar. Há duas maneiras de chegar lá:

- **Regra escrita.** Uma pessoa diz como decidir, e o programa segue. É a linha chamada de **simbólica**.
- **Exemplo mostrado.** O programa recebe casos já resolvidos e ajusta a própria conta. É o **aprendizado de máquina**.

Uma cabe dentro da outra: a IA contém o aprendizado de máquina, que contém as redes neurais, que contêm o aprendizado profundo, com redes de muitas camadas.

## Exemplo completo: as duas maneiras no mesmo problema
Primeiro, regras. Cada uma tem uma condição, uma resposta e um motivo:

```js
const regras = [
  { se: (i) => i.puxaIma, entao: 'aço', porque: 'gruda no ímã' },
  { se: (i) => i.peso > 150, entao: 'vidro', porque: 'pesa mais de 150 g' },
  { se: (i) => i.transparente, entao: 'plástico', porque: 'é leve e transparente' },
  { se: () => true, entao: 'alumínio', porque: 'foi o que sobrou' },
];
function decidir(item) {
  const regra = regras.find((r) => r.se(item));
  return `${regra.entao}, porque ${regra.porque}`;
}
console.log(decidir({ peso: 230, transparente: true }));
console.log(decidir({ peso: 28, transparente: true }));
console.log(decidir({ peso: 540, transparente: true }), '(era uma garrafa de plástico cheia de água)');
```
```tela
vidro, porque pesa mais de 150 g
plástico, porque é leve e transparente
vidro, porque pesa mais de 150 g (era uma garrafa de plástico cheia de água)
```

A vantagem é grande: o programa **explica** cada resposta. O problema também aparece: a terceira está errada, e consertar pede mais uma regra. Depois outra. A ordem delas também passa a importar.

Agora, exemplos. Em vez de escrever 150, Téo dá oito itens já separados por Ivone e deixa o programa procurar o corte:

```js
const exemplos = [[24, 'plástico'], [31, 'plástico'], [45, 'plástico'], [88, 'plástico'],
  [120, 'vidro'], [190, 'vidro'], [230, 'vidro'], [410, 'vidro']];
function erros(corte) {
  return exemplos.filter(([peso, certo]) => (peso > corte ? 'vidro' : 'plástico') !== certo).length;
}
let melhor = 0;
for (let corte = 0; corte <= 400; corte++) if (erros(corte) < erros(melhor)) melhor = corte;
console.log('corte de Téo, 150:', erros(150), 'erro');
console.log('corte achado:', melhor, 'com', erros(melhor), 'erros');
```
```tela
corte de Téo, 150: 1 erro
corte achado: 88 com 0 erros
```

Ninguém digitou o 88. Ele veio dos dados, e é isso que se chama de **aprender** aqui: usar exemplos para escolher os números de uma conta. A conta, "peso maior do que um corte", ainda foi uma pessoa que escolheu. Com outros oito itens, o corte seria outro. E nenhum corte de peso resolve a garrafa cheia: para isso, falta olhar outra coisa além do peso.

## Uma história curta, com as datas certas
| Quando | O que houve |
|---|---|
| 1943 | McCulloch e Pitts descrevem um neurônio em forma de conta |
| 1950 | Turing troca "a máquina pensa?" por um jogo de perguntas |
| 1956 | um encontro de verão em Dartmouth dá nome à área |
| 1958 | Rosenblatt descreve o **perceptron**, que ajusta os próprios pesos |
| 1959 | Samuel publica o estudo do programa que aprende damas |
| 1964 | começa o Dendral, tido como o primeiro sistema especialista |
| 1969 | Minsky e Papert mostram o limite do perceptron de **uma** camada |
| 1986 e 2000 | o termo *deep learning* aparece, primeiro em outro assunto, depois nas redes neurais |
| 2012 | uma rede profunda, a AlexNet, vence com folga uma disputa de imagens |
| 2020 | sai o GPT-3 |

As datas estão nas páginas em inglês da Wikipédia sobre o [perceptron](https://en.wikipedia.org/wiki/Perceptron), o [encontro de Dartmouth](https://en.wikipedia.org/wiki/Dartmouth_workshop), o [jogo de Turing](https://en.wikipedia.org/wiki/Turing_test), [Arthur Samuel](https://en.wikipedia.org/wiki/Arthur_Samuel_%28computer_scientist%29), o [Dendral](https://en.wikipedia.org/wiki/Dendral), o [GPT-3](https://en.wikipedia.org/wiki/GPT-3), o [aprendizado profundo](https://en.wikipedia.org/wiki/Deep_learning) e a [AlexNet](https://en.wikipedia.org/wiki/AlexNet).

A regra escrita não morreu. Imposto, prazo e desconto continuam em regras, porque ali a resposta precisa ser exata e explicada.

## Passo a passo: regra ou exemplo?
1. Dá para escrever a decisão em poucas frases, sem exceção? Escreva a regra.
2. Uma pessoa acerta, mas não sabe explicar como? É candidato a exemplos.
3. Há casos já resolvidos, com a resposta certa? Sem eles, não há com que aprender.
4. Errar de vez em quando é aceitável? O modelo **vai** errar.
5. Alguém terá direito a uma explicação? Prefira regra, ou um modelo que se deixe explicar.

## Para fazer hoje
- [ ] Escolha uma decisão do seu dia e tente escrevê-la em três regras. Depois, ache um caso que elas erram.
