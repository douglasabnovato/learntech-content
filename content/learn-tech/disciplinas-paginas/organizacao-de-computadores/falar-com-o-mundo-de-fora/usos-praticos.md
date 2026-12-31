# Falar com o mundo de fora: usos práticos

A fonte foi lida em 28/12/2026.

## 1. Avisar uma vez, perguntar enquanto houver
A rede do Linux não escolhe entre os dois jeitos deste capítulo: usa os **dois**. O primeiro pacote chega com um aviso. Aí o sistema deixa os avisos desligados e passa a perguntar, buscando os pacotes em lotes. Quando não sobra nada, volta a esperar um aviso.

Com pouco movimento, ninguém fica perguntando à toa. Com muito, o processador não é interrompido a cada pacote.

**Fonte:** [Documentação do Linux, NAPI](https://docs.kernel.org/networking/napi.html), em inglês. O segundo parágrafo é conclusão nossa.

## 2. Cem consultas para uma tela
**Exemplo nosso.** Uma lista de 100 pedidos fazia uma consulta para achar cada cliente. Cada viagem ao banco levava 8 ms: 800 ms ao todo. Uma consulta só, com os 100 clientes, levou 15. O banco não ficou mais rápido: foi visitado uma vez.

## 3. O espelho que copiou o erro
**Exemplo nosso.** Um escritório tinha dois discos iguais e se sentia seguro. Um programa apagou a pasta errada, e ela sumiu dos **dois** no mesmo instante. Quem salvou foi a cópia da véspera, em outro lugar. O par de discos protege da quebra, e não do engano.
