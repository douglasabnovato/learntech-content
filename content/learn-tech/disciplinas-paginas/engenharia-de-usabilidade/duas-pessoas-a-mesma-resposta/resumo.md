# Duas pessoas, a mesma resposta

A lista de verificação dizia: "A tela é clara?". Uma pessoa marcou sim. A outra, olhando a mesma tela, marcou não. As duas trabalharam direito. O defeito estava na lista.

**Antes de começar:** os critérios do [capítulo 2](/disciplinas/engenharia-de-usabilidade/o-nome-do-incomodo).

## A ideia central: trocar opinião por conferência
Há três jeitos de avaliar uma tela, e eles se completam:

| Jeito | Quem faz | Bom para | Onde está |
|---|---|---|---|
| **heurística** | quem tem experiência | achar defeito novo | [Interface Humano-Computador, capítulo 4](/disciplinas/interface-humano-computador/dez-perguntas-para-uma-tela) |
| **lista de verificação** | qualquer pessoa treinada na lista | conferir muitas telas do mesmo modo | aqui |
| **teste com gente** | quem vai usar | saber se funciona | [Interface Humano-Computador, capítulo 5](/disciplinas/interface-humano-computador/cinco-pessoas-e-um-silencio) |

A lista guarda a experiência de alguém em perguntas que outra pessoa consegue responder. Ela só acha o que está escrito nela. Em troca, não esquece nada do que está.

Uma boa pergunta de lista:
- fala de **uma** coisa só;
- se responde **olhando ou fazendo**, sem achar;
- tem "sim" como resposta **boa**, sempre;
- diz **onde** olhar;
- aceita "não se aplica".

## Exemplo completo: a pergunta que não presta
Duas pessoas passaram a mesma lista de 20 perguntas na página do posto. Uma não viu a resposta da outra.

| A \ B | B disse sim | B disse não |
|---|---|---|
| **A disse sim** | 12 | 3 |
| **A disse não** | 1 | 4 |

**1. Quanto concordaram?** 12 + 4 = 16 em 20: **80%**.

**2. E se fosse sorte?** A disse sim em 15 de 20 (0,75). B, em 13 de 20 (0,65). Respondendo ao acaso nessa proporção, concordariam em 0,75 × 0,65 + 0,25 × 0,35 = **57,5%**.

**3. O que sobra.** O [kappa de Cohen](https://en.wikipedia.org/wiki/Cohen%27s_kappa) mede o acordo além da sorte:

> (0,80 − 0,575) ÷ (1 − 0,575) = **0,53**

Zero é acordo de sorte. Um é acordo total. Pouco mais da metade: a lista ainda depende de quem responde.

**4. Olhe as quatro em que discordaram.**

| Estava | Por que discordaram | Ficou |
|---|---|---|
| A tela é clara? | claro é opinião | Cada campo tem um nome escrito fora dele? |
| As mensagens são boas e rápidas? | são duas perguntas | A mensagem de erro diz o que fazer? |
| Não há campos sem exemplo? | "sim" quer dizer o quê? | O campo de data mostra um exemplo? |
| O sistema é rápido? | rápido quanto? | Depois do clique, algo muda na tela em até um segundo? |

**5. De novo**, com outra página e as perguntas trocadas:

| De novo: A \ B | B disse sim | B disse não |
|---|---|---|
| **A disse sim** | 14 | 1 |
| **A disse não** | 0 | 5 |

Acordo de 95% e kappa de **0,88**. Agora a lista funciona na mão de outra pessoa.

## A nota que esconde
A lista tem 20 perguntas. Deu 14 "sim", 3 "não" e 3 "não se aplica".

- 14 ÷ 20 = 70% **está errado**: castiga a tela por não ter o que não precisa.
- 14 ÷ 17 = **82%** é a conta certa.

E 82% é bom? Depende dos três "não". Se um deles for "dá para concluir a tarefa só com o teclado?", há gente que não marca consulta nenhuma. Marque essas perguntas como **travas**: um "não" reprova, com qualquer nota. Nunca entregue a porcentagem sem a lista dos "não".

## Uma lista para começar
Dezesseis perguntas, do nosso cenário. As travas estão marcadas.

1. O título diz o que se faz nesta tela?
2. Cada campo tem um nome escrito fora dele? **(trava)**
3. O campo de data mostra um exemplo?
4. Os campos opcionais estão marcados?
5. O botão principal diz a ação, em vez de "OK"?
6. Há outro elemento, ou o espaço de um botão, entre o que apaga e o que confirma?
7. Depois do clique, algo muda em até um segundo?
8. A mensagem de erro diz o que fazer?
9. Depois do erro, os campos certos continuam preenchidos? **(trava)**
10. Dá para voltar sem perder o que foi digitado?
11. O que não tem volta pede confirmação?
12. Dá para concluir só com o teclado? **(trava)**
13. Em preto e branco, todo aviso tem palavra ou sinal? **(trava)**
14. A mesma coisa tem o mesmo nome em todas as telas?
15. A última tela diz que deu certo?
16. E diz o que vem depois?

Falta uma, para quem ouve a tela: quando há erro, ele é **anunciado**, ou o foco vai até ele? Pede um leitor de tela para conferir. Por isso ficou fora da conta. O contraste e a descrição das imagens também faltam aqui: são do [capítulo 5](/disciplinas/engenharia-de-usabilidade/acessivel-desde-o-primeiro-rabisco).

## Passo a passo: usar a lista
1. Escolha a **tarefa** e as telas dela.
2. Duas pessoas respondem **separadas**.
3. Em cada "não", anote a tela e o que aconteceu.
4. Compare. Discordou? Conserte primeiro a pergunta.
5. Some sem os "não se aplica" e mostre as travas no alto.
6. Defeito novo, que a lista não pegou? Ele vira pergunta.

O passo 6 é o que mantém a lista viva. E ela tem limite de tamanho: com cem perguntas, ninguém lê a de número setenta.

## Para fazer hoje
Escreva três perguntas para uma tela sua. Dê a outra pessoa, sem explicar. Se ela perguntar "como assim?", troque a pergunta.

**Referência.** Conteúdo criado a partir do estudo da disciplina de Engenharia de Usabilidade do curso de Análise e Desenvolvimento de Sistemas do Tecnólogo da Estácio em 2023.
