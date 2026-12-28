# A pasta que mora longe

Duas pessoas abrem a mesma lista de compras da biblioteca. As duas mudam, as duas salvam, e ninguém vê erro nenhum. Na segunda-feira, metade da lista sumiu. A pasta parecia estar no computador de cada uma. Não estava.

**Antes de começar:** a chamada de longe, no [capítulo 8](/disciplinas/sistemas-distribuidos/chamar-de-longe).

## A ideia central: usar lá ou trazer para cá
| \ | Como é | Bom | Ruim |
|---|---|---|---|
| **acesso remoto** | o arquivo fica lá, e cada leitura vai pela rede | todos veem a mesma coisa | lento, e para se a rede para |
| **trazer e devolver** | copia ao abrir, devolve ao fechar | rápido, e dá para trabalhar sem rede | dois trazem, e um apaga o do outro |

Quase todo sistema mistura os dois: o arquivo mora lá, e pedaços ficam guardados aqui.

## Exemplo completo: a lista que perdeu metade
O nosso programa traz ao abrir e devolve ao fechar:

```text
Ana abre
Beto abre
Ana escreve: comprar Iracema
Beto escreve: comprar Vidas Secas
Beto lê -> comprar Vidas Secas
Ana fecha
Beto fecha
Ana abre
Ana lê -> comprar Vidas Secas
```

Iracema sumiu. Cada um seguiu as regras, e o último a **fechar** venceu.

O que se combina sobre isso chama-se **semântica de compartilhamento**:

- **como num computador só:** toda leitura vê a última escrita. Pela rede, custa caro;
- **de sessão:** o que mudei aparece para os outros **quando eu fecho**. É o caso acima;
- **arquivo que não muda:** cada versão é um arquivo novo. Ninguém apaga o do outro;
- **transação:** tudo ou nada, como num banco.

O remédio para a lista: ao devolver, diga **que versão você trouxe**. Se já é outra, o servidor recusa e mostra o conflito. Ou tranque o arquivo antes, com validade.

A [demonstração](/laboratorio/a-pasta-que-mora-longe) perde metade da lista, recusa a versão velha e segue uma página com validade.

## O servidor que não lembra
O [NFS versão 3](https://www.rfc-editor.org/rfc/rfc1813.txt) escolheu um servidor que não guarda quem está usando o quê. Cada pedido traz tudo: o arquivo, a posição e a quantidade.

- "Leia 100 bytes **a partir do 300**" pode se repetir à vontade.
- "Leia as **próximas** 100" não pode: a repetida pularia um pedaço.

Se o servidor reinicia, os programas só esperam e repetem. Nem tudo cabe nisso: "apague este arquivo", repetido, dá erro na segunda vez, embora tenha dado certo. E trancar precisa de memória.

As versões 4 passaram a **guardar** quem abriu e quem trancou, com um prazo que precisa ser renovado. E prometem o suficiente para o trabalho comum: quem abre vê o que foi salvo por quem [já fechou](https://www.rfc-editor.org/rfc/rfc8881.txt).

## Guardar um pedaço por perto
Ler daqui custa 10 ms, e buscar lá, 200 ms (números inventados). Quando não está aqui, pagam-se os dois.

- Se 9 de cada 10 leituras acham aqui: `0.9*10 + 0.1*210` dá 30 ms.
- Se só metade: `0.5*10 + 0.5*210` dá 110 ms.

E como saber se a cópia daqui ficou velha?

- **Perguntar** a cada abertura. É seguro, e custa uma viagem.
- **Prazo:** "vale por 30 segundos". É rápido, e às vezes mente.
- **Avisar:** o servidor entrega o arquivo a você e chama de volta quando outro o quiser. Exige lembrar de quem o tem, e saber o que fazer se a pessoa sumiu.

E para gravar: mandar na hora é seguro. Mandar depois é rápido, e perde tudo se a máquina cair.

## Arquivos que não cabem numa máquina
As gravações de áudio do acervo somam muito mais que um disco. A saída é cortar cada arquivo em blocos grandes, espalhar e copiar. O [HDFS](https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html) faz assim:

1. Um computador guarda só os **nomes** e onde está cada bloco.
2. Os outros guardam os blocos, cada um em mais de uma cópia.
3. Quem lê pergunta ao primeiro **onde está**, e busca os dados direto nos outros.

Um arquivo de 1.000 MB em blocos de 128 MB: `1000/128` dá 7,8125, ou seja, 8 blocos. Com 3 cópias, são `8*3`, ou seja, 24 blocos espalhados e `1000*3`, ou seja, 3.000 MB no total. Dois discos queimados não apagam nada.

O preço está na escolha: serve para arquivos enormes, escritos uma vez e lidos inteiros. Um milhão de arquivos pequenos enche a memória de quem guarda os nomes. A conta das cópias, máquina por máquina, está em [Um arquivo em pedaços](/disciplinas/big-data-em-python/um-arquivo-em-pedacos).

## O nome da pasta
A pasta do Centro aparece como `/acervo` aqui e como `/centro/acervo` no Norte: cada um **montou** num lugar. Mandar "abra `/acervo/lista`" a um colega pode não funcionar. Uma parte igual em todas as máquinas resolve.

## A web é uma pasta enorme
Página é arquivo longe, quase sempre só de leitura. Três lugares guardam cópias: o navegador, um computador no caminho e a **rede de entrega** (CDN), com máquinas em muitas cidades. O pedido vai para a mais próxima.

A regra está no [HTTP](https://www.rfc-editor.org/rfc/rfc9111.txt): a resposta diz por quantos segundos vale. Depois disso, quem a guardou pergunta "mudou?", e pode ouvir "não", sem receber tudo de novo. Com validade de 60 segundos, e uma página que passou da versão 1 à 2 aos 50 segundos:

| Segundo | Veio de | Versão vista |
|---|---|---|
| 0 | origem | 1 |
| 30 | cópia | 1 |
| 59 | cópia | **1** |
| 61 | origem | 2 |
| 100 | cópia | 2 |
| 130 | conferida | 2 |

Aos 59, a cópia **mentiu**, e isso estava combinado. O truque para nunca mentir é o "arquivo que não muda", de antes: nome novo a cada versão. Está em [Redes e Segurança, capítulo 4](/disciplinas/redes-e-seguranca/quem-sabe-onde-fica-esse-nome).

Página feita para uma pessoa **não** pode ficar na cópia de todos. Marque como particular. Esse erro mostra os dados de um a outro.

A viagem do pedido, com métodos e respostas, está em [Desenvolvimento Web, capítulo 1](/disciplinas/desenvolvimento-web-ads/do-clique-a-resposta).

## Passo a passo: "onde guardo isto?"
1. Várias pessoas mudam o mesmo pedaço? Banco, e não arquivo.
2. É grande e quase não muda (foto, áudio)? Armazém de arquivos, com nome que não se repete.
3. Escreva a semântica: quando o outro vê a minha mudança?
4. Devolva sempre com a versão que trouxe.
5. Diga a validade de cada tipo de resposta.
6. Desligue a rede no meio de uma gravação e veja o que sobra.
7. Cópia não é cópia de segurança: apagar aqui apaga em todas.

**O que não foi executado:** NFS, HDFS e uma rede de entrega. O programa daqui é uma miniatura.

## Para fazer hoje
Abra o mesmo documento em dois aparelhos, sem rede em um deles. Mude nos dois. O que o sistema faz?
