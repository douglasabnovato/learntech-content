# Números que não cabem: usos práticos

A fonte foi lida em 28/12/2026.

## 1. O vídeo que passou do limite
Em 1º de dezembro de 2014, o YouTube anunciou que um vídeo tinha passado do maior número que cabe em 32 bits com sinal: **2.147.483.647**. Era "Gangnam Style". O contador de visitas teve de passar para 64 bits.

O novo limite é de 9 quintilhões. A pergunta do passo a passo deste capítulo é essa: qual é o maior valor possível, com folga de anos?

**Fonte:** [Gangnam Style, Wikipédia](https://en.wikipedia.org/wiki/Gangnam_Style), em inglês

## 2. O pagamento recusado por nada
**Exemplo nosso.** Um caixa somava 0,10 e 0,20 e conferia se o cliente tinha pago pelo menos aquilo. O cliente pagou 0,30, e o sistema recusou: a soma guardada era 0,30000000000000004. Passaram tudo para centavos. Dez mais vinte são trinta, sempre.

## 3. A senha que voltou ao zero
**Exemplo nosso.** O painel de uma clínica guardava o número da senha em 8 bits, sem sinal. Num dia cheio, depois da 255, chamou a **0**. Quem tinha a 256 esperou muito. O conserto foi de uma linha; a descoberta levou a tarde.
