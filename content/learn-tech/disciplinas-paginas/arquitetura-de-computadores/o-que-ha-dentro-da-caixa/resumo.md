# O que há dentro da caixa

A quadra do bairro vai ganhar um placar eletrônico. Lia e Davi receberam três ofertas: uma plaquinha de 40 reais, um computador do tamanho de um livro e um notebook usado. "Qual é o melhor?" é a pergunta errada. A certa é: **melhor para fazer o quê?**

**Para quem é.** Primeira leitura: não precisa saber nada de circuito. **Para ir mais fundo:** o processador por dentro, em [Um processador em cem linhas](/disciplinas/organizacao-de-computadores/um-processador-em-cem-linhas).

## A ideia central: cinco papéis, em qualquer tamanho
Do placar ao celular, todo computador tem alguém para cada papel:

| Papel | Quem faz | No placar |
|---|---|---|
| Receber | entrada: botões, teclado, câmera, rede | o botão "+1" da mesa |
| Fazer | processador | somar, contar o tempo |
| Lembrar agora | memória principal (RAM); some sem energia | os pontos desta partida |
| Guardar | disco, cartão, memória flash; fica sem energia | o programa e o resultado final |
| Mostrar | saída: tela, som, rede | os números acesos |

Os papéis conversam por fios compartilhados, o **barramento**. Por ele passam três coisas: **onde** (o endereço), **o quê** (o dado) e **a ordem** (ler ou escrever).

E há o **programa**. Ele fica na mesma memória que os dados. Por isso a caixa que hoje é placar amanhã vira relógio: troca-se o programa, e não a caixa. Essa ideia, de guardar o programa como se fosse dado, é da década de 1940 e leva o nome de John von Neumann.

## Exemplo completo: escolher a caixa do placar
Primeiro escreva o que o placar **precisa**. Só depois olhe as ofertas. Os números abaixo são inventados para o exemplo.

```js
const precisa = { ram: 0.001, guarda: 0.02, rede: false, ligaEm: 5 };
const ofertas = [
  { nome: 'plaquinha', preco: 40, ram: 0.002, guarda: 0.032, rede: false, ligaEm: 1, watts: 0.5 },
  { nome: 'mini', preco: 450, ram: 2000, guarda: 32000, rede: true, ligaEm: 40, watts: 5 },
  { nome: 'notebook', preco: 700, ram: 4000, guarda: 120000, rede: true, ligaEm: 70, watts: 30 },
];
function escolher(precisa) {
  for (const o of ofertas) {
    const falta = [];
    if (o.ram < precisa.ram) falta.push('memória');
    if (o.guarda < precisa.guarda) falta.push('espaço');
    if (precisa.rede && !o.rede) falta.push('rede');
    if (o.ligaEm > precisa.ligaEm) falta.push('ligar a tempo');
    console.log(`${o.nome}: ${falta.length ? 'falta ' + falta.join(' e ') : 'serve, R$ ' + o.preco}`);
  }
}
escolher(precisa);
```
```tela
plaquinha: serve, R$ 40
mini: falta ligar a tempo
notebook: falta ligar a tempo
```

As medidas estão em MB e em segundos. A mais fraca ganhou: ela liga em um segundo, e o placar só soma.

Aí o time pede: "mostra também o vídeo do gol, que vem pela rede". A pergunta mudou:

```js
escolher({ ram: 500, guarda: 8000, rede: true, ligaEm: 60 });
```
```tela
plaquinha: falta memória e espaço e rede
mini: serve, R$ 450
notebook: falta ligar a tempo
```

Agora a plaquinha não serve, e o mini passa. **Nenhuma caixa é melhor. A lista do que você precisa é que decide.**

## Quantos endereços cabem?
Cada casinha da memória guarda um byte e tem um endereço. Com 1 fio de endereço dá para chamar 2 casas. Cada fio a mais **dobra**:

```js
for (const fios of [10, 16, 22, 32]) console.log(`${fios} fios: ${(2 ** fios).toLocaleString('pt-BR')} endereços`);
```
```tela
10 fios: 1.024 endereços
16 fios: 65.536 endereços
22 fios: 4.194.304 endereços
32 fios: 4.294.967.296 endereços
```

Com 32 fios, são uns 4 bilhões de bytes. Foi um dos motivos da passagem para 64 bits: a memória disponível já não cabia na conta.

## De uma sala a uma unha
O **ENIAC**, terminado em 1945, tinha [quase 18 mil válvulas](https://www.computerhistory.org/revolution/birth-of-the-computer/4/78), e uma queimava a cada um ou dois dias. Preparar uma conta nova levava dias, trocando fios e chaves. O que mudou depois foi, sobretudo, a peça que liga e desliga:

| Peça | O que trouxe |
|---|---|
| válvula | ligar e desligar sem parte móvel; quente e frágil |
| transistor | o mesmo, menor, mais frio e mais durável |
| circuito integrado | muitos transistores na mesma pastilha |
| microprocessador | o processador inteiro numa pastilha |

Os papéis da primeira tabela continuam os mesmos.

## Quem acorda a caixa
Ao ligar, a RAM está vazia. Um programa pequeno, gravado numa memória que não apaga, acorda primeiro: confere as peças e traz o resto. Na plaquinha, ele já entrega o comando ao placar. Num computador maior, ele chama o **sistema operacional**, que é assunto para uma disciplina inteira.

## Passo a passo: comprar ou aproveitar
1. Escreva o que a máquina vai fazer, em verbos.
2. Para cada papel, anote o mínimo. Procure nos requisitos do programa.
3. Risque as ofertas em que **um** papel falta. Sobra num não compensa falta no outro.
4. Entre as que ficaram, compare preço, energia, barulho e conserto.
5. Pergunte o que pode mudar em dois anos. Só então some uma folga.

## Para fazer hoje
- [ ] Escolha um aparelho da casa que não pareça computador, como o micro-ondas. Escreva quem faz cada um dos cinco papéis.
