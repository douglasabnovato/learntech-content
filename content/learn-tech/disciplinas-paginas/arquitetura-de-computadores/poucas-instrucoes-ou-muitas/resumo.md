# Poucas instruções ou muitas

O programa do placar funciona no notebook de Davi. Copiado para o mini, aparece *Exec format error*. O arquivo está inteiro, e o sistema é o mesmo. É que os dois processadores **falam línguas diferentes**. Este capítulo mostra os dois jeitos de inventar uma língua dessas, e o que cada um cobra.

**Para quem é.** Quem sabe que o processador segue instruções. **Para ir mais fundo:** escrever numa dessas línguas, em [A língua da máquina](/disciplinas/organizacao-de-computadores/a-lingua-da-maquina).

## A ideia central: quem fica com o trabalho difícil?
Imagine dois treinadores.

- O primeiro ensaiou 300 jogadas com nome. Grita "47!", e o time faz tudo. Mandar é fácil. O time precisa saber as 300 de cor.
- O segundo só tem ordens de um movimento: "passe", "corra", "chute". Mandar dá mais trabalho. O time responde na hora e nunca se atrapalha.

| \ | Muitas instruções (**CISC**) | Poucas instruções (**RISC**) |
|---|---|---|
| Uma instrução pode | buscar na memória, somar e guardar | fazer **uma** coisa |
| Memória | quase qualquer instrução acessa | só duas: trazer e levar |
| Tamanho | varia | igual, em geral |
| Registradores | poucos, na origem | muitos |
| O difícil fica com | o processador | o **compilador** |

O "reduzido" do nome RISC é o trabalho de **cada** instrução, mais do que a contagem delas. O nome CISC veio depois, para chamar o que já existia. Exemplos: o **x86**, de muitos notebooks e servidores, nasceu CISC. O **Arm**, dos celulares, e o [RISC-V](https://riscv.org/about/), aberto, seguem o RISC.

## Exemplo completo: três pontos para o time A
O programa diz `pontos = pontos + 3`, e `pontos` mora na memória.

**Com uma instrução só,** estilo CISC: `soma [pontos], 3`.

**Com três,** estilo RISC:

```text
traz  r1, [pontos]
soma  r1, r1, 3
leva  r1, [pontos]
```

Suponha, para comparar, que ir à memória custe 5 batidas do relógio e somar custe 1. A instrução que faz tudo leva 11. As três separadas também levam 11. Empate?

Agora são várias cestas seguidas. O compilador do segundo estilo pode deixar `pontos` no registrador e levar só no fim:

```js
const MEMORIA = 5, CONTA = 1;
const tudoJunto = (cestas) => cestas * (MEMORIA + CONTA + MEMORIA);
const separado = (cestas) => MEMORIA + cestas * CONTA + MEMORIA;
for (const n of [1, 2, 10]) console.log(`cestas: ${n}  tudo junto: ${tudoJunto(n)}  separado: ${separado(n)}`);
```
```tela
cestas: 1  tudo junto: 11  separado: 11
cestas: 2  tudo junto: 22  separado: 12
cestas: 10  tudo junto: 110  separado: 20
```

O ganho não veio da soma. Veio de **não voltar à memória**. E quem percebeu isso foi o compilador, e não o processador. O estilo CISC também tem registradores, e um bom compilador faz o mesmo ali. O outro estilo só deixa isso **obrigatório**.

## Onde começa a próxima?
O tamanho das instruções parece detalhe, até você precisar ler várias de uma vez. Nestas duas línguas inventadas, a quarta instrução começa onde?

```js
const fixo = { quarta: () => 3 * 4 };
const variavel = [2, 0, 5, 0, 0, 0, 0, 1, 3, 0, 0, 2, 0]; // o primeiro byte de cada uma diz o tamanho
let lugar = 0, leituras = 0;
for (let i = 0; i < 3; i++) { lugar += variavel[lugar]; leituras++; }
console.log(`fixo: byte ${fixo.quarta()}, sem ler nenhuma antes`);
console.log(`variável: byte ${lugar}, depois de ler ${leituras}`);
```
```tela
fixo: byte 12, sem ler nenhuma antes
variável: byte 8, depois de ler 3
```

Com tamanho fixo, a conta é direta, e dá para abrir quatro ao mesmo tempo. Com tamanho variável, é preciso passar pelas anteriores. Em troca, o variável **ocupa menos**: ali, a quarta começou no byte 8, e não no 12. Programa menor também é menos memória para buscar.

## Hoje, os dois se misturam
Os processadores x86 atuais recebem as instruções antigas e [as quebram em operações pequenas](https://en.wikipedia.org/wiki/X86#Current_implementations) antes de executar. Por fora, a língua de sempre, e os programas antigos continuam valendo. Por dentro, passos simples.

Então "qual é melhor?" tem pouca graça. O consumo e a velocidade dependem do projeto, da fábrica e do programa. O que muda o seu dia é outra coisa: **o arquivo compilado serve para uma família só.**

## Passo a passo: "não roda aqui"
1. Descubra a família da máquina: `uname -m` no Linux e no Mac. `x86_64` e `amd64` são a mesma; `aarch64` e `arm64` também.
2. Descubra para qual foi feito o programa. No Linux, `file nome-do-programa` diz.
3. Diferentes? Procure a versão certa, ou compile de novo ali.
4. Só há a errada? Veja se existe emulação, e meça: costuma ser mais lenta.
5. Ao publicar, diga no nome do arquivo para qual família ele serve.

## Para fazer hoje
- [ ] Rode `uname -m`, ou `node -p process.arch`, na sua máquina e no servidor que você usa. São da mesma família?
