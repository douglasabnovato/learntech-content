# O que os números contam e escondem

"O aviso chegou a 76% das casas." O grupo quase bateu palmas. A Nair pediu para separar a conta pela resposta de cor ou raça, como no capítulo anterior. Branca: 84%. Negra: 69%. O Caio procurou no programa a linha que tratava as pessoas de modo diferente. Não havia. E a diferença estava ali.

**Para quem é.** Quem lê ou publica números sobre gente. Leia antes [O formulário pergunta quem você é](/disciplinas/sistemas-de-informacao-e-sociedade/o-formulario-pergunta-quem-voce-e). **Para ir mais fundo:** quando saber mais uma coisa muda a chance, em [Sabendo disso, muda?](/disciplinas/probabilidade/sabendo-disso-muda).

## A ideia central: a média mistura histórias diferentes
Um total responde "quanto?". Ele não responde "para quem?". Para isso:

1. use **taxa**, e não contagem: 36 falhas em 90 casas é pior que 40 em 400;
2. **separe** por grupo;
3. procure **por onde** a diferença passa;
4. pergunte **como** ela chegou ali.

As três primeiras são contas. A quarta é história, e o sistema não a guarda.

## Exemplo completo: o programa igual que chega diferente
Some "preta" e "parda" num grupo, "negra", como é costume nas estatísticas brasileiras. Os números são inventados. É outra pesquisa, com as 200 casas dos dois grupos maiores, contadas pela resposta de quem atendeu à porta. "Casa de pessoa negra" quer dizer isto: quem atendeu respondeu preta ou parda. Para cruzar resposta, rua e aviso, alguém guardou as três coisas juntas por um tempo, à parte e sem nome, e depois apagou.

As outras casas ficaram fora desta conta, e fora dos 76%. Quem se declarou indígena ou amarelo, ou preferiu não responder, é pouca gente para uma taxa. Isso se escreve ao lado do número, e com essas famílias se conversa.

```js
const casas = [
  { grupo: 'branca', rua: 'de Cima', total: 80, chegou: 72 },
  { grupo: 'branca', rua: 'de Baixo', total: 20, chegou: 12 },
  { grupo: 'negra', rua: 'de Cima', total: 30, chegou: 27 },
  { grupo: 'negra', rua: 'de Baixo', total: 70, chegou: 42 },
];
const taxa = (lista) => {
  const soma = (campo) => lista.reduce((s, x) => s + x[campo], 0);
  return Math.round((100 * soma('chegou')) / soma('total')) + '%';
};
for (const g of ['branca', 'negra']) console.log(g, taxa(casas.filter((c) => c.grupo === g)));
for (const r of ['de Cima', 'de Baixo']) for (const g of ['branca', 'negra'])
  console.log(`rua ${r}, ${g}:`, taxa(casas.filter((c) => c.rua === r && c.grupo === g)));
```
```tela
branca 84%
negra 69%
rua de Cima, branca: 90%
rua de Cima, negra: 90%
rua de Baixo, branca: 60%
rua de Baixo, negra: 60%
```

Dentro de cada rua, a taxa é **a mesma**. A diferença passa pela rua: na de Baixo, o sinal do celular é ruim. "Então o problema é a antena, e não a cor", disse o Caio. É a antena, sim. Só falta a quarta pergunta: por que 70 das 100 casas de pessoas negras estão na rua do sinal ruim, a que também alaga, contra 20 das 100 de pessoas brancas?

A conta por rua mostra **onde consertar**. Ela não apaga a desigualdade. Explicar o caminho é diferente de dizer que não há problema.

## De onde vem essa rua
- O Brasil recebeu mais africanos escravizados que qualquer outro país: cerca de 4,9 milhões, [segundo o banco de dados mais completo sobre o tráfico](https://apublica.org/checagem/2018/08/truco-brasil-foi-o-local-que-mais-recebeu-escravos-nas-americas/). Foi o último das Américas a abolir a escravidão, em 13 de maio de 1888.
- Houve luta o tempo todo: fugas, quilombos, revoltas como a dos Malês, em 1835. A liberdade não foi um presente.
- A lei de 1888 libertou sem oferecer terra, casa nem escola. Quem já tinha continuou tendo.

A ideia de que aqui todos se misturaram e por isso não há racismo ganhou o nome de **democracia racial**. Os números do nosso exemplo são inventados; a desigualdade do país, não. No Censo de 2022, pretos, pardos e indígenas eram pouco mais da metade da população e [cerca de 70% de quem vivia sem coleta adequada de esgoto](https://www.brasildefato.com.br/2024/02/23/pretos-pardos-e-indigenas-sofrem-mais-com-falta-de-esgoto-do-que-brancos/). O racismo pode estar numa ofensa. Pode também estar num **arranjo**: ninguém ofendeu ninguém, e a água entra sempre nas mesmas casas. Quando o dano ambiental cai mais sobre grupos raciais ou étnicos, como comunidades negras e povos indígenas, fala-se em [racismo ambiental](https://pt.wikipedia.org/wiki/Racismo_ambiental), nome criado em 1982.

Hoje a lei trata os dois lados. A Constituição diz que a prática do racismo é crime sem fiança e que não prescreve. Desde janeiro de 2023, ofender alguém por raça, cor, etnia ou procedência nacional está [na própria lei do racismo](https://www2.camara.leg.br/legin/fed/lei/2023/lei-14532-11-janeiro-2023-793685-publicacaooriginal-166855-pl.html), com pena de 2 a 5 anos de reclusão e multa. E a escola deve ensinar [história e cultura afro-brasileira e indígena](https://www2.camara.leg.br/legin/fed/lei/2008/lei-11645-10-marco-2008-572787-publicacaooriginal-96087-pl.html). É assunto do ano inteiro, e não só de novembro, mês da Consciência Negra.

## O que o sistema faz com isso
Um programa que não olha a cor pode repetir a desigualdade, porque **o endereço já a carrega**. CEP, escola, modelo do celular e horário livre contam muito sobre alguém. "Tirei o campo" não basta. Medir por grupo é um jeito de saber.

O conserto é concreto: na rua de sinal ruim, o rádio vai primeiro. Tratar igual quem está em lugar diferente mantém a diferença.

## Passo a passo: publicar um número sobre gente
1. Escreva a pergunta e quem está no denominador.
2. Troque contagem por taxa.
3. Separe por dois ou três grupos que importam, sem expor ninguém.
4. Ache por onde a diferença passa.
5. Converse com quem vive ali. Pergunte o que o número não mostra.
6. Publique o total **e** a separação, com o que não se sabe.
7. Escolha um conserto e meça de novo.

## Para fazer hoje
- [ ] Ache um número em porcentagem numa notícia. Quem está no denominador? Quem ficou fora?
