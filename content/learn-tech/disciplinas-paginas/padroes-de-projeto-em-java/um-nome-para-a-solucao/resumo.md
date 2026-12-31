# Um nome para a solução que volta

A brinquedoteca do bairro empresta brinquedos como uma biblioteca empresta livros. O Davi, que cuida do programa, passou a tarde inventando um jeito de pôr pilha, capa e etiqueta nos brinquedos sem criar uma classe para cada mistura. Mostrou para uma amiga, orgulhoso. "Ah, um decorador", disse ela. O Davi ficou um pouco triste e muito aliviado. Se tem nome, alguém já tropeçou ali antes.

**Para quem é.** Quem já escreve classes e quer entender o que os outros querem dizer com "padrão". **Para ir mais fundo:** quando usar e quando desistir, com três padrões prontos, em [Soluções com nome próprio](/disciplinas/engenharia-de-software/solucoes-com-nome-proprio); e classes em Java, a partir de [Classes abstratas e interfaces](/disciplinas/orientacao-a-objetos/classes-abstratas-e-interfaces).

## A ideia central: problema, solução e preço, com um nome
Um **padrão de projeto** é a descrição de um problema que volta sempre e de uma solução que costuma servir. Não é código para copiar. Tem quatro partes:

| Parte | Pergunta | Exemplo: decorador |
|---|---|---|
| **nome** | como falamos disso? | "embrulha com um decorador" |
| **problema** | quando ele aparece? | muitos extras que se misturam |
| **solução** | quem são as peças e quem chama quem? | cada extra embrulha o anterior |
| **preço** | o que piora? | muitos objetos pequenos, difíceis de seguir |

Quem decora só o nome e a solução usa o padrão no lugar errado. O problema vem primeiro, e o preço nunca some.

## De onde veio
A ideia nasceu longe do computador. O arquiteto Christopher Alexander escreveu, nos anos 1970, sobre problemas que se repetem em casas e cidades. Em 1987, Kent Beck e Ward Cunningham [levaram a ideia para os programas](https://en.wikipedia.org/wiki/Software_design_pattern). Em 1994, quatro autores publicaram [*Design Patterns*](https://en.wikipedia.org/wiki/Design_Patterns), com 23 padrões. Os quatro ganharam o apelido de *Gang of Four*, e por isso se diz "padrões **GoF**".

Eles se dividem pela pergunta que respondem:

| Família | Pergunta | Padrões, e onde estão aqui |
|---|---|---|
| **criação** | quem faz o objeto, e como? | fábricas ([2](/disciplinas/padroes-de-projeto-em-java/quem-cria-o-brinquedo)); construtor passo a passo, protótipo, único ([3](/disciplinas/padroes-de-projeto-em-java/montar-aos-poucos)) |
| **estrutura** | como os objetos se encaixam? | decorador, procurador ([4](/disciplinas/padroes-de-projeto-em-java/embrulhar-sem-abrir)); fachada, composto ([5](/disciplinas/padroes-de-projeto-em-java/um-balcao-na-frente)); ponte, peso-mosca ([6](/disciplinas/padroes-de-projeto-em-java/separar-para-nao-multiplicar)); adaptador (em outra disciplina) |
| **comportamento** | quem faz o quê, e quem avisa quem? | comando, memento, cadeia ([7](/disciplinas/padroes-de-projeto-em-java/o-pedido-vira-objeto)); iterador, mediador, estado ([8](/disciplinas/padroes-de-projeto-em-java/um-de-cada-vez)); método-modelo, visitante, interpretador ([9](/disciplinas/padroes-de-projeto-em-java/o-roteiro-e-a-visita)); estratégia e observador (em outra disciplina) |

## Exemplo completo: a herança multiplica, a composição soma
O livro dos quatro repete um conselho: prefira **compor** objetos a **herdar** de classes. A conta do Davi mostra por quê. Cada extra pode estar ou não no brinquedo. Com herança, cada mistura pede uma classe:

```js
const extras = ['pilha', 'capa', 'etiqueta'];
const misturas = (lista) => lista.reduce((todas, x) => [...todas, ...todas.map((m) => [...m, x])], [[]]);
const classe = (m) => 'Brinquedo' + m.map((x) => 'Com' + x[0].toUpperCase() + x.slice(1)).join('');
for (const m of misturas(extras)) console.log(classe(m));
for (const n of [3, 5, 10]) console.log(n, 'extras →', 2 ** n, 'classes por herança, ou', n + 1, 'peças por composição');
```
```tela
Brinquedo
BrinquedoComPilha
BrinquedoComCapa
BrinquedoComPilhaComCapa
BrinquedoComEtiqueta
BrinquedoComPilhaComEtiqueta
BrinquedoComCapaComEtiqueta
BrinquedoComPilhaComCapaComEtiqueta
3 extras → 8 classes por herança, ou 4 peças por composição
5 extras → 32 classes por herança, ou 6 peças por composição
10 extras → 1024 classes por herança, ou 11 peças por composição
```

Com composição, há **uma** classe de brinquedo e uma peça por extra. A mistura se monta na hora. É isso que a amiga reconheceu, e o [capítulo 4](/disciplinas/padroes-de-projeto-em-java/embrulhar-sem-abrir) constrói.

O outro conselho do livro é programar para a **interface**, e não para a classe concreta: quem usa o brinquedo pede "algo que tenha preço e nome", e não "um `CarrinhoDeControle`". Quase todos os padrões deste curso são um desses dois conselhos, aplicado a um lugar.

## O que muda de uma linguagem para outra
O livro usa C++ e Smalltalk. Em outras linguagens, parte dos padrões encolhe. Peter Norvig mostrou que [16 dos 23](https://en.wikipedia.org/wiki/Design_Patterns) ficam mais simples ou desaparecem em Lisp ou Dylan. Em Java, a partir da versão 8, que trouxe funções como valores, uma estratégia pode ser uma linha ([Funções como valores e fluxos](/disciplinas/orientacao-a-objetos/funcoes-como-valores-e-fluxos)).

Isso não apaga a ideia. O problema continua, com outra roupa. Por isso o nome vale mais que o desenho.

Uma nota sobre o código deste curso: o exemplo que **roda e é conferido** está em JavaScript. Parte dos desenhos aparece também em Java, a linguagem da disciplina, com o aviso de que não foi compilada aqui.

## Passo a passo: ler um padrão novo
1. Leia o **problema** e feche a página. Onde você já viu isso?
2. Resolva do seu jeito, em cinco linhas.
3. Volte e compare a solução. O que ela protege que a sua não protegia?
4. Leia o **preço**. Você pagaria?
5. Desenhe as peças com nomes do **seu** assunto, e não os do livro.
6. Procure um caso na biblioteca da sua linguagem.
7. Escreva uma frase: "uso quando ___; não uso quando ___".

## Para fazer hoje
- [ ] Ache no seu código uma solução que você já repetiu três vezes. Escreva o problema em uma frase e dê um nome a ela.
