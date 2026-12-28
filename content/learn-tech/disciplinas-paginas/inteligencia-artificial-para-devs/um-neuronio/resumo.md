# Um neurônio

O comprador só leva o fardo se ele estiver seco **e** limpo. Fácil de escrever em regra. Mas Téo quer ver uma máquina chegar lá só com exemplos. Ela tem três números para mexer e uma instrução: errou, mexa um pouco.

**Para quem é.** Quem já ouviu "rede neural" e quer abrir a tampa. **Para ir mais fundo:** as tabelas de "e", "ou" e "ou exclusivo", feitas com peças, em [Sim, não, e, ou](/disciplinas/arquitetura-de-computadores/sim-nao-e-ou).

## A ideia central: somar com pesos e comparar
Um **neurônio artificial** faz três coisas:

1. multiplica cada entrada por um **peso**, que diz o quanto ela importa e para que lado;
2. soma tudo com um número fixo, o **viés**, que diz o quanto ele já é inclinado a responder sim;
3. passa a soma por uma **função de ativação**, que decide o que sai.

No **perceptron**, a ativação é um degrau: soma maior do que zero, sai 1; senão, 0. **Aprender** é achar os pesos e o viés.

## Exemplo completo: seco e limpo
A regra de ajuste é curta. Se devia sair 1 e saiu 0, some a entrada aos pesos. Se foi o contrário, tire. Se acertou, não mexa.

```js
function treinar(exemplos, maximo) {
  let pesos = [0, 0], vies = 0;
  const erros = [];
  for (let volta = 0; volta < maximo; volta++) {
    let errou = 0;
    for (const [entrada, certo] of exemplos) {
      const saiu = pesos[0] * entrada[0] + pesos[1] * entrada[1] + vies > 0 ? 1 : 0;
      const ajuste = certo - saiu;
      pesos = pesos.map((p, i) => p + ajuste * entrada[i]);
      vies += ajuste;
      errou += Math.abs(ajuste);
    }
    erros.push(errou);
    if (errou === 0) break;
  }
  return `pesos ${pesos.join(' e ')}, viés ${vies}, erros por volta: ${erros.join(' ')}`;
}
const e = [[[0, 0], 0], [[0, 1], 0], [[1, 0], 0], [[1, 1], 1]];
console.log(treinar(e, 20));
```
```tela
pesos 2 e 1, viés -2, erros por volta: 1 3 3 2 1 0
```

Confira à mão. Seco e limpo: 2 + 1 − 2 = 1, maior do que zero, sai **1**. Só seco: 2 − 2 = 0, não é maior, sai **0**. Só limpo: 1 − 2 = −1, sai **0**. Nenhum: −2, sai **0**. Ninguém escreveu a regra.

Repare que os erros **subiram** antes de cair. É normal: consertar um exemplo pode estragar outro.

## Até onde um neurônio vai
Agora outra regra. Dois sensores vigiam a esteira, e o alarme deve tocar quando **só um** deles acende, sinal de que o outro quebrou:

```js
const soUm = [[[0, 0], 0], [[0, 1], 1], [[1, 0], 1], [[1, 1], 0]];
console.log(treinar(soUm, 12));
```
```tela
pesos -1 e 0, viés 1, erros por volta: 2 3 4 4 4 4 4 4 4 4 4 4
```

Nunca chega a zero, e mais voltas não ajudam. O motivo é um desenho. Ponha os quatro casos nos cantos de um quadrado: os dois "sim" ficam em cantos opostos. Um neurônio só sabe traçar **uma reta** e dizer "deste lado, sim". Nenhuma reta separa cantos opostos.

```text
  1 | sim     não
    |
  0 | não     sim
    +-------------
       0       1
```

Quando uma reta basta, o problema é **linearmente separável**, e há um teorema que garante: o perceptron acha a reta. Quando não basta, ele fica trocando de erro para sempre.

## Outras ativações
O degrau tem um defeito: errar por pouco e errar por muito dão a mesma saída. Por isso, há ativações suaves:

| Função | O que sai | Uso comum |
|---|---|---|
| **degrau** | 0 ou 1 | o perceptron original |
| **sigmoide** | entre 0 e 1 | última camada, resposta sim ou não |
| **tangente hiperbólica** | entre −1 e 1 | camadas do meio, redes de sequência |
| **ReLU** | 0 se negativo; senão, o próprio número | camadas do meio, redes profundas |
| **linear** | o próprio número | última camada, quando a resposta é um número |

```js
const sigmoide = (z) => 1 / (1 + Math.exp(-z));
for (const z of [-4, -1, 0, 1, 4]) {
  console.log(z, '|', z > 0 ? 1 : 0, '|', sigmoide(z).toFixed(2), '|', Math.tanh(z).toFixed(2), '|', Math.max(0, z));
}
```
```tela
-4 | 0 | 0.02 | -1.00 | 0
-1 | 0 | 0.27 | -0.76 | 0
0 | 0 | 0.50 | 0.00 | 0
1 | 1 | 0.73 | 0.76 | 1
4 | 1 | 0.98 | 1.00 | 4
```

A ativação **não** define os pesos. Os pesos vêm do treino. Ela define o que se faz com a soma.

## Um engano que se repete
O neurônio de McCulloch e Pitts, de 1943, já fazia a conta, mas **não aprendia**: os valores eram fixados por alguém. O perceptron, de Frank Rosenblatt, é de 1957 e 1958, e aprende. E o limite que Minsky e Papert mostraram, em 1969, era o da rede de **uma camada**. A [página sobre o perceptron](https://en.wikipedia.org/wiki/Perceptron) lembra que os dois já sabiam que com mais camadas o "só um" era possível.

## Passo a passo: um neurônio dá conta?
1. Escreva as entradas como números.
2. Faça a tabela dos casos.
3. Com duas entradas, desenhe os pontos. Uma reta separa?
4. Treine e acompanhe os erros por volta.
5. Não zerou? Primeiro, ponha as entradas em escalas parecidas e dê mais voltas: às vezes são dezenas. Se continuar, os rótulos têm erro, falta uma entrada ou falta uma camada.

## Para fazer hoje
- [ ] Escreva três pesos e um viés para decidir se você leva guarda-chuva. Teste com os últimos cinco dias.
