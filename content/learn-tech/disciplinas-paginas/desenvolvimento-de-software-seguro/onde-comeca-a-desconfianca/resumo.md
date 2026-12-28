# Onde começa a desconfiança

A Dalva queria pôr uma votação no ar na sexta. O Rui pediu uma folha e meia hora. Desenhou o caminho do voto, do celular até o painel, e fez um risco onde o caminho saía da mão deles. "Daqui para lá, eu não acredito em nada." Quase todos os problemas que eles acharam estavam em cima do risco.

**Para quem é.** Quem vai começar um sistema, ou uma parte nova. O [capítulo 1](/disciplinas/desenvolvimento-de-software-seguro/o-defeito-que-vira-porta) ajuda. **Para ir mais fundo:** dar nota ao risco e escolher o que aceitar, em [Quanto risco dá para aceitar](/disciplinas/seguranca-da-informacao/quanto-risco-da-para-aceitar).

## A ideia central: quatro perguntas e um risco no papel
Modelar ameaças é pensar no ataque **antes** de escrever o código. O [manifesto](https://www.threatmodelingmanifesto.org/) de quem trabalha com isso resume em quatro perguntas:

1. Em que estamos trabalhando?
2. O que pode dar errado?
3. O que vamos fazer a respeito?
4. Ficou bom o bastante?

A primeira se responde com um desenho. A segunda, com uma lista que não deixa esquecer. A terceira, com decisões. A quarta, com revisão.

A linha mais importante do desenho é a **fronteira de confiança**: o lugar em que o dado passa de quem você não controla para quem você controla. Tudo que cruza precisa ser conferido **do lado de dentro**.

```
 ouvinte ──voto──▶ ║ site ──consulta──▶ banco
 (celular)         ║  │
                   ║  └──resultado──▶ ║ painel do estúdio (Dalva)
             fronteira 1         fronteira 2
```

O JavaScript da página fica do lado do **ouvinte**. Ele roda no aparelho dele, e ele pode mudar. Conferir ali ajuda quem erra; não segura quem mente.

## Exemplo completo: seis perguntas para cada peça
O **STRIDE** é uma lista de seis tipos de problema. O nome vem das iniciais em inglês.

| Letra | Tipo | A pergunta na rádio |
|---|---|---|
| S | fingir ser outro | alguém vota no nome da Lia? |
| T | adulterar | alguém muda um voto já dado? |
| R | negar que fez | a Dalva apagou um recado, e quem prova? |
| I | revelar | dá para ver quem votou em quem? |
| D | derrubar | um programa manda um milhão de votos? |
| E | subir de poder | um ouvinte chega ao painel? |

Nem toda letra combina com toda peça. Uma regra prática: quem está de fora pode **fingir** ou **negar**; um caminho e um lugar de guardar podem ser **adulterados, revelados ou derrubados**; um programa sofre as seis.

```js
const LETRAS = { S: 'fingir', T: 'adulterar', R: 'negar', I: 'revelar', D: 'derrubar', E: 'subir de poder' };
const COMBINA = { pessoa: 'SR', caminho: 'TID', guarda: 'TID', programa: 'STRIDE' };
const desenho = [
  ['ouvinte', 'pessoa'], ['voto', 'caminho'], ['site', 'programa'], ['banco', 'guarda'],
];
let total = 0;
for (const [nome, tipo] of desenho) {
  const perguntas = [...COMBINA[tipo]].map((l) => LETRAS[l]);
  total += perguntas.length;
  console.log(`${nome}: ${perguntas.join(', ')}`);
}
console.log('perguntas para responder:', total);
```
```tela
ouvinte: fingir, negar
voto: adulterar, revelar, derrubar
site: fingir, adulterar, negar, revelar, derrubar, subir de poder
banco: adulterar, revelar, derrubar
perguntas para responder: 14
```

São só quatro peças do desenho, e já dão catorze perguntas, que cabem em meia hora. As outras vêm depois. A lista não acha a resposta. Ela impede que alguém pule uma linha porque "isso nunca acontece".

## Da pergunta à decisão
Cada resposta vira uma linha com **dono**. São quatro saídas: tirar a função, diminuir, passar a outro, ou aceitar por escrito.

| O que pode dar errado | Decisão | Como saber que funciona |
|---|---|---|
| votar mil vezes | um voto por conta; limite por origem | teste que vota duas vezes |
| ver quem votou em quem | não guardar o par pessoa e voto | olhar a tabela |
| um milhão de pedidos | limite por minuto; a votação cai, e o som não | teste de carga |
| recado apagado sem autor | registrar quem, o quê e quando | procurar no registro |

A segunda linha é a melhor de todas. **O dado que não existe não vaza.** Só há um detalhe: para impedir o voto repetido, é preciso saber quem **já votou**. Guarde isso separado do voto, sem ordem nem hora que liguem os dois.

A última coluna é o que separa um plano de um desejo. Sem ela, "vamos limitar" nunca vira teste.

## Pensar como quem usa torto
Para cada história de uso, escreva a história de abuso:

- *Como ouvinte, quero mandar um recado para a minha mãe.*
- *Como engraçadinho, quero mandar o mesmo recado quinhentas vezes.*
- *Como ex-namorado, quero saber a que horas a Lia manda recado.*

A terceira não usa defeito nenhum. É o sistema funcionando como foi pedido. Só uma pergunta sobre **pessoas** acha esse caso, e nenhuma ferramenta faz isso por você.

## Passo a passo: meia hora antes de começar
1. Desenhe pessoas, programas, caminhos e lugares de guardar. Dez caixas, no máximo.
2. Risque as fronteiras. Pergunte em cada seta: quem controla a ponta de lá?
3. Passe as letras em cada peça. Escreva o que aparecer, sem discutir ainda.
4. Marque o que machuca pessoas ou para o serviço.
5. Para cada marca, uma decisão, um dono e um teste.
6. Guarde o desenho junto do código. Refaça quando uma seta nova cruzar o risco.

## Para fazer hoje
- [ ] Desenhe um sistema seu em até dez caixas e risque a fronteira. Conte quantas setas cruzam o risco.
