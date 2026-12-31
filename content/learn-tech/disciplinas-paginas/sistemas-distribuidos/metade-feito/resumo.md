# Metade feito

A viagem tem voo, hotel e carro, em três empresas. O voo foi reservado, o hotel também, e o carro falhou. Não há um botão que desfaça tudo de uma vez: cada empresa tem o seu banco. E agora?

**Antes de começar:** a repetição, do [capítulo 2](/disciplinas/sistemas-distribuidos/um-bit-contra-a-repeticao).

## A ideia central: "metade feito" precisa de um dono
Num banco só, a transação garante tudo ou nada. Com três, cada um garante a **sua** parte, e ninguém garante o conjunto. Cada chamada pode ter feito, não ter feito ou **não se saber**, como mostra o [capítulo 8](/disciplinas/sistemas-distribuidos/chamar-de-longe).

Então alguém precisa saber em que ponto a operação está, e levá-la até o fim: para a frente ou para trás. Há duas saídas.

## Primeira saída: todos prontos?
Um coordenador pergunta: "conseguem?" Cada um prepara, guarda no disco e responde **sim**. Se todos disseram sim, ele manda valer. É a **confirmação em duas fases**, em que bancos como o PostgreSQL [sabem prometer](https://www.postgresql.org/docs/current/sql-prepare-transaction.html). O coordenador é outro programa.

O defeito: entre o "sim" e o "vale", quem prometeu fica com os dados presos. Se o coordenador some ali, eles **não podem decidir sozinhos**. Esperam. Uma terceira fase, "vou mandar valer", evita essa espera quando alguém para, **supondo** que a demora da rede tem um máximo. Com a rede partida, ela pode errar, e por isso quase não se usa. O caminho comum é dar cópias ao coordenador, com a maioria do [capítulo 6](/disciplinas/sistemas-distribuidos/tres-copias-tres-opinioes).

## Exemplo completo: desfazer com outra ação
A segunda saída é fazer uma por vez e, se falhar, **compensar**, de trás para a frente. Chama-se [saga](https://learn.microsoft.com/en-us/azure/architecture/patterns/saga). No nosso caso:

```text
fez voo
fez hotel
falhou carro
desfez hotel
desfez voo
```

Compensar não é apagar. O cliente pode ter recebido o e-mail do voo. A compensação é um **novo** acontecimento: "cancelado", com outro e-mail.

Três cuidados:

- **A ordem.** Deixe por último o que não tem volta, como enviar o produto.
- **A compensação também falha.** Repita até conseguir. Então ela precisa poder se repetir sem estrago.
- **No meio, os outros veem.** Por alguns segundos, há voo sem carro. Mostre "em andamento".

## Uma vez só
Cobrar o cartão: mandou, e veio silêncio. Repetir? Com uma **chave** por compra, sim:

1. Quem pede cria a chave uma vez, antes da primeira tentativa.
2. Quem cobra guarda a chave **com** a resposta.
3. Chave repetida: devolve a resposta guardada, sem cobrar.
4. Mesma chave com valor diferente: erro.

No nosso teste, três pedidos com a mesma chave dão uma cobrança só. Há uma [proposta de cabeçalho HTTP](https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/) para isso.

O exemplo guarda na memória e atende um por vez. No sistema de verdade, a chave vai para o banco, com regra de **único**, na mesma transação do efeito (o `UNIQUE`, visto em [Da planilha confusa às tabelas](/disciplinas/banco-de-dados-ads/da-planilha-as-tabelas)). Senão, dois pedidos juntos passam os dois.

A [demonstração](/laboratorio/metade-feito) desfaz a viagem de trás para a frente, cobra com e sem chave e derruba os pontos salvos.

## Gravar e avisar
"Gravei a venda e mandei o aviso." E se cair entre os dois? A venda existe, e ninguém soube. Grave o aviso **numa tabela**, na mesma transação da venda. Outro programa lê a tabela e envia, repetindo até conseguir. É a **caixa de saída** (*outbox*). O aviso chega **ao menos uma vez**, e às vezes duas. Quem recebe usa a chave para ignorar repetidos.

## Voltar a um ponto salvo
Aqui, "ponto salvo" é o estado de um programa inteiro, gravado no disco. Não é o `SAVEPOINT` de uma transação do banco.

Um cálculo de três dias parou no segundo. Recomeçar? Não, se cada computador salva seu estado de tempos em tempos. O problema é combinar os pontos.

Dois computadores, A e B. A salvou nos instantes 3 e 8, e B, no 5 e no 10. As mensagens:

| De | Saiu | Para | Chegou |
|---|---|---|---|
| B | 1 | A | 2 |
| A | 4 | B | 4,5 |
| B | 6 | A | 7 |
| A | 9 | B | 9,5 |

A regra: um conjunto de pontos serve se ninguém registrou o **recebimento** de algo cujo **envio** não ficou registrado. Um conjunto assim é uma **linha de recuperação**.

A cai no instante 12 e volta ao 8. Mas B recebeu, no 9,5, algo que A agora **ainda não enviou**. B precisa voltar também:

```text
A volta a 8
B volta a 5
A volta a 3
B volta a 0
A volta a 0
```

Cada volta derrubou a seguinte, até o começo. É o **efeito dominó**. Três saídas:

- **salvar juntos:** alguém avisa, todos param de enviar, salvam e continuam;
- **anotar as mensagens:** quem volta refaz o caminho, lendo de novo o que recebeu. Só funciona se o programa, com as mesmas mensagens, faz sempre o mesmo;
- **não depender da memória:** o estado fica no banco, e o programa pode morrer à vontade.

Tudo isto é recuperar **para trás**. Recuperar **para a frente** é consertar sem voltar: um pedaço perdido se recalcula a partir dos outros. Serve quando se sabe de antemão o que pode faltar.

E onde se salva? Num disco só, o ponto some junto com o disco. O **armazenamento estável** grava em dois, um depois do outro, com um conferidor em cada bloco. Se a queda pegou o primeiro no meio, o segundo ainda tem o valor antigo inteiro.

## Passo a passo: uma operação em vários sistemas
1. Dá para caber num banco só? Então pare aqui. É muito mais simples.
2. Liste as etapas, e como cada uma se desfaz.
3. Ponha a que não se desfaz no fim.
4. Uma chave por operação, em todas as chamadas.
5. Guarde em que etapa está, no banco.
6. Um programa olha as paradas há muito tempo e continua ou desfaz.
7. Teste derrubando depois de **cada** etapa.

## Para fazer hoje
Ache uma função que muda dois sistemas. O que fica se ela parar no meio?
