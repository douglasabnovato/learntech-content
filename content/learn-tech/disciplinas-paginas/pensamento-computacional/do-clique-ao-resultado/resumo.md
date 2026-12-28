# Do clique ao resultado

Você toca numa foto, e ela abre. Entre o toque e a imagem, várias peças trabalham. Conhecer o caminho ajuda a responder perguntas do dia a dia: por que ficou lento? Por que perdi o texto? O que é esse tal de gigabyte?

Aqui fica só o caminho. As peças por dentro são assunto de [Arquitetura de Computadores](/disciplinas/arquitetura-de-computadores), e o sistema, de [Sistemas Operacionais](/disciplinas/sistemas-operacionais-ads).

**Para quem é.** Quem usa o computador todo dia e quer saber o que acontece por trás. Leia antes [Rápido e sem juízo](/disciplinas/pensamento-computacional/rapido-e-sem-juizo).

## A ideia central: quem faz o quê

| Peça | Papel | Numa cozinha, seria |
|---|---|---|
| programa | as instruções escritas por alguém | a receita |
| processador | executa as instruções, uma a uma | quem cozinha |
| memória (RAM) | guarda o que está em uso; apaga sem energia | a bancada |
| armazenamento (disco, SSD, cartão) | guarda o que fica; é mais lento | a despensa |
| sistema operacional | divide tudo entre os programas | quem coordena a cozinha |

**Bit** é um 0 ou um 1. **Byte** são 8 bits, e cabem 256 valores: de 0 a 255. Tudo o que o computador guarda vira isso: letra, som, foto.

| Unidade | Bytes | Para ter ideia |
|---|---|---|
| 1 KB | mil | uma página de texto simples tem uns 2 KB |
| 1 MB | um milhão | uma foto do celular tem alguns MB |
| 1 GB | um bilhão | centenas de fotos |
| 1 TB | um trilhão | centenas de milhares de fotos |

## Exemplo completo: abrir uma foto no celular
1. **O toque.** A tela informa ao sistema a posição do dedo.
2. **O sistema** descobre que ali está a galeria e entrega o toque a ela.
3. **A galeria** pede a foto ao sistema, que confere se ela tem permissão.
4. **O armazenamento** entrega o arquivo: digamos, 4 MB.
5. **A memória** recebe o arquivo.
6. **O processador** segue as instruções da galeria e transforma o arquivo em pontos coloridos.
7. **A tela** mostra os pontos.

**Uma conta que surpreende.** A foto tem 4.000 × 3.000 pontos, e cada ponto usa 3 bytes: um para o vermelho, um para o verde e um para o azul.

4.000 × 3.000 × 3 = 36.000.000 bytes, ou **36 MB** na memória.

O arquivo tinha 4 MB. Ele estava **comprimido**: guardava a imagem de um jeito mais curto, e o processador refez os pontos no passo 6. Por isso, abrir trinta fotos de uma vez pesa mais do que os arquivos sugerem.

## Outras palavras do caminho

| Palavra | O que é |
|---|---|
| código-fonte | o programa como a pessoa o escreveu |
| linguagem compilada | um programa traduz tudo antes, e entrega pronto para um tipo de processador |
| linguagem interpretada | outro programa lê e executa na hora; por isso ele precisa estar instalado |
| código aberto | o código-fonte vem junto, com uma licença que diz o que se pode fazer com ele |
| *boot* | ao ligar, um programa pequeno, gravado no aparelho, acorda as peças e chama o sistema |
| sistema de arquivos | a organização em pastas e nomes; sem ela, o disco é só uma fila enorme de bytes |
| microcontrolador | um computador inteiro num só chip, pequeno e barato, dentro do micro-ondas ou do carro |
| lei de Moore | a observação de que a quantidade de transistores num chip dobrava a cada dois anos, mais ou menos; não é lei da natureza |

Gravar num pen drive cheio não apaga o que já estava lá: o sistema de arquivos sabe que o lugar está ocupado e recusa. A exceção é gravar com o mesmo nome de um arquivo que já existe: aí o antigo pode ser substituído.

## Passo a passo: descobrir por que está lento
1. Está lento em tudo ou só num programa?
2. Abra o monitor do sistema e veja quem ocupa mais processador e memória.
3. Memória quase cheia? Salve o trabalho e feche o que não usa.
4. Armazenamento quase cheio? Leve arquivos para outro lugar, e confira a cópia antes de apagar.
5. Só um site está lento? Pode ser a rede: teste outro.
6. Mude uma coisa por vez, e veja se melhorou.

## Para fazer hoje
- [ ] Abri o monitor do sistema e vi qual programa usa mais memória.
