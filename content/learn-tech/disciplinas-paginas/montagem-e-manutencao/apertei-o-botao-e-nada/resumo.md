# Apertei o botão e nada

O computador não liga. Trocar peça por peça até funcionar é caro e, às vezes, estraga a boa. Há um caminho melhor: entre o botão e a área de trabalho existe uma **ordem**. Descubra até onde ela foi.

**Antes de começar:** nada.

## A ideia central: até onde chegou?
| Etapa | O que acontece | Sinal de que passou |
|---|---|---|
| 1. Energia | a fonte alimenta a placa-mãe | luz e ventoinha |
| 2. Teste inicial | a placa procura processador, memória e vídeo | uma imagem, ou bipes que dizem o que falta |
| 3. Procura do sistema | o programa gravado na placa (UEFI; antes, BIOS) escolhe o disco | sai o logotipo da marca |
| 4. Carregar | o sistema vai do disco para a memória | o desenho do Windows ou do Linux |
| 5. Entrar | programas de início e a sua conta | a área de trabalho |

Se parou na 3, a fonte e a memória provavelmente estão boas. **Cada etapa que passou inocenta as de trás.**

## O mapa da placa-mãe
A placa-mãe liga tudo. Para saber o que cada peça faz, veja [O que há dentro da caixa](/disciplinas/arquitetura-de-computadores/o-que-ha-dentro-da-caixa). Procure nela:

- **o encaixe do processador**, embaixo da maior ventoinha;
- **os pentes de memória**, em encaixes compridos com travas nas pontas;
- **os encaixes de expansão** (PCI Express), para placa de vídeo e outras;
- **o disco:** um cabo SATA ou uma plaquinha deitada, o M.2;
- **os conectores da fonte:** um grande para a placa e um menor, perto do processador. **Os dois** são necessários;
- **a bateria redonda**, que guarda a hora e os ajustes.

## Exemplo completo: gira, mas a tela fica preta
**1. Até onde foi?** A ventoinha gira: a etapa 1 passou. Não há imagem: parou na 2.

**2. O mais simples primeiro.** O monitor está ligado? O cabo está na placa de vídeo, e não na saída da placa-mãe? Isso resolve muitos casos.

**3. Desligue da tomada.** Aperte o botão de ligar por alguns segundos para gastar a carga que sobrou. Encoste numa parte de metal do gabinete para descarregar a eletricidade do corpo.

**4. Deixe o mínimo.** Placa, processador, um pente de memória e vídeo. Tire o resto. Ligou? O problema está no que saiu.

**5. Volte uma peça por vez.** Ligou com a primeira, ligou com a segunda, parou com a terceira: achou.

**6. Anote.** "Pente 2 com defeito no encaixe A e no B; pente 1 funciona nos dois." Testar a peça em **dois** encaixes separa peça ruim de encaixe ruim.

> **Não abra a fonte.** Ela guarda carga perigosa mesmo fora da tomada. Fonte ruim se troca.

## Uma mudança por vez
Se você troca a memória **e** o cabo, e funciona, não sabe qual era. Pior: guarda as duas peças como ruins.

Com muitas peças iguais, divida ao meio. Oito pentes e um ruim: teste quatro. Falhou? Está entre eles. Teste dois. Depois, um. São **3** testes. Um por um, podiam ser 7.

## Passo a passo
1. Pergunte o que mudou. Queda, chuva, peça nova, atualização?
2. Ache a etapa em que parou.
3. Confira cabos e encaixes, com tudo desligado.
4. Deixe o mínimo e volte uma peça por vez.
5. Anote cada teste e o resultado, até os que não deram nada.
6. **Antes** de reinstalar o sistema, copie os arquivos da pessoa.

## Para fazer hoje
Olhe o seu computador ligar e conte as cinco etapas. Quanto tempo leva cada uma?
