# Que horas são? Depende: usos práticos

A fonte foi lida em 27/12/2026.

## 1. O segundo a mais que derrubou consultas
Na virada para 2017, o relógio do mundo ganhou um segundo. Num programa da Cloudflare, o tempo de resposta era a diferença entre duas leituras da hora. O relógio voltou um pouco, e a diferença saiu **negativa**.

Esse número entrou num sorteio que só aceita positivos, e o programa parou com erro. No pior momento, cerca de **0,2%** das consultas de nomes foram afetadas. O conserto foi pequeno: conferir se a diferença é negativa. A lição é a do passo 6: para medir **duração**, use o relógio que só anda para a frente.

**Fonte:** [Cloudflare, o segundo extra de 2017](https://blog.cloudflare.com/how-and-why-the-leap-second-affected-cloudflare-dns/), em inglês

## 2. A resposta antes da pergunta
**Exemplo nosso.** No atendimento de uma loja, a resposta da vendedora aparecia acima da pergunta da cliente. O celular da cliente estava três minutos adiantado, e a lista era ordenada pela hora de cada aparelho. Agora quem dá a ordem é o servidor, com um número por conversa.

## 3. Uma história em quatro arquivos
**Exemplo nosso.** Um pedido passa por quatro servidores, e cada um escreve o seu registro. Juntar pela hora embaralhava tudo. Passaram a criar um número na entrada e a levá-lo por todos. Hoje, uma busca por esse número conta a história.
