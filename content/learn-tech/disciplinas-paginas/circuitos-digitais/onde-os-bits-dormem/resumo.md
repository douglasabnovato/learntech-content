# Onde os bits dormem

Desligue o computador. Parte dos bits some na hora. Outra parte continua lá daqui a anos. E há uma que some **mesmo ligada**, a cada poucos centésimos de segundo, e ninguém percebe, porque alguém a reescreve sem parar. São peças diferentes, e cada uma paga um preço.

**Antes de começar:** o decodificador, do [capítulo 3](/disciplinas/circuitos-digitais/uma-torneira-para-muitos-canos), e o flip-flop, do [capítulo 5](/disciplinas/circuitos-digitais/na-hora-certa). Para que serve cada nível de memória está em [Organização de Computadores, capítulo 6](/disciplinas/organizacao-de-computadores/o-mesmo-laco-mais-faltas).

## A ideia central: um quadriculado de células
Toda memória tem a mesma forma: um quadriculado. O endereço se divide em dois: um pedaço escolhe a **linha**, com um decodificador; o outro escolhe a **coluna**, com um mux. Um milhão de lugares pediria um decodificador de 1.048.576 saídas. Em quadrado, bastam um decodificador de linha e um mux de coluna, e para cada um `2**10` dá 1.024 fios. Na DRAM, linha e coluna chegam pelos **mesmos** pinos, uma depois da outra: metade dos pinos, e uma espera a mais.

O que muda é a **célula**: como ela guarda um bit?

| Tipo | A célula | Sem luz | Ler e gravar |
|---|---|---|---|
| **SRAM** | um par de portas em círculo | perde | rápido, sem cuidado |
| **DRAM** | um capacitor minúsculo: cheio ou vazio | perde | precisa ser **reavivada** |
| **ROM** | uma ligação feita na fábrica | guarda | só lê |
| **Flash** | carga presa num lugar isolado | guarda | grava por página, apaga por bloco |

A célula da DRAM usa [um transistor e um capacitor](https://en.wikipedia.org/wiki/Dynamic_random-access_memory). A da SRAM, de quatro a seis transistores. No mesmo espaço, cabe muito mais DRAM. Por isso a memória principal é DRAM, e a cache, SRAM.

## A memória que esquece
O capacitor vaza. Uma linha da DRAM precisa ser lida e regravada antes de perder a carga. O prazo comum é [64 milésimos de segundo](https://en.wikipedia.org/wiki/Memory_refresh), para 8.192 linhas: `64000/8192` dá 7,8 milionésimos entre uma linha e a seguinte.

Se cada vez ocupa 30 bilionésimos, `100*30/7812.5` dá 0,38% do tempo. Pouco, e para sempre.

Há outra surpresa: ler **esvazia** a célula. A linha inteira vai para uma fileira de amplificadores, e de lá volta. Quem pede outra coluna da **mesma** linha encontra tudo pronto. É mais um motivo para andar pelos dados em ordem.

## Exemplo completo: mudar um bit na Flash
Gravar na Flash só sabe levar **1 a 0**. Para voltar a 1, é preciso apagar o [bloco inteiro](https://en.wikipedia.org/wiki/Flash_memory), e apagado quer dizer tudo em 1. Um bloco de brinquedo tem 4 páginas de 8 bits:

| Operação | Página 0 |
|---|---|
| bloco apagado | `11111111` |
| gravar `11110000` | `11110000` |
| gravar `10100000` por cima | `10100000` |
| gravar `11110000` de novo | `10100000`: **não voltou** |
| apagar o bloco e gravar `11110000` | `11110000`, e as outras três páginas foram junto |

**Há dois tipos.** A **NOR** lê e grava palavra por palavra, e costuma guardar o programa de aparelhos pequenos. A **NAND** grava por página, é mais barata por bit, e está nos pendrives e SSDs. As duas apagam por bloco.

Por isso o pendrive não regrava no lugar. Ele escreve a versão nova em **outra** página, anota onde ficou e, mais tarde, limpa os blocos velhos. O bloco aguenta um número limitado de limpezas, de milhares a centenas de milhares. Um controlador as espalha, para nenhum bloco morrer cedo.

E apagar um arquivo num pendrive ou num SSD? A versão velha pode continuar numa página que ninguém aponta. Para dado sério, guarde **cifrado** desde o começo.

A [demonstração](/laboratorio/onde-os-bits-dormem) grava por cima, apaga o bloco, deixa a memória esquecer e junta chips.

## A ROM é um circuito
Uma ROM de 16 lugares com 7 bits é o placar do [capítulo 9](/disciplinas/circuitos-digitais/pecas-que-ja-vem-prontas): entra o algarismo, saem os riscos. **Memória e função são a mesma coisa.** Foi com isso que o [capítulo 8](/disciplinas/circuitos-digitais/descrever-em-vez-de-desenhar) fez as LUTs.

A família cresceu por etapas: a ROM, gravada na fábrica; a PROM, que se grava uma vez; a EPROM, que se apaga com luz ultravioleta; a EEPROM, que se apaga com eletricidade, byte a byte; e a Flash, que apaga em blocos e por isso ficou barata.

## Juntar chips
Há chips de 1 M × 8: um milhão de lugares, 8 bits cada. O projeto pede 4 M × 16.

- **Mais largo:** dois chips lado a lado, com o mesmo endereço, dão 16 bits.
- **Mais fundo:** quatro grupos desses, e só um responde por vez.

São 4 × 2 = 8 chips. O endereço ganha 2 fios, que vão a um decodificador, e ele liga um grupo. As saídas se juntam no mesmo barramento, com três estados.

## Passo a passo: escolher a memória
1. Precisa durar sem luz? Flash ou parecida.
2. Muda quantas vezes por dia? Multiplique pelos anos e compare com o limite de limpezas.
3. É pequena e tem de ser rápida? SRAM. Grande? DRAM.
4. Nunca muda? ROM, ou uma tabela no próprio chip.
5. Faça a conta dos chips: largura primeiro, depois a altura.
6. Se um bit errado custa caro, ponha a correção do [capítulo 2](/disciplinas/circuitos-digitais/o-bit-que-denuncia).

## Para fazer hoje
Procure quanto o seu SSD já gravou: o sistema costuma mostrar. Divida pelo tempo de uso e compare com o limite do fabricante.
