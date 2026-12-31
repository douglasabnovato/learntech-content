# Um livro curto em outra língua

O Nilo comprou um romance de quinhentas páginas em inglês. Na primeira, procurou trinta e uma palavras no dicionário. Na segunda, vinte e oito.

O livro virou apoio para o monitor.

Meses depois, a sobrinha deixou um livrinho fino na mesa. Ele conhecia a história desde criança. Leu quatro páginas em pé, na cozinha, e o arroz queimou.

**Para quem é.** Para quem já sabe um pouco de uma língua, trava na leitura e quer um plano pequeno.

## A ideia central: ler muito do que é fácil

Há dois jeitos de ler em outra língua. Os dois servem:

| O que muda | Leitura de estudo | Leitura corrida |
|---|---|---|
| Texto | curto e difícil | mais longo e **fácil** |
| Dicionário | a cada dúvida | quase nunca |
| Objetivo | entender tudo | entender a história e seguir |

A segunda tem nome: **leitura extensiva**. A ideia é passar bastante tempo lendo textos fáceis, sem perder o fio.

**Fácil quanto?** Num estudo de Hu e Nation, a maioria dos leitores precisou conhecer cerca de 98% das palavras para entender bem uma história sem ajuda; alguns conseguiram com 95%. Quem conta é [um artigo de Matsuoka e Hirsh](https://files.eric.ed.gov/fulltext/EJ887877.pdf). Com 98%, é uma palavra nova a cada cinquenta. Não precisa contar: se você para a toda hora, o texto ainda é para estudo.

## Comece por uma história que você já conhece

Quando você sabe o que vai acontecer, a cabeça fica livre para a língua. A história conhecida explica a palavra nova.

Bons candidatos:

- um livro infantil ou juvenil que você já leu em português;
- uma fábula ou um conto popular;
- uma **leitura graduada**, que é um livro escrito ou adaptado para quem está aprendendo, com palavras contadas.

Um exemplo de livro curto que muita gente já conhece é [*Le Petit Prince*]{fr} (em português, *O Pequeno Príncipe*), de Antoine de Saint-Exupéry. Aqui não há trecho nem resumo dele.

**Curto não é sempre fácil.** Livro para criança também tem poesia, palavra antiga e jogo de sentido. Leia uma página antes de escolher.

## Leia sem parar a cada palavra

Combine três regras antes de abrir o livro:

1. **Não entendi, mas a frase faz sentido:** siga.
2. **Não entendi, e a palavra apareceu de novo:** marque a lápis e siga.
3. **Perdi a história:** volte um parágrafo. Se perder de novo, procure **uma** palavra.

Este parágrafo é nosso, em inglês simples:

> [Rosa has an old bike. The bike is blue, and the bell is broken. Every morning, Rosa rides to the bakery. One day, the bike is gone. Rosa walks to the bakery, and she is sad. The baker smiles. The blue bike is behind the door, and the bell is new.]{en}

Talvez falte [*bell*]{en}. Mesmo assim, dá para saber que é uma parte da bicicleta, que estava quebrada e voltou nova. Isso basta para rir com o padeiro.

## Exemplo completo: que palavras guardar?

Nem toda palavra nova merece um cartão. O Nilo guarda a que **volta** e a que **trava** a história.

O programa conta as palavras do parágrafo e mostra as que se repetem, fora as que ele já conhece:

```js
const texto = `Rosa has an old bike. The bike is blue, and the bell is broken.
Every morning, Rosa rides to the bakery. One day, the bike is gone.
Rosa walks to the bakery, and she is sad. The baker smiles.
The blue bike is behind the door, and the bell is new.`;
const palavras = texto.toLowerCase().match(/[a-z]+/g);
const conta = new Map();
for (const p of palavras) conta.set(p, (conta.get(p) ?? 0) + 1);
const novas = ['bell', 'bakery', 'baker', 'behind', 'gone'];
const vistas = novas.reduce((s, p) => s + conta.get(p), 0);
console.log(`${palavras.length} palavras, ${conta.size} diferentes`);
console.log(`conhece ${((1 - vistas / palavras.length) * 100).toFixed(0)}% do texto`);
console.log(novas.filter((p) => conta.get(p) > 1).join(', '));
```
```tela
51 palavras, 27 diferentes
conhece 86% do texto
bell, bakery
```

Para ler com folga, ainda está puxado: são cinco palavras novas, que aparecem sete vezes em quatro linhas. Ele conhece as outras 44 de 51. Num livro inteiro assim, ele trocaria por um mais fácil. Num parágrafo só, serve.

Ele guarda duas, e escreve cada uma **com a frase**:

> [*The bell is broken.*]{en} → campainha da bicicleta.
> [*Rosa rides to the bakery.*]{en} → padaria.

Palavra solta se perde. A frase lembra onde ela mora. Depois, releia os cartões em dias espaçados: amanhã, na outra semana, no outro mês.

## Ouça e repita

Ler ensina a palavra; ouvir ensina o som. Em inglês e em francês, a escrita engana bastante.

1. Ouça a página, com o texto na mão.
2. Ouça de novo, sem o texto.
3. Leia em voz alta uma frase, logo depois do áudio.
4. Se quiser, fale quase junto com a gravação. Essa prática se chama [*shadowing*]{en}. Uma [revisão de 44 estudos](https://ora.ox.ac.uk/objects/uuid:3104cae1-3a6b-400a-b173-de44384238d2), uma dissertação de Oxford, conclui que ela costuma ajudar a ser entendido e a ganhar ritmo. Sobre acertar cada som, os estudos não chegam a uma conclusão.

Sotaque não é defeito. O objetivo é ser entendido e entender.

## Passo a passo: um plano de quatro semanas

Exemplo nosso, para um livro de umas 60 páginas, com quinze minutos por dia, cinco dias por semana:

| Semana | O que fazer | Ao fim dela |
|---|---|---|
| 1 | escolher o livro, testar uma página e contar as paradas, ler 10 páginas | trocar o livro, se travar demais |
| 2 | ler 15 páginas; ouvir duas | guardar até 10 frases |
| 3 | ler 15 páginas; ler uma em voz alta | contar um trecho a alguém, em português |
| 4 | ler 20 páginas | escrever cinco frases simples sobre a história |

A soma dá 60. Se atrasar, a semana 5 existe. Quem lê três páginas por dia em vinte dias chega ao mesmo lugar.

**Um plano pequeno não deixa ninguém fluente em um mês.** A meta é mais modesta: terminar um livro curto. Com sorte, o próximo assusta menos.

## Onde achar livros de uso livre

Páginas oficiais, abertas em 26/12/2026:

| Onde | O que tem | Línguas que vi |
|---|---|---|
| [Project Gutenberg](https://www.gutenberg.org/) | dezenas de milhares de livros digitais gratuitos | inglês; listas em [francês](https://www.gutenberg.org/browse/languages/fr) e [espanhol](https://www.gutenberg.org/browse/languages/es) |
| [LibriVox](https://librivox.org/) | audiolivros lidos por voluntários | inglês, e a busca permite escolher outras |
| [Standard Ebooks](https://standardebooks.org/) | edições cuidadas de livros em domínio público | inglês |
| [Wikisource em francês](https://fr.wikisource.org/wiki/Wikisource:Accueil) | biblioteca livre, feita por voluntários | francês |
| [Wikisource em espanhol](https://es.wikisource.org/wiki/Portada) | biblioteca livre, feita por voluntários | espanhol |

**Livre onde?** O Gutenberg, o LibriVox e o Standard Ebooks seguem a lei dos Estados Unidos. Uma obra livre lá pode não ser livre no Brasil, e o contrário também acontece. O Gutenberg, na [página da licença](https://www.gutenberg.org/policy/license.html), e o LibriVox avisam para conferir no seu país. [*Le Petit Prince*]{fr} é um exemplo: no Brasil, está em domínio público desde 2015, porque a [lei](https://www2.camara.leg.br/legin/fed/lei/1998/lei-9610-19-fevereiro-1998-365399-normaatualizada-pl.html) conta setenta anos a partir do ano seguinte à morte do autor, em 1944. Nos Estados Unidos e na França, um [mestrado de 2024 da Universidade de Liège](https://matheo.uliege.be/bitstream/2268.2/21720/4/TFE%20-%20Bidaine%20Marine%20-%20Le%20Petit%20Prince%20et%20le%20domaine%20public.pdf) mostra que ainda não. Por isso, não espere achá-lo nesses acervos. E a tradução pode ter dono, mesmo quando o original já é livre.

Livro mais novo se compra ou se pega na biblioteca. Cópia escondida não é "uso livre".

## Para fazer hoje

- [ ] Escolher uma história que você já conhece e ler uma página dela em outra língua, sem dicionário.
