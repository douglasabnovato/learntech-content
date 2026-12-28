# A placa e o laço: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. A placa que dorme
O manual do MicroPython para o ESP32 mostra como pôr a placa em sono profundo por um tempo marcado. Ao acordar, o programa consegue descobrir que ela estava dormindo. É assim que um sensor vive de pilha.

**O que fazer:** some os segundos em que a placa precisa mesmo estar acordada numa hora. O resto é sono.

**Fonte:** [MicroPython, referência rápida do ESP32](https://docs.micropython.org/en/latest/esp32/quickref.html)
## 2. O pino tem limite
O mesmo manual lista a corrente de cada ajuste do pino do ESP32, de 5 a 40 miliamperes. Um motor pede muito mais do que isso.

**O que fazer:** o pino comanda um módulo de relé ou um transistor, e nunca o motor nem a bobina do relé direto. O que liga na tomada fica com quem é da área.

**Fonte:** [MicroPython, referência rápida do ESP32](https://docs.micropython.org/en/latest/esp32/quickref.html)
## 3. O portão surdo
**Exemplo nosso:** o programa manda o portão fechar e espera quinze segundos. Alguém passa nesse meio-tempo, e o sensor de presença não é lido. O sensor é bom. O defeito está na espera.

**O que fazer:** procure no programa toda espera maior que um décimo de segundo. Troque por "já passou o tempo?" e olhe o sensor a cada volta. E a proteção de quem passa é um dispositivo próprio do portão, nunca só o programa.
