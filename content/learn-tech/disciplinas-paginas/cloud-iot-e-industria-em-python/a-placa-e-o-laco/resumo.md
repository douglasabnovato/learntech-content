# A placa e o laço

A caixa chegou pelo correio: uma placa azul do tamanho de um dedo, fios coloridos, uma luzinha. O Ravi ligou tudo e escreveu o primeiro programa: acender a luz por um segundo, apagar por um segundo.

Funcionou. A Dona Celeste olhou, séria.

— E isso serve para quê?
— Se a luz pisca, vó, eu sei que a placa liga, que o programa entrou e que o fio está certo. Agora troco a luz pelo relé do ventilador.

**Para quem é.** Para quem nunca programou uma placa. **Para ir mais fundo:** [Poucas instruções ou muitas](/disciplinas/arquitetura-de-computadores/poucas-instrucoes-ou-muitas), sobre processadores diferentes.

## A ideia central: um programa que não termina
O programa de um site atende e descansa. O de uma placa faz a mesma volta, para sempre: **ler, decidir, agir**. Se ele parar, a coisa para.

Há dois tipos de placa, e a diferença importa mais que a marca. (O Raspberry Pi **Pico**, apesar do nome, é do primeiro tipo.)

| \ | Microcontrolador | Computador pequeno |
|---|---|---|
| exemplos | Arduino Uno, ESP8266 (NodeMCU), ESP32 | Raspberry Pi |
| roda | **um** programa, sem sistema como o Windows | Linux, com vários programas |
| liga em | instantes | dezenas de segundos |
| energia | pouca; pode viver de pilha | bem mais; quer tomada |
| se a luz cair | volta e recomeça | pode estragar o cartão de memória |
| bom para | sensor, relé, motor | câmera, banco de dados, *gateway* |

O Arduino Uno clássico não traz rede. O ESP8266 e o ESP32 já vêm com Wi-Fi, e por isso aparecem tanto em IoT.

Os pinos da placa são **entradas e saídas**. Um pino digital só tem dois estados: alto e baixo. Um pino analógico lê valores no meio. Com um pino digital que liga e desliga muito depressa, dá para simular o meio, como uma luz a 30%. Isso se chama **PWM**.

> **Segurança.** As práticas deste capítulo usam só a tensão do cabo USB, de 5 volts. Os pinos do ESP32 trabalham com 3,3 volts: não ligue neles o fio de 5 volts nem um sensor que devolva 5 volts. Ligar um ventilador de tomada envolve 127 ou 220 volts, e um choque pode [parar a respiração e o coração](https://www.saude.df.gov.br/w/como-evitar-choques-eletricos-e-o-que-fazer-em-caso-de-acidentes). Use um relé pronto, dentro de uma caixa, e deixe a instalação com um eletricista.

## Exemplo completo: piscar sem parar o mundo
A primeira versão de todo mundo usa uma espera: acende, espera um segundo, apaga. Durante a espera, a placa fica **surda**. O programa abaixo é uma placa de mentira, em que o tempo anda de milissegundo em milissegundo. A porta abre no instante 1.300 e fecha no 1.700.

```js
const portaAberta = (t) => t >= 1300 && t < 1700;

const comEspera = (fim) => {
  let t = 0, luz = 0, trocas = 0, viu = null;
  while (t < fim) {
    if (portaAberta(t) && viu === null) viu = t;
    luz = 1 - luz; trocas++;
    t += 1000;                 // a espera: nada mais acontece
  }
  return { trocas, viu };
};

const semEspera = (fim) => {
  let luz = 0, trocas = 0, viu = null, ultima = -1000;
  for (let t = 0; t < fim; t++) {          // cada volta do laço é rápida
    if (portaAberta(t) && viu === null) viu = t;
    if (t - ultima >= 1000) { luz = 1 - luz; trocas++; ultima = t; }
  }
  return { trocas, viu };
};
console.log('com espera:', comEspera(5000));
console.log('sem espera:', semEspera(5000));
```
```tela
com espera: { trocas: 5, viu: null }
sem espera: { trocas: 5, viu: 1300 }
```

A luz piscou igual nos dois. Só um viu a porta. A troca de "espere um segundo" por "**já passou um segundo?**" é a lição mais importante de quem programa placas.

### O cão de guarda
E se o programa travar às três da manhã? As placas têm um relógio chamado **cão de guarda** (*watchdog*). O programa precisa avisar, a cada volta, que está vivo. Se não avisar a tempo, a placa reinicia sozinha.

```js
const rodar = (travaEm, limite) => {
  let semAviso = 0, reinicios = 0, travado = false, voltas = 0;
  for (let t = 1; t <= 60; t++) {
    if (t === travaEm) travado = true;
    if (!travado) { voltas++; semAviso = 0; } else semAviso++;
    if (limite && semAviso >= limite) { reinicios++; travado = false; semAviso = 0; }
  }
  return { voltas, reinicios };
};
console.log('sem cão de guarda:', rodar(20, 0));
console.log('limite de 5 s:    ', rodar(20, 5));
```
```tela
sem cão de guarda: { voltas: 19, reinicios: 0 }
limite de 5 s:     { voltas: 55, reinicios: 1 }
```

### Como fica em Python, na placa

> O bloco abaixo **não foi executado aqui**. Ele é para um ESP32 com MicroPython, uma versão pequena da linguagem para placas, e mostra a forma. Os números dos pinos dependem da sua placa.

```python
from machine import Pin, WDT
import time

luz = Pin(19, Pin.OUT)
porta = Pin(18, Pin.IN, Pin.PULL_UP)     # sem contato, lê 1
guarda = WDT(timeout=8000)               # reinicia se ficar 8 s sem aviso

ultima = time.ticks_ms()
while True:
    agora = time.ticks_ms()
    if time.ticks_diff(agora, ultima) >= 1000:
        luz.value(1 - luz.value())
        ultima = agora
    if porta.value() == 1:
        print("porta aberta")
    guarda.feed()
    time.sleep_ms(10)
```

Com a porta aberta, ele imprime sem parar; num programa de verdade, avise só na mudança. E o cão de guarda, depois de ligado, não se desliga.

Para a luz não queimar, há um **resistor** entre o pino e ela. A conta usa a lei de Ohm. O pino do ESP32 dá 3,3 volts. Uma luz vermelha fica com cerca de 2, e sobra 1,3. Com um resistor de 330 ohms, passam 1,3 ÷ 330, ou 0,004 ampere: 4 miliamperes, um valor seguro para o pino e suficiente para enxergar.

Num Arduino Uno, o programa costuma ser em C++, com duas partes: `setup`, que roda uma vez, e `loop`, que roda para sempre. O nome já diz tudo.

## Passo a passo: a primeira montagem
1. Escolha a placa pela tarefa: tem Wi-Fi? Vive de pilha? Precisa de câmera?
2. Ligue só o cabo USB e grave o programa que pisca.
3. Desligue o cabo USB antes de mudar os fios.
4. Acrescente **um** sensor e mostre o valor na tela.
5. Tire as esperas longas e use "já passou o tempo?".
6. Ligue o cão de guarda e teste travando o programa de propósito.

## Para fazer hoje
- [ ] Mude o exemplo: faça a luz piscar a cada 300 milissegundos sem deixar de ver a porta. Quantas trocas há em cinco segundos?
