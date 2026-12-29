# Mexer no que ninguém quer tocar

Todo sistema que dá certo envelhece. Ele muda porque o mundo muda, e cada mudança o deixa um pouco mais torto. Um dia chega a frase: "vamos reescrever do zero". Quase sempre é a pior ideia da sala. Este capítulo mostra a outra.

**Antes de começar:** testes, do [capítulo 4](/disciplinas/engenharia-de-software/todos-os-testes-passaram-e-dai), e versões, em [Guardar cada versão](/disciplinas/engenharia-de-software-ads/guardar-cada-versao).

## A ideia central: o código antigo é o documento
Ninguém escreveu todas as regras. Mas o programa as **executa** há dez anos, e as pessoas contam com elas, até com as estranhas. Antes de mudar, descubra o que ele faz. Não o que deveria fazer: o que **faz**.

Há quatro motivos para mexer: corrigir um defeito, adaptar ao que mudou fora, melhorar o que existe e prevenir o próximo problema. Aqui, o assunto é **como** mexer.

## Exemplo completo: a função de uma letra
O código antigo chama-se `antigo(d, t)` e tem três blocos quase iguais. Alguém pergunta a regra, e todos respondem: "folga de 2 dias, 2 reais por dia, teto de 20, sócio paga metade". Escreve-se a versão nova, limpa, com essa regra.

Em vez de confiar, **compare**: de 0 a 30 dias, com os três tipos de pessoa. São 93 casos.

> Diferentes: **21**.

Todos no tipo 3. Olhando de perto:

| Dias, tipo 3 | Antigo | Novo |
|---|---|---|
| 3 | 0 | 6 |
| 15 | 30 | 20 |

O tipo 3 tem folga de **3** dias e **não tem teto**. Ninguém lembrava. É um defeito de dez anos, ou um acordo com as escolas? O código não diz. Só as pessoas dizem.

A comparação não decidiu quem está certo. Ela transformou uma surpresa em **pergunta**, antes de chegar à conta de alguém.

A [demonstração](/laboratorio/mexer-no-que-ninguem-quer-tocar) compara a função antiga e a nova dia a dia, por tipo de pessoa, e conta as diferenças conforme você amplia os casos.

## Trocar sem parar
Martin Fowler chamou de [figueira estranguladora](https://martinfowler.com/bliki/StranglerFigApplication.html): a planta nova cresce em volta da árvore antiga e, aos poucos, toma o lugar dela.

1. Ponha uma porta na frente do sistema antigo. Tudo passa por ela, e nada muda.
2. Escolha **uma** parte pequena e faça a nova.
3. Rode as duas, use a resposta da antiga e anote as diferenças.
4. Sem surpresas, passe a usar a nova. A antiga fica pronta para voltar.
5. Apague a parte antiga. Este passo é o mais esquecido.
6. Próxima parte.

Se o projeto for cancelado no meio, o que já trocou continua valendo. Na reescrita total, não sobraria nada.

## Arrumar não é mudar
**Refatorar** é melhorar a forma sem mudar o resultado. Regra de ouro: um commit arruma, **outro** muda. Misturados, ninguém consegue revisar, e, se der errado, não se sabe qual dos dois culpar.

## Passo a passo: o arquivo assustador
1. Não limpe nada ainda.
2. Escreva testes que registram o que ele faz **hoje**, certo ou errado.
3. Dê nomes às coisas. Só isso já ajuda.
4. Separe um pedaço, rode os testes, guarde. Repita.
5. Achou comportamento estranho? Pergunte. Não conserte em silêncio.
6. Faça a mudança pedida.
7. Deixe um pouco melhor do que achou, e pare.

## Para fazer hoje
Escolha uma função feia. Escreva três testes do que ela faz hoje, sem mudar uma linha dela.
