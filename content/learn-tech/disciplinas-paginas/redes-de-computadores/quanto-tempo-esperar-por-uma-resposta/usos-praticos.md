# Quanto tempo esperar por uma resposta: usos práticos

A fonte foi lida em 27/12/2026.

## 1. O relógio que contava a coisa errada
Um engenheiro da Amazon conta como a equipe dele escolhe o tempo máximo: mede quanto o serviço demora e decide quantos avisos falsos aceita, por exemplo 1 em cada 1.000. O limite fica no tempo que só esse 1 passa.

Numa vez, o limite de 20 ms falhava logo depois de cada publicação. O relógio contava também o tempo de abrir a conexão segura. A saída foi abrir as conexões antes de receber pedidos.

Outro número do texto: cinco camadas, cada uma com três tentativas, chegam a multiplicar por **243** a carga de um banco que já está mal.

**Fonte:** [AWS, tempo máximo, repetição e espera sorteada](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter), em inglês

## 2. O pagamento em dobro
**Exemplo nosso.** O pedido passou, a resposta se perdeu, e o aplicativo mandou de novo. A cliente pagou duas vezes. Agora cada compra leva um número único, e o servidor que já viu aquele número devolve a resposta antiga.

## 3. O serviço que não levanta
**Exemplo nosso.** Um serviço fica lento. Todos os programas repetem ao mesmo tempo, e ele cai de vez. Cada volta recebe a mesma pancada. O conserto foi dobrar a espera e sortear um pouco, para os pedidos chegarem espalhados.
