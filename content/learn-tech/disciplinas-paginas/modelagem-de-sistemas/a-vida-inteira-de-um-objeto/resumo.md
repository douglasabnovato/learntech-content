# A vida inteira de um objeto

A bicicleta voltou com defeito e com muitas horas de uso. Uma regra manda para a revisão. Outra manda para a aposentadoria. Qual vale? O sistema escolheu a que estava escrita primeiro. Ninguém escolheu isso.

**Antes de começar:** o desenho e a tabela de estados, em [O sistema em movimento](/disciplinas/analise-de-sistemas-if/o-sistema-em-movimento).

## A ideia central: quatro defeitos que se acham sem rodar
Um desenho de estados pode ser conferido por conta, uma seta de cada vez:

| Defeito | O que é |
|---|---|
| **nunca chega** | nenhum caminho leva a este estado |
| **sem saída** | entrou, não sai, e não era para ser o fim |
| **ambíguo** | o mesmo acontecimento permite dois destinos |
| **buraco** | o acontecimento vem, e nenhuma condição serve |

## Exemplo completo: duas versões da bicicleta
**A primeira versão:**

| De | Acontece | Condição | Para |
|---|---|---|---|
| livre | alugar | nenhuma | alugada |
| alugada | devolver | com defeito | em revisão |
| alugada | devolver | muito usada | aposentada |
| reservada | alugar | nenhuma | alugada |
| em revisão | consertar | nenhuma | livre |

Um programa nosso testou todas as combinações das condições e acusou:

- **nunca chega:** `reservada`. Alguém desenhou a saída e esqueceu a entrada;
- **ambíguo:** `alugada + devolver`, com defeito **e** muito usada;
- **buraco:** `alugada + devolver`, sem defeito e pouco usada. É o caso mais comum de todos, e a bicicleta fica alugada para sempre.

**A versão corrigida:**

A vida começa em **livre** e termina em **aposentada**.

| Estado | Acontece | Condição | Vai para |
|---|---|---|---|
| livre | alugar | nenhuma | alugada |
| alugada | devolver | sem defeito | livre |
| alugada | devolver | com defeito | em revisão |
| em revisão | consertar | nenhuma | livre |
| em revisão | condenar | nenhuma | aposentada |

"Muito usada" saiu da devolução. Quem decide aposentar é a oficina, na revisão. O programa não acusou mais nada.

A [demonstração](/laboratorio/a-vida-inteira-de-um-objeto) segue as setas a partir de livre, testa as quatro combinações, põe uma ordem nas condições e tenta alugar uma bicicleta em revisão.

## Condições que se completam
Para um acontecimento com condições, vale uma regra: em cada combinação, **exatamente uma** seta serve. Nem duas, nem nenhuma. "Com defeito" e "sem defeito" cumprem isso. "Mais de 10" e "menos de 10" não: falta o 10.

Precisa mesmo de duas que se cruzam? Escreva quem ganha: "com defeito; senão, muito usada; senão, livre".

## Estados dentro de estados
Livre, alugada e em revisão têm algo em comum: em qualquer uma, a bicicleta pode ser **furtada**. São três setas iguais. Desenhe uma caixa em volta, **em uso pela loja**, e puxe uma seta só da caixa. É o estado [composto](https://mermaid.js.org/syntax/stateDiagram.html). Ele diz ao leitor: "daqui de dentro, sempre".

## O acontecimento que ninguém tratou
Alugar uma bicicleta em revisão não está no desenho. O que acontece? Há três respostas honestas: recusar com aviso, ignorar e anotar, ou guardar para depois. "Não está no desenho" não é resposta. Escolha uma como padrão e escreva-a.

## Passo a passo: conferir
1. Comece pelo primeiro estado e marque todos os que alcança.
2. Os não marcados: falta a entrada, ou sobram?
3. Todo estado sem saída é mesmo o fim?
4. Para cada par de estado e acontecimento, liste as condições.
5. Teste todas as combinações, e os valores do limite.
6. Escreva o padrão para o que não está no desenho.
7. Um teste para cada seta e um para cada proibição.

## Para fazer hoje
Pegue algo com "situação" num sistema seu. Há objetos parados no mesmo estado há um mês? Por quê?
