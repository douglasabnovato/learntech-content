# Como se monta um sistema: exercícios resolvidos

Nas contas em destaque, `*` é vezes, `/` é dividido por, `**` é elevado a, e o ponto faz o papel da vírgula.

## Médias e prazos

### 1. Os curtos primeiro
**Enunciado.** Três trabalhos de 2, 4 e 6 minutos, em lote, nessa ordem. Qual é a média de término?

**Resolução.** Terminam em 2, 6 e 12: `(2 + 6 + 12)/3` dá **6,6667**.

### 2. Os longos primeiro
**Enunciado.** E na ordem contrária, 6, 4 e 2 minutos, qual é a média de término?

**Resolução.** Terminam em 6, 10 e 12: `(6 + 10 + 12)/3` dá **9,3333**. Os curtos primeiro melhoram a média.

### 3. Cabe?
**Enunciado.** Duas tarefas: 3 ms a cada 6 e 4 ms a cada 7. Cabem no processador?

**Resolução.** `3/6 + 4/7` dá 1,0714. **Não**, em ordem nenhuma.

## Por dentro

### 4. Três serviços
**Enunciado.** O pedido passa por três serviços no núcleo mínimo. Quantas trocas de modo?

**Resolução.** `2*3*2` dá **12**: 6 mensagens, com 2 trocas cada.

### 5. Dez em média
**Enunciado.** "O nosso sistema é de tempo real: responde em 10 ms em média." O que falta?

**Resolução.** O **pior caso**. A média não diz nada do dia em que levou 200.

### 6. Uma falha por mês
**Enunciado.** Um programa do aparelho falha uma vez por mês. O que muda com cada desenho?

**Resolução.** Num bloco só, a máquina reinicia uma vez por mês. No núcleo mínimo, um serviço para por instantes.

## Que sistema é este?

### 7. O elevador
**Enunciado.** O elevador de um prédio usa que tipo de sistema?

**Resolução.** **Embarcado**, com uma parte de **tempo real**: a porta e o freio.

### 8. O núcleo do celular
**Enunciado.** O Android usa o Linux, um núcleo num bloco só. Por quê, se ele é mais frágil?

**Resolução.** Pelo custo das trocas e por haver muito código pronto. O estrago é reduzido de outros jeitos: conferência antes de publicar, partes isoladas e permissão por aplicativo.
