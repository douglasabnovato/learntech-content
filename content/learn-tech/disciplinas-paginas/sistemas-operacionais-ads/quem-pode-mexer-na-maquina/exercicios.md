# Quem pode mexer na máquina: exercícios resolvidos

O cenário é o computador com Linux da associação do bairro, usado pela secretaria, pelo curso de informática e pelo cadastro da feira.

## De que lado do balcão

### 1. Só o editor fechou
**Enunciado.** O editor de texto deu erro e fechou, mas o resto do computador continua funcionando. Em que modo ele rodava?

**Resolução.** Um erro em modo núcleo pode derrubar a máquina inteira. Aqui, o estrago ficou dentro de um programa.

**Resposta:** **em modo usuário: o erro ficou dentro dele**.

### 2. Somar e mostrar
**Enunciado.** Um programa soma dois números e depois mostra o resultado na tela. Qual dessas duas partes precisa de chamada de sistema?

**Resolução.** A conta é feita pelo processador, dentro do próprio programa. A tela é um aparelho, e aparelho fica do outro lado do balcão.

**Resposta:** **só mostrar o resultado; somar, não**.

### 3. A conta do administrador
**Enunciado.** A técnica entrou com a conta de administrador e abriu um editor de texto. Esse editor roda em modo núcleo?

**Resolução.** Administrador é uma conta com mais permissões. Os programas dela continuam pedindo no balcão.

**Resposta:** **não: roda em modo usuário, e o núcleo é que aceita quase tudo dele**.

## O que o núcleo responde

### 4. Onde fica a conferência
**Enunciado.** Um colega sugere que cada programa confira sozinho se a pessoa pode ler o arquivo. Por que isso não protege?

**Resolução.** Quem quer burlar a regra não precisa usar o programa bem-comportado: escreve outro.

**Resposta:** **porque basta outro programa, sem a conferência; ela tem de ficar no núcleo**.

### 5. O arquivo que não existe
**Enunciado.** Um programa pede para ler `ata.txt`, que ninguém gravou. O que o núcleo faz: cai, espera ou responde?

**Resolução.** Pedido errado é rotina, e o núcleo tem de estar preparado para ele.

**Resposta:** **responde com um erro, e tudo continua funcionando**.

### 6. Quantas leituras
**Enunciado.** Um arquivo tem 10.000 bytes, e o programa lê em blocos de 4.096. Quantas chamadas trazem dados?

**Resolução.** 4.096 + 4.096 = 8.192. Faltam 1.808, que pedem mais uma ida.

**Resposta:** **três: 4.096, 4.096 e 1.808 bytes**. Muitos programas fazem mais uma, que volta vazia e avisa que acabou.

## Quando algo quebra

### 7. A última mensagem
**Enunciado.** O programa escreveu “vai dividir” e caiu em seguida, mas a mensagem não está no arquivo de registro. Onde ela ficou?

**Resolução.** A biblioteca junta mensagens pequenas antes de ir ao balcão. O programa caiu antes dessa ida.

**Resposta:** **na área de espera do programa, que se perdeu com ele**.

### 8. O serviço de arquivos caiu
**Enunciado.** Num sistema de micronúcleo, o serviço de arquivos é um programa comum. Ele caiu. O que se espera do resto?

**Resolução.** O núcleo ficou de pé, porque o defeito aconteceu fora dele.

**Resposta:** **que o núcleo continue e o serviço possa ser religado**. Num monolítico, a mesma falha pode parar tudo.

### 9. O jogo contra trapaça
**Enunciado.** Um jogo pede para instalar um módulo no núcleo, contra trapaça. Que garantia se perde se esse módulo tiver um defeito?

**Resolução.** O módulo roda com os poderes do núcleo, e não com os de um programa comum.

**Resposta:** **a de que só o jogo cairia: o defeito pode parar a máquina ou abrir caminho a outros**.
