# Siga o papel

Na lanchonete, o pedido vai num bloco amarelo, a segunda via espeta num prego, e na sexta alguém olha os pregos para saber o que comprar. Um sistema novo precisa fazer isso. Mas "isso" o quê? Tire o bloco, o prego e a sexta. O que sobra é o que o sistema faz de verdade.

**Antes de começar:** a [entrevista](/disciplinas/analise-de-sistemas-if/a-pergunta-que-faltou), que descobre as regras. Aqui se organiza o que ela trouxe.

## A ideia central: desenhe o dado andando
O **diagrama de fluxo de dados** tem só quatro peças:

| Peça | O que é | Na lanchonete |
|---|---|---|
| quem está **fora** (*entidade externa*) | manda ou recebe, e não é seu | cliente, fornecedor |
| **processo** | transforma dados; o nome é um verbo | 1 Vender |
| **arquivo** (*depósito de dados*) | dado parado, à espera | estoque |
| **seta** (*fluxo de dados*) | dado andando; o nome é o do dado | pedido |

Ele não diz a ordem, nem "se" e "senão". Os nomes entre parênteses são os dos livros. Ele diz **de onde vem e para onde vai**. É uma pergunta só, e quase nenhum outro desenho a responde tão bem.

Começa-se pelo mais longe: o sistema inteiro como um processo só. É o **diagrama de contexto**.

| De | Dado | Para |
|---|---|---|
| cliente | pedido | 0 Lanchonete |
| 0 Lanchonete | nota | cliente |
| 0 Lanchonete | encomenda | fornecedor |
| fornecedor | entrega | 0 Lanchonete |

## Exemplo completo: três buracos num desenho de seis setas
Abre-se o processo 0. Os livros chamam isso de **explosão**, e o resultado, de **nível 1**. Se um dos processos de dentro ainda for grande, ele se abre no nível 2. Eis a primeira versão:

| De | Dado | Para |
|---|---|---|
| cliente | pedido | 1 Vender |
| arquivo cadastro | preço do item | 1 Vender |
| 1 Vender | nota | cliente |
| 1 Vender | baixa | arquivo estoque |
| arquivo estoque | saldo | 2 Comprar |
| 2 Comprar | encomenda | fornecedor |

Parece bom. Falta dizer o que há dentro de cada seta. É o **dicionário de dados**, já com o que o conserto vai pedir. `=` é "é feito de", `+` é "e", `{ }` é "zero ou mais vezes", `( )` é "talvez", `[ | ]` é "um ou outro", `@` marca o que identifica cada um, e `* *` é um comentário:

```text
pedido = nome do cliente + pagamento + {item + quantidade} + (observação)
pagamento = [dinheiro | cartão]
nota = nome do cliente + pagamento + {item + quantidade + preço} + total + (observação)
total = * soma de quantidade × preço *
baixa = {item + quantidade}
saldo = item + quantidade
encomenda = código do fornecedor + {item + quantidade}
entrega = código do fornecedor + {item + quantidade}
entrada = {item + quantidade}
ficha = item + preço + código do fornecedor
preço do item = item + preço
fornecedor do item = item + código do fornecedor
estoque = {@item + quantidade}
cadastro = {@item + preço + código do fornecedor}
```

Com as duas coisas, um programa acha os buracos:

```text
2 Comprar: de onde vem código do fornecedor?
arquivo cadastro: ninguém escreve
fornecedor manda entrega: só no contexto
```

1. A encomenda leva o fornecedor. Comprar só recebe o saldo. **Um dado não nasce sozinho.**
2. O cadastro é lido, e ninguém o preenche. Quem muda um preço? Falta uma tela, e **falta uma pessoa** que ninguém entrevistou.
3. A entrega está no contexto e sumiu no detalhe. Do jeito que está, o estoque só diminui.

## O desenho consertado

