# O minuto em que abre a venda

Sexta, meio-dia. Abriu a venda da temporada. Em um minuto, chegaram 1.800 pessoas. O site aguentou 300. Os outros viram uma página branca e foram fazer outra coisa.

Na terça, às três da tarde, havia duas pessoas no site.

— Compro um computador para sexta ou para terça? — perguntou a Dona Irene.

**Para quem é.** Para quem quer entender como um site cresce e encolhe sozinho.

## A ideia central: mais braços, e não um braço maior

| Jeito | O que faz | Limite |
|---|---|---|
| crescer **para cima** | troca por uma máquina maior | existe a maior de todas; e trocar costuma parar o site |
| crescer **para os lados** | põe mais cópias iguais | o programa precisa aceitar |

Para os lados, faltam duas peças. O **balanceador** recebe todo mundo e reparte entre as cópias. O **escalador automático** olha o movimento e liga ou desliga cópias, entre um [mínimo e um máximo](https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html) que você define.

O mínimo protege do imprevisto. O máximo protege o **bolso**.

## Exemplo completo: a cópia que chega atrasada

Cada cópia atende 300 pessoas por minuto. Uma nova leva 3 minutos para ligar. O escalador olha o movimento do minuto e pede o que falta.

```js
const chegam = [100, 100, 1800, 1800, 1500, 1200, 900, 600, 300, 100, 100, 100];
const POR_COPIA = 300, DEMORA = 3, MAXIMO = 8;

function simular(minimo) {
  let ligadas = minimo, chegando = [], perdidas = 0, minutosDeCopia = 0;
  const historia = [];
  chegam.forEach((gente, minuto) => {
    ligadas += chegando.filter((m) => m === minuto).length;      // as que ficaram prontas
    chegando = chegando.filter((m) => m > minuto);
    perdidas += Math.max(0, gente - ligadas * POR_COPIA);
    minutosDeCopia += ligadas + chegando.length;                 // paga-se desde a partida
    historia.push(ligadas);
    const precisa = Math.min(MAXIMO, Math.max(minimo, Math.ceil(gente / POR_COPIA)));
    const total = ligadas + chegando.length;
    for (let i = total; i < precisa; i++) chegando.push(minuto + DEMORA);
    if (precisa < ligadas) ligadas = precisa;                    // desliga o que sobra
  });
  return { historia: historia.join(' '), perdidas, minutosDeCopia };
}
console.log('mínimo 1:', simular(1));
console.log('mínimo 6:', simular(6));
```
```tela
mínimo 1: {
  historia: '1 1 1 1 1 6 4 3 2 1 1 1',
  perdidas: 4200,
  minutosDeCopia: 33
}
mínimo 6: {
  historia: '6 6 6 6 6 6 6 6 6 6 6 6',
  perdidas: 0,
  minutosDeCopia: 72
}
```

O escalador reagiu na hora, e mesmo assim muita gente ficou de fora. Ele só vê o movimento **depois** que chega, e a cópia demora. Contra um pico de um minuto, reagir não basta.

### Se eu sei a hora, não espero

A venda abre sexta ao meio-dia. Então a Luzia **marca hora**: às 11h50, o mínimo passa a 6; às 13h, volta a 1.

```js
const horasDoMes = 730;
const sempreSeis = 6 * horasDoMes;
const marcado = 1 * horasDoMes + 5 * (70 / 60) * 4;      // cinco a mais, 70 minutos, quatro sextas
console.log('seis o mês todo:', sempreSeis, 'horas de cópia');
console.log('com hora marcada:', Math.round(marcado), 'horas de cópia');
```
```tela
seis o mês todo: 4380 horas de cópia
com hora marcada: 753 horas de cópia
```

Mesma proteção na sexta, um sexto da conta. É a elasticidade do [capítulo 1](/disciplinas/computacao-em-nuvem/o-computador-dos-outros) usada de propósito.

### O programa aceita?

Se a primeira visita cai na cópia A e a segunda na B, a B precisa reconhecer a pessoa. O carrinho não pode morar na memória de A. Ele vai para o banco ou para um lugar comum às duas. É a regra do [capítulo 3](/disciplinas/computacao-em-nuvem/fatias-da-mesma-maquina): nada importante mora na cópia.

E crescer o site não cresce o **banco**. Se ele aguenta 1.000 pedidos por minuto, vinte cópias só servem para derrubá-lo mais depressa.

## Passo a passo: preparar um dia cheio

1. Escreva quantas pessoas vêm no **pior minuto**, e não no dia.
2. Meça quantas uma cópia atende, com teste.
3. Divida, arredonde para cima e some uma de folga.
4. A hora é conhecida? Marque. Não é? Deixe um mínimo maior.
5. Defina o máximo pelo que o banco aguenta e pelo que você pode pagar.
6. Decida o que mostrar a quem não couber.
7. Ensaie antes, e avise o fornecedor se o contrato pedir.

## Para fazer hoje

- [ ] Escolha um serviço que você usa e escreva a hora mais cheia dele. É conhecida ou surpresa?
