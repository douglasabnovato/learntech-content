# Sim, não, e, ou: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Uma porta só para ir à Lua
O computador de bordo das missões Apollo ajudava a navegar até a Lua. Na versão que levou pessoas, ele tinha cerca de 2.800 circuitos integrados, e a maioria trazia duas portas NÃO OU.

Com a NÃO OU dá para montar qualquer outra porta. Gastam-se mais portas, e em troca há um tipo só de peça para comprar, testar e entender.

**O que fazer:** quando a segurança conta mais que o tamanho, prefira poucas peças bem conhecidas a muitas peças especiais. Vale para circuitos e também para programas.

**Fonte:** [Wikipedia, Apollo Guidance Computer](https://en.wikipedia.org/wiki/Apollo_Guidance_Computer)
## 2. As permissões num número
O Discord guarda o que cada cargo pode fazer num número só, com um bit para cada permissão. Expulsar vale 2, banir vale 4, e enviar mensagens vale 2.048.

Um cargo com as três guarda 2.054. Juntam-se permissões com OU e se confere uma delas com E.

**O que fazer:** dê um **nome** a cada bit no código. Um `if (p & 4)` solto não diz nada a quem lê seis meses depois. Em JavaScript, guarde o número em `BigInt`. Os operadores `|` e `&` comuns só enxergam 32 bits, o último é o do sinal, e já há permissões além dele.

**Fonte:** [Discord, permissões](https://docs.discord.com/developers/topics/permissions)
## 3. O destaque que apagava sozinho
**Exemplo nosso:** o botão "destacar" de um aplicativo usava trocar. Com a rede ruim, o celular mandava o pedido outra vez, por garantia. O segundo pedido desfazia o primeiro, e o destaque sumia.

Ninguém conseguia repetir o defeito no escritório, onde a rede era boa.

**O que fazer:** mande o resultado desejado, "destacado: sim", e não a ordem "troque". Repetir passa a não ter efeito.
