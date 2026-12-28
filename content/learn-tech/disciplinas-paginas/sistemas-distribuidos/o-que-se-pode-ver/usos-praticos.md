# O que se pode ver: usos práticos

A fonte foi lida em 27/12/2026.

## 1. A sessão que lembra o que você viu
O manual do MongoDB promete quatro coisas a quem abre uma sessão causal: ler o que gravou, nunca ler algo mais velho do que já leu, manter as suas gravações em ordem e pôr a gravação depois da leitura de que ela depende. É a tabela da pessoa que troca de cópia, linha por linha.

O segredo é o número deste capítulo: a sessão guarda o **tempo** da última operação e o leva à cópia seguinte. E há letra miúda: só vale se leituras e gravações pedirem a **maioria** das cópias, e com uma tarefa por vez em cada sessão.

**Fonte:** [MongoDB, consistência causal](https://www.mongodb.com/docs/manual/core/read-isolation-consistency-recency/), em inglês

## 2. O comentário que ia e voltava
**Exemplo nosso.** A pessoa via um comentário novo, atualizava a página, e ele sumia. Atualizava de novo, e voltava. Duas cópias, uma atrasada, e cada visita caía numa. Agora o navegador leva o número da versão mais nova que viu, e a cópia atrasada passa o pedido adiante.

## 3. A resposta sem pergunta
**Exemplo nosso.** Num grupo de estudo, alguém lia "sim, pode trazer" sem ver a pergunta. As mensagens vinham de servidores diferentes. A resposta passou a levar o número da pergunta. Se ela ainda não chegou, a resposta espera.
