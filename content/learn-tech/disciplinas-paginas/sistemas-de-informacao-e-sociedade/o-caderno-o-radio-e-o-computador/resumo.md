# O caderno, o rádio e o computador

Na última cheia, a régua da ponte marcou 2,10 m às três da tarde. Dona Zefa leu e anotou no caderno, como faz há vinte anos. Às cinco, a água entrou na Rua de Baixo, e metade das casas ainda não tinha sido avisada. O número existia, estava certo e foi anotado na hora. Só não chegou a tempo **a quem precisava dele**.

**Para quem é.** Quem vai trabalhar com sistemas e quer enxergar mais que a tela. Não precisa saber programar; os blocos de código podem ser pulados. **Para ir mais fundo:** quando um dado muda uma decisão, em [Um relatório que ninguém usa](/disciplinas/introducao-a-analise-de-sistemas/um-relatorio-que-ninguem-usa).

## A ideia central: o sistema é tudo que leva o aviso até a porta
O bairro Beira-Rio criou uma **rede de avisos de enchente**. A Nair coordena. O Caio programa. A primeira ideia dele foi um aplicativo. A primeira pergunta dela foi: "e a Dona Zefa, sai de cena?".

Um **sistema de informação** junta quatro partes:

| Parte | Na rede do bairro | O que acontece se falta |
|---|---|---|
| **trabalho a fazer** | avisar cada casa antes de a água chegar | programa que funciona e não serve |
| **pessoas** | Dona Zefa, Nair, quem atende, quem mora | aviso que ninguém entende ou acredita |
| **combinados** | quem avisa, quando, com que palavras | três pessoas esperando uma pela outra |
| **tecnologia** | régua, caderno, rádio, telefone, computador | tudo depende de correr e gritar |

As quatro partes vêm de uma ideia dos anos 1960, de Harold Leavitt: mexer em uma mexe nas outras. O computador entra na última linha. Por isso a Dona Zefa, a régua, o caderno e o costume de anotar **já eram** um sistema de informação. Faltava um combinado.

O bairro, as pessoas e os números deste curso são inventados, e cada capítulo usa os seus. É um exemplo de estudo: numa enchente de verdade, quem orienta é a Defesa Civil da sua cidade.

## Exemplo completo: onde se perderam duas horas
O Caio escreve as etapas daquele dia, em minutos depois da leitura:

```js
const etapas = [
  { nome: 'ler a régua e anotar', minutos: 5, parte: 'pessoas' },
  { nome: 'alguém abrir o caderno', minutos: 60, parte: 'combinados' },
  { nome: 'achar quem decide', minutos: 35, parte: 'combinados' },
  { nome: 'ligar para 20 casas, uma a uma', minutos: 40, parte: 'tecnologia' },
];
const total = etapas.reduce((s, e) => s + e.minutos, 0);
const porParte = {};
for (const e of etapas) porParte[e.parte] = (porParte[e.parte] ?? 0) + e.minutos;
console.log('total:', total, 'min; a água levou 120');
console.log(porParte);
```
```tela
total: 140 min; a água levou 120
{ pessoas: 5, combinados: 95, tecnologia: 40 }
```

Das duas horas e vinte, mais de uma hora e meia foi espera por um **combinado**. Um aplicativo que ligasse para as vinte casas de uma vez pouparia uns 40 minutos. O aviso levaria pouco mais de 100 minutos, em vez de 140. Combinar que a Dona Zefa liga direto para a Nair pouparia mais, e de graça. Os dois juntos são melhores ainda.

## Do número ao aviso
O mesmo número muda de papel no caminho:

- **Dado:** "210". Sozinho, pode ser qualquer coisa.
- **Informação:** "o rio está em 2,10 m às 15h e subiu 40 cm em uma hora". Tem unidade, lugar, hora e comparação.
- **Decisão:** "a Rua de Baixo sai agora".

```js
const leituras = [{ hora: 13, cm: 140 }, { hora: 14, cm: 170 }, { hora: 15, cm: 210 }];
const RUA_DE_BAIXO = 290; // altura, na régua, em que a água entra na rua
const [antes, agora] = leituras.slice(-2);
const subida = (agora.cm - antes.cm) / (agora.hora - antes.hora);
const faltam = subida > 0 ? (RUA_DE_BAIXO - agora.cm) / subida : Infinity;
console.log(`subiu ${subida} cm por hora; nesse ritmo, chega em ${faltam} horas`);
```
```tela
subiu 40 cm por hora; nesse ritmo, chega em 2 horas
```

A conta supõe que o ritmo não muda, e rio não assina contrato. Ela serve para **não esperar**, e não para marcar hora. O `Infinity` cobre o rio parado ou descendo. E a conta tem dois furos, que aparecem justo numa cheia. Depois da meia-noite, a hora volta a 0, e o rio que sobe parece descer. E, se a água **já passou** de 290, o resultado não faz sentido. Um programa de verdade guarda a data junto com a hora e pergunta primeiro: "já chegou?".

## Uma volta rápida pela história
Primeiro, um computador enorme para a empresa inteira. Depois, um em cada mesa. Depois, todos ligados em rede, e a rede no bolso. A cada passo, mais gente entrou no sistema, inclusive quem nunca pediu para entrar. O morador da Rua de Baixo não usa nada e está no cadastro. É por isso que este curso junta sistemas **e** sociedade.

## Passo a passo: desenhar um sistema que já existe
1. Escolha **um** resultado: "a casa foi avisada".
2. Siga o caminho de trás para a frente, até o primeiro número.
3. Em cada passo, escreva quem faz, com o quê e quanto demora.
4. Marque cada passo com uma das quatro partes.
5. Some os tempos. Comece pelo maior, seja ele tecnologia ou não.
6. Pergunte a quem faz o passo. O desenho sai errado sem essa pessoa.

## Para fazer hoje
- [ ] Escolha um aviso que chega tarde na sua casa, escola ou trabalho. Liste os passos e marque o mais demorado.
