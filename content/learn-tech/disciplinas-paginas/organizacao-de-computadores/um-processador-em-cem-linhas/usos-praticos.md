# Um processador em cem linhas: usos práticos

A fonte foi lida em 28/12/2026.

## 1. O mesmo laço, dentro do Java
O Java não roda direto no processador: roda numa máquina **de faz de conta**. O documento que a define descreve o miolo de um interpretador num laço curto: achar a instrução, buscar os dados dela, fazer a ação, e repetir enquanto houver o que fazer.

São as três coisas deste capítulo. Quem entende o seu simulador já entende essa parte.

**Fonte:** [Especificação da máquina virtual do Java, seção 2.11](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html), em inglês

## 2. A etiqueta da balança
**Exemplo nosso.** Um mercado guardava cada pesagem em 32 bits: 8 da loja, 14 do produto e 10 do peso. O programa novo lia o peso certo e o produto errado. Ele empurrava os 10 bits para fora, mas esquecia de guardar só 14. A loja vinha grudada.

## 3. O jogo que lia cartas
**Exemplo nosso.** Num jogo, cada carta virou um número: "ande 3", "compre 1", "volte ao começo". Um laço de poucas linhas busca a carta, entende e faz. Uma partida travou o celular: duas cartas mandavam uma para a outra. Entrou um limite de passos, como no simulador.
