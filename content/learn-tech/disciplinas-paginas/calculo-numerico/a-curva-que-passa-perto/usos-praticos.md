# A curva que passa perto: usos práticos

A fonte foi lida em 29/12/2026.

## 1. A linha de tendência que não aparece
A Microsoft lista seis tipos de linha de tendência para gráficos, da reta à média móvel. Dois deles, a exponencial e a de potência, não funcionam se houver um zero ou um negativo nos dados.

A razão é uma dedução nossa, e está neste capítulo: os dois ajustes saem de uma reta depois de tirar o **logaritmo** de y, e, na de potência, também o de x. E não existe logaritmo real de zero nem de negativo. O texto diz também que a linha é mais confiável com o R² perto de 1. Cuidado: num polinômio, mais grau nunca abaixa o R², mesmo quando só desenha o barulho.

**Fonte:** ajuda da Microsoft, [linhas de tendência](https://support.microsoft.com/en-us/office/choosing-the-best-trendline-for-your-data-1bb3c9e7-0280-45b5-9ab0-d0c93161daa8), em inglês.

## 2. A balança que sempre mente igual
**Exemplo nosso.** Uma balança foi testada com pesos de 0, 10 e 20 quilos. Marcou 1, 11 e 22. Não é preciso comprar outra: ela erra com regra.

Ajuste a reta que leva do marcado ao certo: certo = 0,952 × marcado − 0,785. Quando ela marcar 15, são perto de **13,5** quilos. Isso é calibrar. Vale entre 1 e 22, que foi o trecho testado.

## 3. Um dedo a mais no teclado
**Exemplo nosso.** Vendas de cinco dias: 10, 12, 14, 16 e 38. A reta de mínimos quadrados sobe 6 por dia, e prevê 36 para o sexto.

O 38 era 18, digitado errado. Com o número certo, a reta sobe 2 por dia e prevê 20. Um ponto só triplicou a inclinação, porque o erro entra ao **quadrado**. Desenhe antes de ajustar. O olho acha isso em um segundo.

