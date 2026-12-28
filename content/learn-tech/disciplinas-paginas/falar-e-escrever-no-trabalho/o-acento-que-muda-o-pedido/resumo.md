# O acento que muda o pedido

O Renato pôs um cartaz na porta: "Sessão as 19h. Trás sua cadeira."

— "Trás"? — releu o Renato, em voz alta. — Atrás de quem? Escrevi isto com pressa.

— E as 19h pedem um acento — disse a Iara, baixinho, ao lado dele.

O Renato riu e foi buscar outra cartolina.

**Para quem é.** Para quem sabe o que quer dizer e trava na hora de escrever. Não é uma gramática: são as dúvidas que mais aparecem no trabalho, com um teste para cada uma. **Para ir mais fundo:** a clareza da frase, no [capítulo 2](/disciplinas/falar-e-escrever-no-trabalho/diga-de-uma-vez).

## A ideia central: troque a palavra e escute

Decorar regra cansa. Quase toda dúvida tem um **teste de troca**: ponha outra palavra no lugar e ouça se funciona.

| Dúvida | Troque por | Se deu certo… |
|---|---|---|
| **mas** ou **mais** | "porém" | é "mas"; se couber "menos", é "mais" |
| **mal** ou **mau** | "bem" ou "bom" | mal é o contrário de bem; mau, de bom. "Mal chegou, saiu" é outro caso: "assim que" |
| **há** ou **a**, no tempo | "faz" | é "há"; se é futuro, é "a" |
| **traz** ou **trás** | "leva" | é "traz", do verbo trazer |
| **onde** ou **aonde** | "para onde" | é "aonde"; pede movimento |
| **senão** ou **se não** | "do contrário" ou "a não ser" | é "senão"; se couber "caso não", é "se não" |

## Exemplo completo: a crase em três testes

A crase é a soma de dois "a": o da preposição e o do artigo. Se falta um deles, em geral não há acento. A exceção são algumas expressões prontas, logo abaixo.

**1. Troque a palavra seguinte por uma masculina.** Virou "ao"? Então há crase.

- "Fui **à** praça" → "Fui **ao** parque". Há.
- "Vi **a** praça" → "Vi **o** parque". Não há.

**2. Hora marcada leva.** "Às 19h". Num intervalo, o artigo vai nos dois: "das 14h às 18h". Não misture: "de 14h às 18h". Depois de outra preposição, não leva: "após as 19h", "desde as 14h", "a partir das 19h". Com "até", as duas formas são aceitas, e sem crase é a mais segura: "até as 17h". "Daqui **a** uma hora" é duração; "começa **à** uma hora" é o relógio.

**3. Antes de verbo e de palavra masculina, em geral, não leva.** "A partir de", "a pé", "a prazo". Também não leva antes de "ela", "você" e "qualquer": "entreguei a ela". Antes de "minha" e "sua", tanto faz: "respondi a sua mensagem" ou "à sua mensagem".

**Onde o primeiro teste falha:**

- **Cidades e países:** use "voltei". "Voltei **da** Bahia": "vou **à** Bahia". "Voltei **de** Brasília": "vou **a** Brasília".
- **Expressões prontas com palavra feminina** costumam [levar o acento por clareza](https://www12.senado.leg.br/manualdecomunicacao/estilos/crase), mesmo sem dar "ao": "à vista", "à noite", "às vezes", "à mão".

O cartaz: "Sessão **às** 19h. **Traga** sua cadeira." O verbo mudou por outro motivo: com "você", o pedido na escrita formal é "traga". "Traz", que se ouve muito na conversa, é a forma de "tu".

E um caso em que a crase muda o sentido:

- "Lavou **a** mão": a mão ficou limpa.
- "Lavou **à** mão": sem máquina.

## Os quatro porquês

| Forma | Quando | Exemplo |
|---|---|---|
| **por que** | pergunta, "por qual motivo" ou "pelo qual" | "Por que atrasou?" "Não sei por que atrasou." "O motivo por que atrasou foi a chuva." |
| **por quê** | o mesmo "por que", no fim da frase, com ou sem pergunta | "Atrasou por quê?" "Atrasou, e não sei por quê." |
| **porque** | resposta, explicação | "Atrasou porque choveu." |
| **porquê** | o motivo, como nome; vem com "o", "um" ou "esse" | "Ninguém sabe o porquê." |

## Quem manda no verbo?

O verbo segue o **sujeito**, de quem ou do que a frase fala, e não a palavra mais próxima. Em geral é quem faz, mas nem sempre: "As lâmpadas **foram** trocadas pelo Beto."

- "A lista dos filmes **está** na porta." Quem está é a lista. Com "a maioria das pessoas", aceitam-se os dois: "veio" ou "vieram".
- "**Faltam** duas cadeiras." As cadeiras faltam.
- "**Faz** três anos." "**Havia** muitas pessoas." "Haver" no sentido de existir, e "haver" e "fazer" no sentido de tempo, ficam no singular. O verbo que os ajuda também: "**deve** haver muitas pessoas", "**vai** fazer três anos".

E alguns verbos pedem uma palavrinha, ou a dispensam:

| No trabalho | Exemplo |
|---|---|
| assistir **a**, no sentido de ver | "assistimos **ao** filme" |
| responder **a** | "respondi **ao** e-mail" |
| chegar **a** | "cheguei **ao** salão" |
| implicar, no sentido de causar, sem "em" | "a mudança implica custo" |

Na conversa, muita gente diz "assisti o filme" e "cheguei no salão", e é entendida. Num documento, use a forma da tabela.

### Duas expressões que se contradizem

- "**Ao encontro de**": a favor. "A proposta vem ao encontro do que pedimos."
- "**De encontro a**": contra. "O carro foi de encontro ao poste."

Trocá-las num contrato diz o oposto do que se queria.

## O corretor ajuda, e não decide

O corretor do computador compara palavras com uma lista. "Trás", "mais" e "a" **existem**; por isso passam.

```js
const lista = new Set('sessão as às 19h trás traz sua cadeira mais mas não esqueça a chegou atrasado'.split(' '));
const corretor = (frase) => frase.toLowerCase().match(/[\p{L}\d]+/gu).filter((p) => !lista.has(p));
for (const frase of ['Sessão as 19h', 'Trás sua cadeira', 'Chegou atrazado', 'Não esqueça a cadeira, mais traz a sua']) {
  const erros = corretor(frase);
  console.log(`${frase}: ${erros.length ? 'aponta ' + erros.join(', ') : 'nada a apontar'}`);
}
```
```tela
Sessão as 19h: nada a apontar
Trás sua cadeira: nada a apontar
Chegou atrazado: aponta atrazado
Não esqueça a cadeira, mais traz a sua: nada a apontar
```

Três das quatro frases têm problema que ele não viu. Os corretores de hoje olham também a frase, e pegam mais do que este brinquedo. Ainda assim, erram. O teste da troca é seu.

## Passo a passo: revisar um texto importante

1. Espere: dez minutos, ou uma noite.
2. Passe o corretor.
3. Procure as palavras da primeira tabela e faça a troca em cada uma.
4. Confira as horas e os "a" antes de palavra feminina.
5. Em cada frase, ache o sujeito e olhe o verbo.
6. Confira nomes, números e datas. Esses erros custam mais.
7. Peça outros olhos. Na dúvida, mude a frase: em vez de "vem ao encontro do que pedimos", escreva "concorda com o que pedimos".

## Para fazer hoje

- [ ] Escolha a dúvida que mais lhe aparece e escreva o teste de troca dela num papel.