| De | Dado | Para |
|---|---|---|
| cliente | pedido | 1 Vender |
| arquivo cadastro | preço do item | 1 Vender |
| 1 Vender | nota | cliente |
| 1 Vender | baixa | arquivo estoque |
| arquivo estoque | saldo | 2 Comprar |
| arquivo cadastro | fornecedor do item | 2 Comprar |
| 2 Comprar | encomenda | fornecedor |
| fornecedor | entrega | 3 Receber |
| 3 Receber | entrada | arquivo estoque |
| gerente | ficha | 4 Cadastrar |
| 4 Cadastrar | ficha | arquivo cadastro |

Um dado entra em 3 Receber e não sai: o código do fornecedor. Pode, porque é **usado** ali: confere-se quem entregou. Se ninguém o usasse, a seta traria dado à toa.

E o contexto ganha uma linha: do gerente, a ficha. Se o desenho de dentro muda a borda, o de fora muda junto. A regra se chama **balanceamento**: o que entra e sai do processo 0 é o mesmo que entra e sai do nível 1.

**O que o programa não acha.** Ele não sabe que Comprar também precisa do ponto de pedido, do [capítulo 1](/disciplinas/introducao-a-analise-de-sistemas/um-relatorio-que-ninguem-usa). Ninguém escreveu isso. Ele confere o desenho com ele mesmo, e não com a lanchonete.

A [demonstração](/laboratorio/siga-o-papel) confere seta por seta os dois desenhos e calcula o dígito que denuncia a troca de dois números.

## Dentro do processo
O desenho diz que 1 Vender recebe um pedido. Não diz **como** decide. Para isso há três jeitos de escrever a regra. A lanchonete só manda encomenda ao fornecedor quando vale a pena:

**Português estruturado**, para passos em ordem:

> Para cada item: se o saldo está abaixo do mínimo, então, se o fornecedor entrega hoje, encomende; senão, avise o gerente.

**Tabela de decisão**, para condições que se cruzam:

| Abaixo do mínimo? | Entrega hoje? | O que fazer |
|---|---|---|
| sim | sim | encomendar |
| sim | não | avisar o gerente |
| não | sim | nada |
| não | não | nada |

**Árvore de decisão:** as mesmas perguntas em galhos, uma de cada vez. Aqui, o galho "não está abaixo" termina logo, sem a segunda pergunta.

A tabela tem uma vantagem: dá para **contar**. Duas perguntas de sim ou não são 2 × 2 = 4 linhas. Faltou uma, falta uma regra.

## O que é, e como é feito
A análise passa por quatro desenhos:

| \ | Como é feito (**físico**) | O que é (**lógico**) |
|---|---|---|
| hoje | bloco amarelo, prego, sexta-feira | registrar o pedido, saber o que falta |
| amanhã | celular, banco de dados, aviso automático | o mesmo, mais o que se pediu de novo |

Do primeiro vai-se ao segundo apagando papéis, nomes e dias. Muda-se o que precisa mudar **no lógico**. Só então se escolhe o jeito. Quem pula direto do prego para o aplicativo faz um prego digital: um aviso que só aparece na sexta.

O **projeto lógico** diz que dados e que funções. O **físico** diz onde ficam, em que formato e quanto ocupam. Um registro de venda, com campos de tamanho fixo:

| Campo | Bytes |
|---|---|
| data e hora | 8 |
| item, com dígito | 6 |
| quantidade | 2 |
| preço | 4 |

São 20 bytes. Com 800 vendas por dia, em um ano: 20 × 800 × 365 = **5.840.000** bytes, uns 6 megabytes. Os índices e a folga do banco aumentam isso, mas a ordem de grandeza decide: cabe num celular.

E em que **ordem** os registros ficam no arquivo?

| Organização | Boa para | Ruim para |
|---|---|---|
| **sequencial**: um depois do outro | percorrer tudo, como o fechamento do dia | achar um só |
| **indexada**: com uma lista à parte, em ordem | achar um, e também percorrer | cada gravação mexe em dois lugares |
| **direta**: uma conta com a chave diz o lugar | achar um, muito depressa | percorrer em ordem |

