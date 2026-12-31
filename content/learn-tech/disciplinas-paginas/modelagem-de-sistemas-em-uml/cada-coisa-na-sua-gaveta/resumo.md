# Cada coisa na sua gaveta

A horta comunitária abriu uma casa de sementes. O sócio leva um pacote, planta, colhe e devolve dois. O programa começou com 6 arquivos e chegou a 90. Mudaram o cadastro de sócios, e o catálogo parou. Ninguém sabia que um tinha a ver com o outro.

**Antes de começar:** classes, em [Análise de Sistemas do IF, capítulo 3](/disciplinas/analise-de-sistemas-if/classes-quem-sabe-e-quem-faz), e para que serve um modelo, em [Modelagem de Sistemas, capítulo 1](/disciplinas/modelagem-de-sistemas/o-mapa-nao-e-a-cidade). A horta, os sócios e os números são inventados.

## O mapa dos desenhos
A UML 2 tem [14 tipos de diagrama](https://en.wikipedia.org/wiki/Unified_Modeling_Language), em [duas famílias](https://www.uml-diagrams.org/uml-25-diagrams.html):

| Família | Mostra | Diagramas |
|---|---|---|
| **estrutura** | o que existe | classes, objetos, **pacotes**, **componentes**, **implantação**, estrutura composta, perfil |
| **comportamento** | o que acontece | casos de uso, atividades, estados, sequência, comunicação, tempo, visão geral da interação |

Ninguém usa os 14 num projeto. Os três em negrito são o assunto dos capítulos 1 a 3. Os mais comuns já estão explicados nos dois textos acima.

E para quem se desenha? Philippe Kruchten propôs, em 1995, olhar o sistema por [quatro lados, mais um](https://en.wikipedia.org/wiki/4%2B1_architectural_view_model):

| Lado | Quem pergunta | Desenho que ajuda |
|---|---|---|
| lógico | quem usa: o que ele faz? | classes, estados |
| de processo | quem cuida do desempenho: o que corre junto? | atividades, sequência |
| de desenvolvimento | quem programa: onde fica cada parte? | **pacotes**, **componentes** |
| físico | quem opera: em que máquina roda? | **implantação** |
| + cenários | todos: a história fecha? | casos de uso |

## A ideia central: a seta diz quem quebra
Um **pacote** é uma gaveta com nome: guarda classes que mudam juntas. O desenho é uma pasta com aba. A **seta tracejada** vai de quem **depende** para quem é usado. Leia "precisa de".

O que importa é ler ao contrário: **se o pacote na ponta da seta mudar, quem está no começo pode quebrar.**

## Exemplo completo: a volta escondida
Os cinco pacotes da casa, como estavam:

| Pacote | Precisa de |
|---|---|
| telas | empréstimos, catálogo |
| empréstimos | sócios, catálogo, avisos |
| catálogo | empréstimos |
| avisos | sócios |
| sócios | (ninguém) |

A [demonstração](/laboratorio/cada-coisa-na-sua-gaveta) mostra o desenho, com as setas.

**1. Siga as setas.** De empréstimos se vai a catálogo. De catálogo, a empréstimos. É uma **volta**. Um não se constrói, não se testa nem se entende sem o outro. São dois nomes para uma gaveta só.

**2. Por que a seta de volta existe?** A tela do catálogo mostra "3 pacotes estão emprestados". Alguém fez o catálogo perguntar aos empréstimos.

**3. O conserto.** Quem precisa das duas coisas juntas é a **consulta**, e não o catálogo. Nasce um pacote `consultas`, que olha os dois. O catálogo deixa de conhecer os empréstimos.

| Pacote | Passou a precisar de |
|---|---|
| telas | empréstimos, catálogo, consultas |
| consultas | empréstimos, catálogo |
| empréstimos | sócios, catálogo, avisos |
| avisos | sócios |
| catálogo e sócios | (ninguém) |

**4. O que se ganhou?** Se cada um mudar, quem precisa ser conferido:

| Mudou | Antes | Depois |
|---|---|---|
| catálogo | empréstimos, telas | consultas, empréstimos, telas |
| empréstimos | catálogo, telas | consultas, telas |
| sócios | avisos, catálogo, empréstimos, telas | avisos, consultas, empréstimos, telas |

Os números quase não mudam, e isso é honesto. O ganho é outro: agora existe uma **ordem**. Sócios, catálogo, avisos, empréstimos, consultas, telas. Dá para construir e testar um de cada vez. E mexer em sócios não alcança mais o catálogo, que era a surpresa do começo.

A regra tem nome: [princípio das dependências acíclicas](https://en.wikipedia.org/wiki/Acyclic_dependencies_principle).

## O que vai em cada gaveta
Duas pastas possíveis para o mesmo código:

- **por tipo:** `telas`, `regras`, `banco`. Uma mudança em "empréstimo" abre as três.
- **por assunto:** `sócios`, `catálogo`, `empréstimos`. Uma mudança em "empréstimo" abre uma.

Prefira por assunto. A pergunta é: "o que muda junto?".

E cada gaveta tem uma parte **pública** e uma **privada**. O que está fora só usa a pública, que na UML leva `+`. Quanto menor a pública, menos gente quebra.

## Passo a passo
1. Liste as pastas que já existem no código.
2. Para cada uma, anote de quais ela usa algo. Olhe os `import`.
3. Desenhe as setas.
4. Procure voltas. Um programa de dez linhas acha.
5. Em cada volta, pergunte: "que seta ninguém esperava?".
6. Mova o que causa a seta, ou crie a gaveta que faltava.

## Para fazer hoje
Desenhe as pastas de um projeto seu, com as setas. Há alguma volta?

**Referência.** Conteúdo criado a partir do estudo da disciplina de Modelagem de Sistemas em UML do curso de Análise e Desenvolvimento de Sistemas do Tecnólogo da Estácio em 2023.
