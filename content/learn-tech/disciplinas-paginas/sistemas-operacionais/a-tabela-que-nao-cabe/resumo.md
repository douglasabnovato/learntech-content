# A tabela que não cabe

Andar numa tabela por linha ou por coluna muda as viagens à memória: por linha, os números vizinhos vêm juntos, e por coluna quase não se aproveita o que veio. As contas estão em [Organização de Computadores, capítulo 6](/disciplinas/organizacao-de-computadores/o-mesmo-laco-mais-faltas). Mas há uma segunda conta escondida, a da **tradução** do endereço. Num caso ela falha duas mil vezes. No outro, **um milhão**.

**Primeira leitura:** [Mais memória do que existe](/disciplinas/sistemas-operacionais-ads/mais-memoria-do-que-existe), com a tabela de páginas e a falta de página. Qual página sai está no [capítulo 5](/disciplinas/sistemas-operacionais/quem-sai-para-o-proximo-entrar). Aqui está o resto do projeto: a tabela, a pressa, o tamanho e a divisão entre os programas.

**Antes de começar:** o que é uma página e um quadro.

## A ideia central: traduzir não pode custar mais que ler
Todo acesso à memória precisa da tradução. A tabela também está na memória. Então cada leitura viraria duas, ou mais. E a tabela é enorme. São dois problemas: **tamanho** e **tempo**.

**O tamanho.** Endereços de 32 bits, páginas de 4 KB e 4 bytes por linha da tabela. Nas contas em destaque, `*` é vezes, `/` é dividido por, `**` é elevado a, e o ponto faz o papel da vírgula: `2**32 / 2**12` dá 1.048.576 linhas, 4 MB por programa. Com 48 bits e 8 bytes por linha, são `2**36 * 8 / 2**30` dá 512 GB. Só de tabela, para **cada** programa.

## Uma tabela de tabelas
Quase todo esse espaço está vazio: o programa usa um pouco no começo e um pouco no fim. Então corte a tabela em pedaços e só crie os que têm algo dentro. O endereço de 32 bits vira três partes: 10 bits, 10 bits e 12 bits.

O endereço 4.206.629 dá:

| Parte | Valor | Uso |
|---|---|---|
| primeira | 1 | linha da tabela principal, que diz onde está a segunda |
| segunda | 3 | linha da segunda, que diz o quadro |
| resto | 37 | posição dentro da página |

Um programa que usa as páginas 0, 1, 2, 1.024 e a última precisa da principal e de 3 pedaços: 4 tabelas de 4 KB, ou 16 KB. A inteira ocuparia 4 MB.

