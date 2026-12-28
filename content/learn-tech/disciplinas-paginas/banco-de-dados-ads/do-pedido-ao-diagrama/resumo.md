# Do pedido ao diagrama

Quem pede um sistema conta o que faz, e não quais tabelas quer. Este capítulo vai da conversa ao desenho. As peças básicas do desenho estão em [Banco de dados e SQL](/fundamentos-da-web/banco-de-dados-e-sql); aqui entram os casos que costumam dar errado.

## A ideia central: uma pergunta para cada peça

| Na conversa aparece… | Pode ser | Pergunta que decide |
|---|---|---|
| um substantivo: morador, ferramenta | entidade | Preciso guardar mais de uma informação sobre isso? |
| um verbo: pega emprestado, ensina | relacionamento | Quem se liga a quem, e quantas vezes? |
| um detalhe: telefone, voltagem | atributo | De quem é este dado? |
| "o número 3 daquela furadeira" | entidade fraca | Isso existe sem o outro? |
| "algumas são elétricas" | especialização | O que muda entre elas? Só o nome, ou os dados? |
| "nunca", "no máximo", "só se" | regra | Quem garante: o banco, o programa ou a pessoa? |

## Exemplo completo: a biblioteca de ferramentas do bairro
**A conversa.** "Emprestamos ferramentas aos moradores. Da furadeira temos três iguais, numeradas. As elétricas precisam da voltagem no cadastro. Cada empréstimo tem o dia em que saiu e o dia em que voltou. E aos sábados alguém ensina a usar uma ferramenta, numa sala."

**As entidades.**

| Entidade | Identificada por | Atributos | Observação |
|---|---|---|---|
| Morador | código | nome, telefone | |
| Ferramenta | código | nome | é o **modelo**: "furadeira" |
| Exemplar | ferramenta **e** número | estado | **fraca**: o número 3 não diz nada sem a ferramenta |
| Ferramenta elétrica | a mesma de Ferramenta | voltagem | **especialização** de Ferramenta |
| Sala | código | lugares | |

**Os relacionamentos.** `(mínimo, máximo)` diz em quantos casos cada lado participa.

| Relação | Lado A | Lado B | Dados da própria relação |
|---|---|---|---|
| empresta | Morador (0, N) | Exemplar (0, N) | saiu, voltou |
| tem | Ferramenta (1, N) | Exemplar (1, 1) | — |
| ensina | Morador, Ferramenta e Sala | | dia |

Três pontos que a pressa esconde:
- **Modelo e exemplar são coisas diferentes.** Quem empresta é o exemplar. Quem é procurado é o modelo.
- **"Saiu" e "voltou" são do empréstimo.** Se ficassem no exemplar, só caberia o último.
- **"Ensina" liga três coisas de uma vez.** Separar em três pares perderia a informação: saber que Ana ensina furadeira, que Ana usa a sala 1 e que há furadeira na sala 1 não diz que foi tudo no mesmo sábado.

**A especialização** tem duas perguntas. Toda ferramenta é elétrica ou manual, ou há outras (**total** ou **parcial**)? Uma pode ser as duas (**compartilhada** ou **exclusiva**)? Aqui é parcial e exclusiva: a maioria é só "ferramenta", sem dado extra.

## Passo a passo
1. Escreva a conversa como ela foi, com as palavras da pessoa.
2. Marque substantivos, verbos e palavras de regra.
3. Peça três exemplos de verdade: "me mostre o último empréstimo".
4. Para cada par, faça as quatro perguntas: pode não ter nenhum? pode ter vários? E do outro lado?
5. Procure o tempo: isso muda? Preciso do valor antigo?
6. Leia o desenho de volta, em frases. A pessoa precisa dizer "é isso".

## Para fazer hoje
- [ ] Pedi a alguém três exemplos de verdade antes de desenhar qualquer coisa.
