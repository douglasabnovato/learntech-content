# Trocar sem abrir

A casa de sementes avisava por mensagem. O serviço ficou caro, e a turma quis voltar à carta. "É só trocar", disseram. A troca levou três semanas, porque o nome do serviço estava em onze arquivos.

**Antes de começar:** os pacotes, do [capítulo 1](/disciplinas/modelagem-de-sistemas-em-uml/cada-coisa-na-sua-gaveta).

## A ideia central: a tomada, e não o fio
Um **pacote** arruma o código para quem programa. Um **componente** é uma peça do sistema que se pode [trocar por outra equivalente](https://www.uml-diagrams.org/component-diagrams.html). Para isso, ele diz duas coisas:

- o que **oferece**: na UML, uma bolinha na ponta de uma linha;
- o que **exige**: um meio círculo aberto, como uma mão em concha.

Quando a bolinha encaixa na concha, as peças se ligam. O nome no encaixe é a **interface**: a lista do que se pode pedir. Ninguém olha dentro.

## Exemplo completo: a peça que falta
| Componente | Oferece | Exige |
|---|---|---|
| Página | (nada) | Empréstimo, Catálogo |
| Empréstimos | Empréstimo | Sócios, Catálogo, Aviso |
| Acervo | Catálogo | Guarda |
| Cadastro | Sócios | Guarda |
| Arquivo | Guarda | (nada) |

**1. Encaixe.** Para cada "exige", procure um "oferece" igual. Um programa de poucas linhas responde:

```tela
Empréstimos exige Aviso, e ninguém oferece
```

**2. O que isso quer dizer?** O sistema não liga assim. E é ótimo saber no papel. Alguém precisa oferecer `Aviso`.

**3. O combinado.** Antes de escolher quem, escreva o que se pede:

> `avisar(sócio, texto)` devolve "entregue" ou "na fila", e **nunca quebra**, mesmo se o sócio não tem telefone.

**4. Três candidatos.**

| Peça | Como faz | Cumpre? |
|---|---|---|
| papel | põe na fila da carta | sim |
| mensagem | manda, se há telefone; senão, fila | sim |
| apressada | manda sempre | **não**: com telefone vazio, devolve "falhou"; sem o campo, quebra |

As três têm uma função com o nome certo. Só o nome não basta: o teste faz os mesmos três pedidos a cada peça, com um sócio com telefone, um com o telefone vazio e um sem o campo. Numa casa de verdade, faça um quarto pedido, com o serviço fora do ar: a resposta tem de ser "na fila".

**5. A troca.** Papel no lugar de mensagem: muda **uma** linha, a que escolhe a peça. Os empréstimos nem ficam sabendo.

## O que se combina além do nome
| Combinado | Pergunta |
|---|---|
| nomes e tipos | o prazo vem em dias ou em data? |
| o que pode dar errado | erro, vazio ou "não sei"? |
| repetição | avisar duas vezes manda duas cartas? |
| tempo | quanto se espera por uma resposta? |
| versão | dá para acrescentar um campo sem avisar? |

As linhas da repetição e do tempo são as que mais surpreendem. Repetir sem estrago é assunto de [Sistemas Distribuídos](/disciplinas/sistemas-distribuidos).

## Componente, classe ou pacote?
- **Classe:** o molde de um objeto.
- **Pacote:** a gaveta, para quem programa. Pode nem existir quando o programa roda.
- **Componente:** a peça, com encaixes. Uma equipe pode comprá-la pronta.

Um pacote pode virar um componente. A conta que se faz é o preço do encaixe: escrever o combinado, testá-lo e mantê-lo. Para uma peça que nunca vai mudar, não vale.

Se as peças ficam num programa só ou em vários, a escolha está em [A forma do prédio inteiro](/disciplinas/engenharia-de-software/a-forma-do-predio-inteiro).

## Passo a passo
1. Marque o que tem chance de ser trocado: pagamento, aviso, mapa, banco.
2. Para cada um, escreva o que você **pede**, com as suas palavras. Não copie os nomes do fornecedor.
3. Escreva o que pode dar errado.
4. Faça um teste do combinado, que sirva para qualquer peça.
5. Encaixe a primeira. Depois, uma falsa, para testar o resto sem gastar.
6. Desenhe só os encaixes. O que há dentro fica fora do desenho.

## Para fazer hoje
Procure o nome de um fornecedor no seu código. Em quantos arquivos ele aparece?

**Referência.** Conteúdo criado a partir do estudo da disciplina de Modelagem de Sistemas em UML do curso de Análise e Desenvolvimento de Sistemas do Tecnólogo da Estácio em 2023.
