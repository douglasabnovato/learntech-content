# Vinte questões nossas: exercícios resolvidos

Dez questões a mais, de uma a três de cada bloco, no formato aberto. Responda antes de abrir a solução.

## Lógica e português

### 1. O antivírus
**Enunciado.** Negue a frase “nenhum computador está sem antivírus”. Diga também o que ela afirma, em outras palavras.

**Resolução.** A frase diz que todos têm antivírus. Para derrubar, basta um sem.

**Resposta:** **“algum computador está sem antivírus”**. “Todos estão sem” é mais do que o necessário.

### 2. O portão aberto
**Enunciado.** “Se é feriado, o portão fica fechado.” Hoje o portão está fechado. Dá para concluir que é feriado?

**Resolução.** A frase diz o que acontece no feriado. Não diz que o portão só fecha no feriado: pode ser domingo.

**Resposta:** **não se conclui nada sobre o feriado**. Se o portão estivesse aberto, daí sim: não seria feriado.

### 3. Senhas de duas letras
**Enunciado.** Um código tem duas letras diferentes, tiradas de A, B, C, D, E e F, e a ordem importa. Quantos códigos existem?

**Resolução.** São 6 escolhas para a primeira e 5 para a segunda. 6 × 5 = 30.

**Resposta:** **30 códigos**. Se pudesse repetir, seriam 6 × 6 = 36.

### 4. Deve ou devem?
**Enunciado.** Corrija a frase: “Podem haver atrasos e fazem três dias que ninguém avisa”. Explique as duas mudanças.

**Resolução.** “Haver”, no sentido de existir, não vai para o plural, nem leva o auxiliar. “Fazer”, contando tempo, também não.

**Resposta:** **“Pode haver atrasos e faz três dias que ninguém avisa”**. “Podem existir atrasos” estaria certo.

## Computadores, redes e dados

### 5. Do hexadecimal ao binário
**Enunciado.** Escreva o número hexadecimal 3C em binário e em decimal.

**Resolução.** 3 é 0011 e C é 12, ou 1100. Em decimal: 3 × 16 + 12 = 60.

**Resposta:** **00111100 em binário, e 60 em decimal**. Cada símbolo do hexadecimal vira quatro bits.

### 6. Quem pode o quê?
**Enunciado.** No Linux, um arquivo tem permissão 754. O que podem fazer o dono, o grupo e os outros?

**Resolução.** 7 = 4 + 2 + 1. 5 = 4 + 1. 4 = 4. O 4 é ler, o 2 é gravar e o 1 é executar.

**Resposta:** **o dono pode tudo, o grupo lê e executa, e os outros só leem**. Ninguém além do dono grava.

### 7. Na mesma rede?
**Enunciado.** Os endereços 10.0.0.60 e 10.0.0.70 usam /26. Eles estão na mesma rede?

**Resolução.** As redes /26 andam de 64 em 64: a primeira vai do 0 ao 63, e a segunda, do 64 ao 127.

**Resposta:** **não: o 60 está na primeira, e o 70, na segunda**. Para conversar, precisam de um roteador.

### 8. A média das notas
**Enunciado.** Uma coluna de notas tem 6, 8, sem valor (`NULL`) e 10. Quanto dá `AVG(nota)`? E se a nota que falta devesse contar como zero?

**Resolução.** O `AVG` pula o `NULL`: (6 + 8 + 10) ÷ 3 = 24 ÷ 3 = 8. Com zero: 24 ÷ 4 = 6.

**Resposta:** **8 na conta do banco, e 6 com zero no lugar da que falta**. Decida o que a falta quer dizer antes de calcular.

## Segurança e testes

### 9. Para o Paulo ler
**Enunciado.** A Rita quer mandar um arquivo que só o Paulo consiga abrir. Com que chave ela fecha o arquivo?

**Resolução.** Fechar para alguém é o contrário de assinar. O Paulo abre com a chave que só ele tem.

**Resposta:** **com a chave pública do Paulo**. Ele abre com a privada dele. Para assinar, ela usaria a privada dela.

### 10. O campo da bagagem
**Enunciado.** Um campo aceita malas de 5 a 23 quilos, só em números inteiros. Que quatro valores testar primeiro?

**Resolução.** O erro costuma estar na borda: o último que entra e o primeiro que fica de fora, dos dois lados.

**Resposta:** **4, 5, 23 e 24**. O 4 e o 24 devem ser recusados.
