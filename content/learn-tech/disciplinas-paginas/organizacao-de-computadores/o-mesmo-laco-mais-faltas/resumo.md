# O mesmo laço, dezesseis vezes mais faltas

Dois programas somam a mesma tabela. Um anda pelas linhas, o outro, pelas colunas. Mesmas contas, mesmo resultado. Um deles faz **4.096** viagens à memória lenta, e o outro, **256**. Este capítulo explica o porquê.

**Antes de começar:** a mesa, a gaveta e o depósito, em [Montagem, capítulo 2](/disciplinas/montagem-e-manutencao/a-mesa-a-gaveta-e-o-deposito). Lá está a ideia da cache; aqui, como ela funciona por dentro.

## A ideia central: ela nunca traz um número só
A cache é feita de SRAM, rápida e cara; a principal, de DRAM. Como cada uma guarda um bit está em [Circuitos Digitais, capítulo 10](/disciplinas/circuitos-digitais/onde-os-bits-dormem).

A cache guarda pedaços da memória principal. Quando falta algo, ela traz o **bloco** inteiro, em geral de [64 bytes](https://lwn.net/Articles/252125/): dezesseis números de 4 bytes. Aposta em dois hábitos dos programas:

- **perto no tempo:** o que foi usado será usado de novo;
- **perto no lugar:** quem usou um vai usar o vizinho.

Respeite os hábitos, e quase tudo está à mão.

## Exemplo completo: linhas ou colunas
Uma tabela de 64 × 64 números, guardada linha após linha. A cache tem 1.024 bytes: 16 blocos.

**Pelas linhas:** o primeiro número falta e traz 16. Os outros 15 acertam. São 4.096 ÷ 16 = **256** faltas.

**Pelas colunas:** cada passo pula uma linha inteira, 256 bytes. São 64 blocos diferentes por coluna, e só cabem 16. Quando se volta para a segunda coluna, tudo já foi trocado. **4.096** faltas: não acerta nenhuma.

Se um acerto custa 1 ciclo e uma falta custa mais 100:

| Ordem | Faltas | Tempo médio por número |
|---|---|---|
| linhas | 6,25% | 1 + 0,0625 × 100 = **7,25** |
| colunas | 100% | 1 + 100 = **101** |

Catorze vezes, só pela ordem dos dois `for`.

Com uma tabela de 16 × 16, as duas ordens têm 16 faltas: ela cabe inteira. **Teste pequeno esconde o problema.**

A [demonstração](/laboratorio/o-mesmo-laco-mais-faltas) anda pela tabela nas duas ordens, põe dois blocos em briga, procura o endereço 5.000 e conta os bytes de cada escrita.

## Onde o bloco fica
Procurar em toda a cache demoraria. No desenho mais simples, cada bloco tem **um lugar só**: o resto da divisão do número do bloco pela quantidade de lugares.

O defeito aparece com dois blocos que caem no mesmo lugar, usados em alternância, como os endereços 0 e 1.024 na nossa cache. Um expulsa o outro sempre: 20 leituras, **20 faltas**.

Com dois lugares por grupo, os dois convivem: **2 faltas** e 18 acertos. Chama-se cache de duas **vias**. Quando o grupo enche, sai o que está sem uso há mais tempo.

## Quantas vias?
O número do bloco se divide em dois: o resto diz o **grupo**, e o que sobra é a **etiqueta**, guardada junto para saber quem está ali. O endereço 5.000 é o bloco 78, na posição 8. Na nossa cache, de 16 blocos:

| Vias | Grupos | Grupo do 78 | Etiqueta | Etiquetas a comparar |
|---|---|---|---|---|
| 1 | 16 | 14 | 4 | 1 |
| 2 | 8 | 6 | 9 | 2 |
| 4 | 4 | 2 | 19 | 4 |
| 16 | 1 | 0 | 78 | 16 |

Na última linha, qualquer bloco cabe em qualquer lugar: é a **totalmente associativa**. Mais vias, menos brigas; e mais comparadores, mais demora e mais gasto. De uma para duas costuma ajudar bastante. Depois, cada vez menos.

As faltas têm três motivos, e cada um pede um remédio:

| Falta | Por quê | Remédio |
|---|---|---|
| **primeira vez** | nunca esteve lá | bloco maior, ou trazer adiantado |
| **não cabe** | os dados em uso são maiores que a cache | cache maior, ou trabalhar em pedaços |
| **briga** | cabe, mas no mesmo lugar | mais vias |

## Escrever: agora ou depois?
O programa muda um número que está na cache. E a memória principal?

- **Escrita direta** (*write-through*): muda nas duas, na hora. Simples, e a memória está sempre certa.
- **Escrita adiada** (*write-back*): muda só na cache e marca o bloco como **sujo**. Ele vai inteiro para a memória [quando sair](https://en.wikipedia.org/wiki/Cache_(computing)).

Quantos bytes viajam para a memória, em 1.000 escritas de 4 bytes, na nossa cache:

| O programa escreve | Direta | Adiada |
|---|---|---|
| o mesmo número, 1.000 vezes | 4.000 | 64 |
| um vetor em ordem, 1.000 vezes | 4.000 | 4.032 |
| um número em cada bloco, 1.000 vezes | 4.000 | 64.000 |

Nenhuma ganha sempre. Os programas costumam repetir, e a adiada é a mais usada. Na direta, uma pequena **fila de escrita** evita que o processador espere.

A adiada tem um risco: por um tempo, a memória está **velha**. Outro processador, ou um aparelho que leia direto dela, vê o valor antigo.

## Estudo de caso: a cache de um processador de hoje
A nossa cache tem um nível só. A maioria dos processadores atuais tem [três](https://en.wikipedia.org/wiki/CPU_cache), e a arrumação mais comum é esta:

| Nível | De quem é | Guarda |
|---|---|---|
| L1 | de um núcleo | instruções e dados, **separados** |
| L2 | em geral, de um núcleo | os dois juntos |
| L3 | dividida entre os núcleos | os dois juntos |

A cada nível, mais espaço e mais espera. A L1 é separada pelo motivo do [capítulo 5](/disciplinas/organizacao-de-computadores/a-linha-e-os-seus-engasgos): a linha de montagem busca uma instrução e lê um dado na mesma batida.

A L3 dividida traz uma briga nova. Um programa guloso num núcleo expulsa os blocos do vizinho. E as L1 trazem outra: o mesmo dado pode estar em duas, e uma muda. Os processadores avisam uns aos outros para que ninguém use a cópia velha.

Quer ver os números da sua máquina? No Linux, `lscpu` mostra os tamanhos.

## Memória virtual: a mesma ideia, um andar abaixo
Cada programa acha que tem a memória só para ele. O sistema divide tudo em **páginas**, em geral de 4.096 bytes, e uma [tabela](https://docs.kernel.org/admin-guide/mm/concepts.html) diz onde cada uma está de verdade.

O endereço 10.000 é a página 2, posição 1.808: 2 × 4.096 + 1.808. Se a tabela diz que a página 2 está no quadro 7, o endereço real é 7 × 4.096 + 1.808 = 30.480.

Isso dá três coisas: um programa não lê a memória do outro, a soma dos programas pode passar da memória, e duas cópias do mesmo programa dividem o que é igual. Quando a página está no disco, a espera é enorme. Se isso acontece o tempo todo, o computador trava trocando páginas.

A tabela também mora na memória: cada leitura viraria duas ou mais. O processador guarda as últimas traduções numa cache só delas, a **TLB**. As contas estão em [Sistemas Operacionais, capítulo 9](/disciplinas/sistemas-operacionais/a-tabela-que-nao-cabe).

## As quatro perguntas de toda memória
Cache, TLB e memória virtual respondem às mesmas perguntas. As quatro são do livro de Patterson e Hennessy; as respostas são resumo nosso:

| Pergunta | Cache | TLB | Memória virtual |
|---|---|---|---|
| onde pode ficar? | num grupo | em qualquer lugar, ou num grupo | em qualquer quadro |
| como se acha? | etiqueta | etiqueta | tabela |
| quem sai? | a menos recente, ou quase | a menos recente, ou ao acaso | quase a menos recente |
| e ao escrever? | direta ou adiada | adiada: só a marca de "página mudada" | **sempre** adiada |

O disco é tão lento que muda as respostas: lá embaixo vale fazer muita conta para evitar **uma** falta.

## Passo a passo: programa lento com muitos dados
1. Calcule o tamanho dos dados. Cabe na cache? Na memória?
2. Veja a ordem da visita. Ela segue a ordem em que os dados foram guardados?
3. Se não, troque os laços ou mude o jeito de guardar.
4. Guarde junto o que é usado junto.
5. Meça com o tamanho real, e não com o de teste.

## Para fazer hoje
Escreva em JavaScript os dois laços sobre um `Int32Array` de 4.000 × 4.000 números, e meça cada um com `performance.now()`. Rode três vezes.
