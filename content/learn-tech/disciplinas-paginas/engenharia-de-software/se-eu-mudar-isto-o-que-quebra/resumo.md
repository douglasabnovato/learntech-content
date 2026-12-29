# Se eu mudar isto, o que quebra?

"É só trocar o limite de dias." Trocaram. O aviso por e-mail continuou com o limite antigo, o relatório também, e ninguém lembrava que existiam. A informação de que uma coisa depende da outra estava na cabeça de quem saiu da empresa.

**Antes de começar:** requisitos que dá para conferir, em [O que o sistema precisa fazer](/disciplinas/engenharia-de-software-ads/o-que-o-sistema-precisa-fazer).

## A ideia central: ligar o motivo, o código e a prova
**Rastrear** é guardar as ligações: este pedido → este código → este teste. Com elas, respondem-se quatro perguntas:

| Pergunta | Direção |
|---|---|
| se eu mudar o pedido, o que preciso rever? | para a frente |
| por que este código existe? | para trás |
| que pedido ainda não foi feito? | falta de código |
| que pedido ninguém testa? | falta de teste |

## Exemplo completo: cinco pedidos

| Pedido | Código | Teste |
|---|---|---|
| R1 emprestar por até 7 dias | `emprestimo.js`, `aviso.js` | `emprestimo.test` |
| R2 cobrar o atraso | `multa.js` | `multa.test` |
| R3 avisar um dia antes | `aviso.js` | nenhum |
| R4 funcionar sem internet | nenhum | nenhum |
| R5 listar os atrasos | `relatorio.js` | `relatorio.test` |

E há um `exportar.js`, que não aparece em linha nenhuma. As ligações estão completas? Um programa nosso responde:

- **sem código:** R4;
- **sem teste:** R3 e R4;
- **código sem motivo:** `exportar.js`.

Cada resposta pede uma ação diferente. R4 foi esquecido ou adiado? O `exportar.js` é lixo, ou um pedido que ninguém escreveu? Pergunte antes de apagar.

E se o prazo do R1 mudar? Siga **para a frente**: `emprestimo.js`, **`aviso.js`** e um teste. O aviso, que tinha sido esquecido, está na lista.

A [demonstração](/laboratorio/se-eu-mudar-isto-o-que-quebra) acha os furos da tabela, segue uma mudança para a frente e compara o combinado com o que está no ar.

## Um cuidado: a tabela não prova
R3 passa por `aviso.js`, e `aviso.js` também serve ao R1. Um teste do empréstimo não testa o aviso. A ligação diz "olhe aqui", e não "está certo".

## Barato o bastante para durar
Uma planilha separada morre em um mês. Ponha a ligação onde o trabalho já acontece:

- o número do pedido no nome da branch e na mensagem do commit;
- o número no nome do teste: `R2: atraso de 3 dias cobra 6`;
- um programa que lê os nomes e avisa o que falta.

## O que está no ar é o que combinamos?
Um pedido aceito muda a **linha de base**, a versão revisada que serve de referência. Como pedir, decidir e guardar está em [Guardar cada versão](/disciplinas/engenharia-de-software-ads/guardar-cada-versao). Falta a última pergunta, a da **auditoria de configuração**: o que roda é o que foi aprovado? Auditoria não é revisão. A revisão é entre colegas e procura defeito. A auditoria é feita por quem **não** participou, e compara com uma regra ou uma lista.

Guarde, na entrega, a lista dos arquivos com um resumo do conteúdo de cada um. Depois, compare com o servidor:

| Arquivo | Combinado | No ar | O que é |
|---|---|---|---|
| `emprestimo.js` | `a41c` | `a41c` | igual |
| `multa.js` | `77e0` | `90b2` | **mudou**: alguém consertou direto no servidor |
| `aviso.js` | `c318` | nada | **falta** |
| `teste-rapido.js` | nada | `5d06` | **sobra** |

O conserto feito direto no servidor é o mais perigoso: some na próxima entrega, e o defeito volta.

As ferramentas que apoiam tudo isso têm um nome antigo, [CASE](https://en.wikipedia.org/wiki/Computer-aided_software_engineering). As de **cima** ajudam a pensar: diagramas e pedidos. As de **baixo** ajudam a construir: código, testes, versões. As que prometiam juntar as duas pontas se chamavam CASE **integradas**. O elo entre as duas é o rastro deste capítulo.

## Passo a passo: pedido de mudança
1. Ache o pedido original. Não há? Escreva-o agora.
2. Siga as ligações para a frente: código, telas, testes, textos de ajuda.
3. Siga também os dados: o que já está gravado vale pela regra velha ou pela nova?
4. Diga o custo **antes** de começar.
5. Mude o teste primeiro e veja-o falhar.
6. Mude o código. Atualize as ligações no mesmo commit.

## Para fazer hoje
Escolha um arquivo do seu projeto. Em cinco minutos, você consegue dizer por que ele existe?
