# Descrever em vez de desenhar

Existe um chip que chega vazio. Você manda um arquivo, e ele vira o circuito que quiser: um portão, um relógio, um processador pequeno. Amanhã manda outro, e ele vira outra coisa. Por dentro, o truque você já conhece: uma tabela respondendo no lugar de portas.

**Antes de começar:** o mux com a tabela nos dados, do [capítulo 3](/disciplinas/circuitos-digitais/uma-torneira-para-muitos-canos), e o portão, do [capítulo 7](/disciplinas/circuitos-digitais/um-botao-so).

## A ideia central: a memória faz o papel da porta
Uma memória de 16 lugares, com um bit em cada, tem 4 fios de endereço. Ligue quatro letras no endereço e escreva a tabela nos lugares. Ela responde como **qualquer** circuito de quatro letras. Chama-se **LUT**, tabela de consulta.

São 2¹⁶ = 65.536 circuitos possíveis, e todos custam o mesmo e demoram o mesmo. Um chip **FPGA** tem milhares de [LUTs](https://en.wikipedia.org/wiki/Lookup_table), flip-flops ao lado e fios que se ligam por configuração. Uma família pequena vai de [384 a 7.680](https://www.latticesemi.com/iCE40).

**Antes dela, os PLDs.** Um [PLD](https://en.wikipedia.org/wiki/Programmable_logic_device) guarda a soma de grupos do capítulo 1 em forma de grade: uma fileira de E, uma de OU, e pontos que se ligam ou não.

| Peça | Os E | Os OU |
|---|---|---|
| **ROM** | fixos: todos os casos | programáveis |
| **PLA** | programáveis | programáveis |
| **PAL** | programáveis | fixos: poucos grupos por saída |
| **CPLD** | como na PAL, em vários blocos | como na PAL, com fios entre os blocos |

Numa PAL, **simplificar vale muito**: se a saída só aceita 7 grupos, a de 8 não entra. Na FPGA, que usa LUTs, a conta é outra, como se vê a seguir.

## Exemplo completo: o portão em quatro tabelas
O próximo P e o próximo Q dependem de P, Q, B e F: quatro letras. Uma LUT para cada. Os 16 bits, escritos em hexadecimal, com o caso 15 à esquerda:

| O que calcula | Conteúdo da LUT |
|---|---|
| próximo P | `F1E0` |
| próximo Q | `34BC` |

Mais duas para o motor, "sobe" e "desce". Total: **4 LUTs e 2 flip-flops**. Repare: aqui, simplificar com o capítulo 1 **não economiza nada**. A tabela tem 16 lugares de qualquer jeito. A economia volta quando a conta passa de quatro letras.

## A descrição
Ninguém preenche isso à mão. Descreve-se o circuito em uma linguagem, como Verilog ou VHDL, e um programa de síntese, como o [Yosys](https://yosyshq.readthedocs.io/projects/yosys/en/latest/), faz as tabelas:

```verilog
module garagem(input clk, input reinicia, input b, input f,
               output sobe, output desce);
  localparam FECHADA = 2'b00, ABRINDO = 2'b01, ABERTA = 2'b11, FECHANDO = 2'b10;
  reg [1:0] estado, proximo;

  always @(*) begin
    proximo = estado;
    case (estado)
      FECHADA:  if (b) proximo = ABRINDO;
      ABRINDO:  if (f) proximo = ABERTA;  else if (b) proximo = FECHANDO;
      ABERTA:   if (b) proximo = FECHANDO;
      FECHANDO: if (f) proximo = FECHADA; else if (b) proximo = ABRINDO;
    endcase
  end

  always @(posedge clk)
    if (reinicia) estado <= FECHADA; else estado <= proximo;

  assign sobe  = (estado == ABRINDO);
  assign desce = (estado == FECHANDO);
endmodule
```

O `reinicia` só vale na subida do relógio: por isso se chama reinício **síncrono**. Este código **não foi executado aqui**. A mesma tabela, em JavaScript, foi testada caso a caso.

A [demonstração](/laboratorio/descrever-em-vez-de-desenhar) acha a resposta do portão dentro da tabela e compara a troca feita junto com a feita em ordem.

## Parece programa, e não é
**Tudo acontece ao mesmo tempo.** As três partes acima não são passos: são três pedaços de circuito, ligados o tempo todo.

**`<=` olha o valor de antes.** Na subida do relógio, `a <= b; b <= a;` **troca** os dois. Com `=`, em sequência, os dois ficariam iguais.

**Esquecer um caso cria memória.** Num bloco sem relógio, se algum caminho não diz quanto vale a saída, a única interpretação é "fica como estava". Nasce uma trava que ninguém pediu. Por isso a linha `proximo = estado;` vem primeiro.

**Um laço não repete no tempo.** Ele copia circuito: 8 voltas são 8 cópias.

## Passo a passo: do papel ao chip
1. Desenhe os estados e os registradores antes de escrever.
2. Separe o que calcula do que guarda.
3. Dê um valor a cada saída em todos os caminhos.
4. **Simule** antes de tudo, com as passagens proibidas também.
5. Sintetize e leia os avisos. "Trava inferida" quase sempre é defeito.
6. Confira o tempo: o caminho mais longo cabe no relógio?
7. Só então ligue um motor de verdade, com um jeito de desligar à mão.

## Para fazer hoje
Escreva a tabela de "porta fechada **e** cinto preso, **ou** motor desligado" com 8 bits. Que número dá?