Com 48 bits, são quatro níveis de 9 bits e 12 de resto. O Linux trabalha hoje com [até cinco](https://docs.kernel.org/mm/page_tables.html).

Há outro caminho: a tabela **invertida**, com uma linha por quadro que existe, e não por página possível. Fica pequena. Achar a página nela exige uma busca, feita com espalhamento.

## A memória que lembra as traduções
Com quatro níveis, uma leitura vira **cinco**. A saída é uma memória pequena e muito rápida, dentro do processador, com as últimas traduções: a **TLB**. Achou lá, pronto. Não achou, percorre os níveis e guarda.

Com 100 ns por leitura e quatro níveis, sem contar o tempo da própria TLB:

- 99% de acerto: `0.99*100 + 0.01*500` dá 104 ns;
- 90% de acerto: `0.9*100 + 0.1*500` dá 140 ns.

Ao trocar de processo, as traduções antigas **não valem mais**. Ou se apaga tudo, ou cada linha leva o número do dono.

## Exemplo completo: as traduções perdidas
É o exemplo das linhas e colunas, contando agora só a TLB. A tabela tem 1.000 por 1.000 números, de 8 bytes. Uma linha ocupa quase duas páginas. A TLB do exemplo tem 64 lugares e tira a menos recente. As contas são de um programa nosso:

| Como percorre | Lugares | Página | Traduções perdidas |
|---|---|---|---|
| por linha | 64 | 4 KB | 1.954 |
| por coluna | 64 | 4 KB | **1.000.000** |
| por coluna | 1.024 | 4 KB | 2.938 |
| por coluna | 64 | 2 MB | 4 |

Por linha, cada página é usada 512 vezes seguidas. Por coluna, cada número está em **outra** página: quando se volta à primeira, ela já saiu. É o caso da volta, do [capítulo 5](/disciplinas/sistemas-operacionais/quem-sai-para-o-proximo-entrar), em outro lugar.

Trocar os laços conserta as duas contas, a da cache e a da TLB, e é de graça. Ter mais lugares ou páginas maiores só conserta a segunda. O Linux permite [páginas de 2 MB](https://docs.kernel.org/admin-guide/mm/hugetlbpage.html) para programas que usam muita memória, como bancos de dados.

A [demonstração](/laboratorio/a-tabela-que-nao-cabe) corta um endereço em três partes, enche a TLB por linha e por coluna e divide 6 quadros entre dois programas.

## De que tamanho é a página?
- **Pequena:** sobra pouco na última, e a tabela fica grande.
- **Grande:** a tabela fica pequena, e sobra muito. Trazer do disco traz junto o que não se pediu.

Para um programa de 1 MB, 8 bytes por linha, e meia página de sobra em média:

| Página | Tabela mais sobra, em bytes |
|---|---|
| 1.024 | 8.704 |
| 2.048 | 5.120 |
| 4.096 | **4.096** |
| 8.192 | 5.120 |
| 65.536 | 32.896 |

O mínimo está onde as duas partes empatam: a raiz de `2*1048576*8`, que é 4.096. Mude o tamanho do programa, e o melhor muda.

## Quantos quadros para cada um?
Dois programas dividem 6 quadros. A dá voltas em 4 páginas. B, em 2. Cada um faz 40 pedidos, e cada um só tira páginas suas:

| Divisão | Faltas de A | Faltas de B |
|---|---|---|
| 3 e 3 | **40** | 2 |
| 4 e 2 | 4 | 2 |

Dividir por igual pareceu justo e foi péssimo. Duas escolhas:

- **local:** cada um tem a sua cota e só tira página sua. Um não atrapalha o outro, mas a cota pode estar errada;
- **global:** todos disputam todos os quadros. A divisão se ajusta sozinha, e um guloso pode deixar os outros sem nada.

Para acertar a cota, há dois sinais. O **conjunto de trabalho**, visto no [capítulo 5](/disciplinas/sistemas-operacionais/quem-sai-para-o-proximo-entrar): as páginas usadas nos últimos pedidos. Com janela de 4 e os pedidos `1 2 1 3 2 1 7 8 7 8 7 9`, o conjunto passa de 1, 2, 3 para 1, 7, 8 e termina em 7, 8, 9: o programa mudou de assunto. E a **frequência de faltas**: falta muito, ganha quadros; falta quase nada, cede.

Se nem assim cabe, reduza a quantidade de programas. É a hiperpaginação, da primeira leitura.

## Detalhes que fazem funcionar
- **Trazer só quando faltar**, ou adivinhar e trazer as vizinhas. Quase todos misturam.
- **Quadros livres de reserva.** Um processo de fundo grava as páginas mudadas antes da pressa. Na falta, já há lugar.
- **Repetir a instrução.** A falta acontece no **meio** dela. O processador guarda o que é preciso para refazê-la do começo.
- **Página presa.** Se o aparelho está gravando nela, ela não pode sair.
- **Página dividida.** Duas tabelas apontam para o mesmo quadro. Marcada como "só ler", ela é copiada quando alguém tenta mudar. É o truque do `fork`, do [capítulo 1](/disciplinas/sistemas-operacionais/pedir-ao-dono-da-casa).
- **Arquivo como memória.** Uma região aponta para um arquivo, e ler dela traz as páginas dele.

## Passo a passo: o programa que ficou lento com mais dados
1. Meça com metade e com o dobro dos dados. O tempo cresce mais que o dobro?
2. Há faltas de página no disco? Falta memória.
3. Não há? Siga o roteiro da cache, em [Organização, capítulo 6](/disciplinas/organizacao-de-computadores/o-mesmo-laco-mais-faltas): visite os dados em ordem e guarde junto o que se usa junto.
4. Continua? Conte as páginas diferentes que uma volta do laço toca. Passa dos lugares da TLB?
5. Divida o trabalho em blocos que caibam neles.
6. Só depois pense em páginas grandes.

## Para fazer hoje
Escreva os dois laços na sua linguagem, com 5.000 por 5.000, e meça. Quantas vezes mais lento?
