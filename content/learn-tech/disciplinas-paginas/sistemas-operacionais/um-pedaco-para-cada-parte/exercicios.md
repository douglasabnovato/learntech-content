# Um pedaço para cada parte: exercícios resolvidos

Nas contas em destaque, `*` é vezes, `/` é dividido por, `**` é elevado a, e o ponto faz o papel da vírgula. Use a tabela de segmentos do começo do capítulo.

## Traduzir

### 1. Posição zero
**Enunciado.** Ler dados, posição 0. Qual é o endereço na memória?

**Resolução.** A própria base do segmento de dados: **1200**.

### 2. A última posição
**Enunciado.** Ler dados, posição 299: que endereço dá? E a posição 300?

**Resolução.** `1200 + 299` dá **1499**. A 300 é erro: as posições vão de 0 a 299.

### 3. Gravar na pilha
**Enunciado.** Gravar na pilha, na posição 100: que endereço dá?

**Resolução.** Está dentro do limite, e pode gravar: `7000 + 100` dá **7100**.

## Crescer e dividir

### 4. A pilha cresce
**Enunciado.** A pilha precisa crescer de 500 para 600. O que o sistema confere?

**Resolução.** Se de 7500 a 7599 está **livre**. Se não, muda a pilha de lugar e troca só a base dela.

### 5. Vinte pessoas
**Enunciado.** Vinte pessoas usam um programa com 60 MB de código e 5 MB de dados. Quanto se poupa dividindo o código?

**Resolução.** Sem dividir, `20*65` dá 1.300. Dividindo, `60 + 20*5` dá 160. Poupam-se **1.140** MB.

### 6. Dividir os dados?
**Enunciado.** Dá para dividir os dados entre as vinte pessoas do mesmo jeito?

**Resolução.** Só os que ninguém muda. Senão, um altera o que é do outro, e volta a corrida do [capítulo 3](/disciplinas/sistemas-operacionais/um-mais-um-deu-um).

## Trocar e caber

### 7. Sai um, entra outro
**Enunciado.** Sai um programa de 300 MB, e entra um de 500, a 400 MB por segundo. Quanto tempo?

**Resolução.** Some o que sai e o que entra: `(300 + 500)/400` dá **2** segundos.

### 8. Se fossem páginas
**Enunciado.** Um programa de 300 não cabe, com 450 livres. Se a memória fosse em páginas, caberia?

**Resolução.** **Sim**: as páginas não precisam ficar juntas. Sobra só um pedaço da última.
