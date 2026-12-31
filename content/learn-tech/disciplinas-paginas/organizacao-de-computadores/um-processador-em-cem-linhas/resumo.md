# Um processador em cem linhas

Um bom exercício para entender o processador é escrever um programa que **imita** um. Ele lê números, descobre que instrução é cada um e mostra os registradores mudando. Este capítulo constrói esse simulador, e no caminho mostra o que há dentro do verdadeiro.

**Antes de começar:** as instruções e os campos do [capítulo 2](/disciplinas/organizacao-de-computadores/a-lingua-da-maquina).

## A ideia central: buscar, entender, fazer
O processador repete três coisas, para sempre:

1. **Buscar** o número que está no endereço do **PC**, o contador que diz onde estamos.
2. **Entender:** cortar em campos e ligar os fios certos.
3. **Fazer:** a conta, a memória, a gravação. E somar 4 ao PC, ou desviar.

## As peças e o caminho

| Peça | O que faz |
|---|---|
| memória de instruções | dá a instrução do endereço do PC |
| banco de registradores | lê dois e grava um |
| unidade de conta | soma, subtrai, compara |
| memória de dados | só `lw` e `sw` usam |
| **controle** | olha o tipo da instrução e liga os fios |

O caminho é o mesmo para todas. O que muda são os fios, com os nomes do processador didático de Patterson e Hennessy:

| Fio | Pergunta | `add` | `lw` | `sw` | `beq` |
|---|---|---|---|---|---|
| RegDst | o destino está no terceiro campo? | 1 | 0 | - | - |
| ALUSrc | a segunda parte da conta vem da instrução? | 0 | 1 | 1 | 0 |
| MemtoReg | grava o que veio da memória? | 0 | 1 | - | - |
| RegWrite | grava em registrador? | 1 | 1 | 0 | 0 |
| MemRead | lê a memória? | 0 | 1 | 0 | 0 |
| MemWrite | grava na memória? | 0 | 0 | 1 | 0 |
| Branch | pode desviar? | 0 | 0 | 0 | 1 |

O traço quer dizer **tanto faz**: se nada vai ser gravado, não importa onde seria.

Repare no `lw` e no `sw`: a unidade de conta soma o endereço. A mesma peça que faz contas do programa calcula lugares.

## Exemplo completo: cortar o número
Esta é a função central de um simulador nosso. `NOME_R` e `NOME_OP` são as tabelas que dão o nome de cada código:

```js
export function separar(palavra) {             // corta os 32 bits em campos
  const op = palavra >>> 26, funct = palavra & 63;
  const nome = op === 0 ? NOME_R[funct] : NOME_OP[op];
  if (!nome) throw new Error(`código desconhecido: ${op}/${funct}`);
  return { nome, op, rs: (palavra >>> 21) & 31, rt: (palavra >>> 16) & 31, rd: (palavra >>> 11) & 31,
    desloca: (palavra >>> 6) & 31, funct, imediato: (palavra << 16) >> 16, endereco: palavra & 0x3ffffff };
}
```

- `>>> 26` empurra os 26 bits de baixo para fora. Sobram os seis do tipo.
- `& 31` guarda só cinco bits: 31 é `11111`.
- `(palavra << 16) >> 16` parece não fazer nada. Leva os 16 bits de baixo para cima e volta **repetindo o sinal**. Sem isso, −1 viraria 65.535.

Todos os campos são cortados de uma vez, mesmo os que não serão usados. O processador verdadeiro faz igual: cortar não custa nada, são só fios.

A [demonstração](/laboratorio/um-processador-em-cem-linhas) segue o PC, liga os fios de quatro instruções, descobre a instrução pelos fios e mostra o que o sinal muda no corte.

## O preço da simplicidade
Neste desenho, cada instrução leva **um** ciclo. Então o ciclo tem de caber na mais demorada, que é o `lw`: busca, leitura, conta, memória e gravação. Uma soma, que não usa a memória, espera à toa. O [capítulo 5](/disciplinas/organizacao-de-computadores/a-linha-e-os-seus-engasgos) põe várias na linha ao mesmo tempo, e o [capítulo 8](/disciplinas/organizacao-de-computadores/uma-instrucao-em-varias-batidas) deixa cada uma levar o seu tempo.

## Passo a passo: construir o seu
1. Escreva só o corte dos campos, e teste com um número feito à mão.
2. Implemente **uma** instrução, a `addi`. Rode. Confira os registradores.
3. Acrescente `add`, `sub`, `and`, `or` e `slt`.
4. Depois a memória: `lw` e `sw`, com o endereço conferido.
5. Depois os desvios. O alvo conta da instrução seguinte.
6. Por fim `jal` e `jr`, com uma função.
7. A cada passo, um teste que fica. E um limite de instruções, para o laço sem fim.

## O que o simulador não faz
- No MIPS original, a instrução depois do desvio ainda é executada. Aqui, não.
- Há só 16 instruções, mais `mflo` e `mfhi`, e 256 bytes de memória.
- Ele não conta tempo. Isso fica para os próximos capítulos.

## Para fazer hoje
Pegue um número inteiro qualquer e tire dele, com `>>>` e `&`, os 8 bits do meio. Confira com `toString(2)`.