As vendas da lanchonete pedem a primeira, com um índice por data. Como o índice é feito por dentro está em [Árvore B e intercalação de arquivos](/disciplinas/estrutura-de-dados-2/arvore-b-e-intercalacao-de-arquivos), e a conta que dá o lugar, em [Hashing: funções e colisões](/disciplinas/estrutura-de-dados-2/hashing-funcoes-e-colisoes).

## O código de cada coisa
"Coxinha", "coxinha de frango" e "cox." são três itens para o computador. Dê um código.

| Tipo | Exemplo | Cuidado |
|---|---|---|
| em sequência | 1, 2, 3 | não diz nada, e isso é bom |
| por faixa | 1000 a 1999, salgados | a faixa enche |
| com significado | SAL-FRA-G | o item muda de grupo, e o código mente |
| de lembrar | COX | dois itens querem o mesmo |

Quando houver dúvida, use a sequência, e ponha o significado em **outro campo**, que pode mudar.

E o erro de digitação? Um algarismo a mais, calculado dos outros, denuncia. Para o item `4182`, com pesos 2, 3, 4 e 5 **da direita para a esquerda**:

1. 2 × 2 + 8 × 3 + 1 × 4 + 4 × 5 = 4 + 24 + 4 + 20 = **52**.
2. O resto de 52 por 11 é 8.
3. 11 − 8 = 3. O código é `4182-3`.

Se alguém digitar `4812`, a soma dá 59, o dígito seria 7, e o 3 não bate. O teste tentou em todos os códigos de quatro algarismos: **todo** algarismo trocado e **toda** troca de dois vizinhos são percebidos. Somar sem pesos não perceberia a troca de lugar. Quando a conta dá 10, usa-se `X`. Quando dá 11, porque o resto foi 0, usa-se `0`.

Por que 11? Um algarismo trocado muda a soma em peso × diferença. Nenhum dos dois tem o fator 11, que é primo, e então o resto muda.

Isso pega distração, e não má-fé: qualquer um calcula o dígito.

## Uma maneira de descobrir confere a outra
Entrevistar, observar, perguntar por escrito e ler os documentos estão em [A pergunta que faltou](/disciplinas/analise-de-sistemas-if/a-pergunta-que-faltou). Aqui entra mais uma, a **reunião com todos** (*JAD*). Quem compra, quem vende e quem programa, na mesma sala, com alguém só para conduzir. Serve para decidir na hora o que é de vários setores. Engana quando só fala quem manda.

O melhor vem do **desencontro**. A entrevista disse que o cliente assina a segunda via. Metade dos papéis está sem assinatura. Aí está a pergunta boa.

## Passo a passo: do prego ao desenho
1. Siga **um** pedido do começo ao fim, andando com ele. Guarde um modelo de cada papel.
2. Liste quem está fora. Faça o contexto.
3. Abra em no máximo sete processos. Nome com verbo. "Processar dados" não é nome.
4. Escreva o dicionário de cada seta.
5. Procure os buracos:
   - arquivo que ninguém escreve, ou que ninguém lê;
   - processo que só recebe (**buraco negro**), ou que só entrega (**milagre**);
   - dado que nasce sozinho, ou que entra e nem é usado nem sai;
   - seta entre dois de fora, entre dois arquivos, ou entre um de fora e um arquivo: falta o processo no meio;
   - borda diferente da do contexto.
6. Leia o desenho em voz alta para quem trabalha lá. "E quando o cliente desiste?"
7. Apague o que é jeito de fazer. Só então desenhe o novo.

## Para fazer hoje
Escolha um papel do seu trabalho e siga-o por um dia. Quem escreve, quem lê, onde ele dorme? Desenhe as setas.
