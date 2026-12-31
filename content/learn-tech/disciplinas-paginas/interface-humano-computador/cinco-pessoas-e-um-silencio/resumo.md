# Cinco pessoas e um silêncio

"Teste com cinco usuários e ache 85% dos problemas." A frase é famosa e vale, com letras miúdas. Cinco pessoas acham muito defeito. E não provam quase nada. As duas coisas ao mesmo tempo, e a conta mostra por quê.

**Antes de começar:** o protótipo, do [capítulo 3](/disciplinas/interface-humano-computador/errar-no-papel-e-barato).

## A ideia central: achar não é medir
| \ | Achar defeitos | Medir |
|---|---|---|
| Pergunta | onde travam? | quantos conseguem? |
| Gente | poucas, várias rodadas | dezenas ou mais |
| Muda no meio? | pode | não pode |
| Resultado | uma lista | um número com margem |

## Exemplo completo: a conta dos cinco
Se um defeito aparece para uma pessoa com chance *p*, a chance de vê-lo com *n* pessoas é 1 − (1 − p)ⁿ. Nos estudos de Nielsen, *p* era, [em média, 31%](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/).

| Pessoas | Defeito de 31% | De 10% | De 1% |
|---|---|---|---|
| 1 | 31% | 10% | 1% |
| 3 | 67% | 27% | 3% |
| **5** | **84%** | 41% | 5% |
| 15 | 99,6% | 79% | 14% |

O 31% é a média de projetos **dele**. Um defeito que atinge uma pessoa em cem passa pelos cinco quase sempre. Se ele apaga dados, você não quer descobri-lo depois.

Por isso o conselho não é "cinco e pronto". É cinco, **conserte**, e mais cinco. O primeiro grupo esbarra no defeito da porta e nem chega ao da sala.

## "Todos conseguiram!"
Cinco de cinco. Então 100% conseguem? A faixa honesta, com 95% de confiança:

| Conseguiram | A taxa real pode estar entre |
|---|---|
| 5 de 5 | 57% e 100% |
| 4 de 5 | 38% e 96% |
| 8 de 10 | 49% e 94% |
| 80 de 100 | 71% e 87% |

Com 5 de 5, ainda cabe que quatro em cada dez pessoas falhem, e você não viu. A ideia da faixa está em [Somando muitos](/disciplinas/probabilidade/somando-muitos); para grupos pequenos, usamos uma versão corrigida, a de Wilson. Escreva "as cinco conseguiram", e não "100% de sucesso".

A [demonstração](/laboratorio/cinco-pessoas-e-um-silencio) acrescenta uma pessoa por vez, procura o defeito raro, abre a faixa de cada resultado e soma um questionário.

## O silêncio
A pessoa para, olha e pergunta: "é aqui?". Você devolve: "o que você acha que acontece?". E espera. É difícil. Cada ajuda sua esconde um defeito.

Peça que ela **pense em voz alta**. E lembre, no começo e no meio: quem está em teste é a tela.

## O questionário SUS
O [SUS](https://en.wikipedia.org/wiki/System_usability_scale) foi criado por John Brooke, em 1986. São dez frases, com resposta de 1 a 5. As ímpares elogiam, e as pares criticam. Nas ímpares, some a resposta menos 1. Nas pares, 5 menos a resposta. Multiplique por 2,5.

As respostas `4 2 4 1 4 2 5 2 4 2` dão **80**. O número vai de 0 a 100 e **não** é porcentagem. Numa [tabela com 3.463 respostas](https://www.bentley.edu/centers/user-experience-center/what-every-client-should-know-about-sus-scores), a média geral é 69,5, e a dos sites, 68,2. Serve para comparar versões, e não diz o que consertar.

## Passo a passo: um teste de meia hora
1. Três tarefas, com objetivo e sem a palavra do botão: "você vai a Recife em março; peça a viagem".
2. Faça um ensaio com um colega.
3. Peça autorização para gravar. Diga quem vê e quando apaga.
4. Uma pessoa conduz, e outra anota.
5. Anote: terminou? onde parou? o que disse?
6. No mesmo dia, escreva os três piores defeitos.
7. Conserte e repita com outras pessoas.

## Para fazer hoje
Peça a uma pessoa uma tarefa no seu sistema. Fique dois minutos sem falar.
