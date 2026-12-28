# Vetores: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. Uma imagem é um vetor
No navegador, um programa pode ler os pontos de uma imagem. Eles chegam num vetor só, de uma dimensão. Cada ponto ocupa quatro posições: vermelho, verde, azul e transparência. Os pontos vêm por linhas, do canto de cima à esquerda até o de baixo à direita.

Numa imagem com 100 pontos de largura, onde começa o ponto da linha 2, coluna 5, contando do zero? Antes dele há 2 linhas inteiras e mais 5 pontos: `(2 * 100 + 5) * 4`, que dá **820**.

A conta é nossa. É por contas assim que a posição começa no zero.

**Fontes:** [MDN, ImageData.data](https://developer.mozilla.org/en-US/docs/Web/API/ImageData/data) e [MDN, ImageData](https://developer.mozilla.org/en-US/docs/Web/API/ImageData)

## 2. Um som também
O som gravado é uma sequência de medidas, chamadas amostras. No navegador, cada canal de áudio é um vetor de números entre −1 e 1, e uma propriedade diz quantas amostras há por segundo.

Com isso, os laços deste capítulo viram ferramentas de áudio:
- multiplicar cada posição por 0.5 diminui o volume;
- achar o maior valor diz onde o som é mais forte;
- inverter o vetor toca o som de trás para a frente.

Os três exemplos são nossos.

**Fonte:** [MDN, AudioBuffer](https://developer.mozilla.org/en-US/docs/Web/API/AudioBuffer)

## 3. Passar do fim é uma falha famosa
A organização MITRE publica uma lista das 25 fraquezas de programa mais perigosas. Na de 2025, **escrever fora do limite** está em 5º lugar, e **ler fora do limite**, em 8º.

O programa que escreve fora estraga outros dados. O que lê fora pode mostrar o que devia ficar escondido.

É a cena "Passar do fim". Todo `for` que percorre um vetor merece a mesma pergunta: qual é a última posição que ele usa?

**Fonte:** [MITRE, CWE Top 25 de 2025](https://cwe.mitre.org/top25/archive/2025/2025_top25_list.html)
