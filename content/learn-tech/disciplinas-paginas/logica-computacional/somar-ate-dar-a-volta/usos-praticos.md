# Somar até dar a volta: usos práticos

A fonte foi lida em 26/12/2026.

## 1. O dia em que o relógio de 32 bits acaba
Muitos programas guardam a data como segundos desde 1º de janeiro de 1970. Quem usa 32 bits com sinal para isso tem um último segundo: 3h14min07s de 19 de janeiro de 2038, no horário de Greenwich.

O manual do Linux já prevê o caso. Num programa que guarda a hora em 32 bits, rodando num sistema de 64, a partir das 3h14min08s daquele dia a função que diz a hora pode devolver um erro, porque o número não cabe.

Parece longe, mas um contrato de 20 anos assinado hoje passa dessa data. Quem calcula vencimentos precisa testar com um dia depois dela.

**Fonte:** [Manual do Linux, time, em inglês](https://man7.org/linux/man-pages/man2/time.2.html)

## 2. A coluna que ficou pequena
**Exemplo nosso.** Uma loja guarda o total de vendas em centavos, num inteiro de 32 bits com sinal. O maior valor é 2.147.483.647, ou R$ 21.474.836,47.

No começo, sobra. No dia em que o negócio vai bem, a próxima venda não cabe. Dependendo do sistema, ela é recusada ou vira um número negativo. Ao criar a coluna, pergunte quanto ela pode valer daqui a dez anos, e não hoje.

## 3. O número enorme que era −1
**Exemplo nosso.** Um relatório mostra 4.294.967.295 visitas num dia parado. Ninguém acredita, e ninguém sabe de onde veio.

São 32 bits, todos iguais a 1. Lidos com sinal, valem −1, que muitos programas usam para dizer "não sei". Alguém leu os mesmos bits sem sinal. O mesmo acontece em jogos: o contador de moedas que "zera" ou fica negativo de repente passou do limite.
