# Sem sinal no meio da mata: exercícios resolvidos

A tela lê do aparelho, e a rede trabalha por trás.

## Onde guardar

### 1. O tema escuro
**Enunciado.** A pessoa escolheu o tema escuro. Isso vai no banco, num arquivo ou em chave e valor?

**Resolução.** É um dado só, pequeno, sem busca e sem segredo.

**Resposta:** **em chave e valor**, que serve para poucas coisas pequenas.

### 2. As fotos no banco
**Enunciado.** Um colega quer guardar as fotos dentro do banco do aparelho. Qual é o problema?

**Resolução.** O banco cresce depressa, cada cópia demora, e ler a lista pode trazer fotos sem precisar.

**Resposta:** **guarde a foto em arquivo e só o nome dela no banco**. O caminho completo pode mudar numa atualização.

### 3. Todos os cadernos
**Enunciado.** O app leva as 9.000 anotações do grupo para todos os celulares. Cabe. Vale a pena?

**Resolução.** Pergunte o que a pessoa precisa fazer sem sinal.

**Resposta:** **no parque, bastam a lista de espécies e as anotações do mês**. O que não está no celular não se perde com ele.

## O dado que nasce no aparelho

### 4. Dois 58
**Enunciado.** Sem rede, dois celulares criam a anotação de número 58. O que acontece quando os dois enviam?

**Resolução.** São duas anotações diferentes com o mesmo número.

**Resposta:** **uma cobre a outra, ou o servidor recusa a segunda**. Um código sorteado e longo evita isso.

### 5. Conferir duas vezes
**Enunciado.** A tela já recusa quantidade zero. Por que o banco também tem a regra `CHECK (quantos > 0)`?

**Resolução.** A tela não é a única porta: há defeitos, versões antigas e importações.

**Resposta:** **porque o banco barra o que passar pela tela**. É a última conferência antes de gravar.

### 6. Os sabiás de maio
**Enunciado.** As datas estão guardadas como texto, no formato “2026-05-02T09:10:00Z”. Dá para buscar só maio comparando texto?

**Resolução.** O ano vem primeiro, depois o mês e o dia. Nessa ordem, comparar letra por letra é comparar datas.

**Resposta:** **dá: de `'2026-05-01'` até antes de `'2026-06-01'`**. Os limites são em UTC, e perto da meia-noite o dia daqui pode ser outro.

## O banco muda de versão

### 7. Quantos passos?
**Enunciado.** O app novo leva o banco até a versão 2, com um passo para cada versão. Quantos passos faz um celular na versão 1? E um na 0?

**Resolução.** Cada um faz só o que lhe falta, em ordem.

**Resposta:** **um passo na versão 1; dois na versão 0**.

### 8. Consertar o passo publicado
**Enunciado.** Um passo de atualização já publicado tinha um erro. Você o corrige no mesmo lugar?

**Resolução.** Quem já passou por ele não volta a fazê-lo.

**Resposta:** **não: crie um passo novo que conserte**. Assim, o conserto chega também a quem já fez o passo errado.

### 9. Apagou e perdeu
**Enunciado.** A pessoa desinstalou o app “para ver se melhorava” e perdeu as anotações. De quem é a falha?

**Resolução.** Em geral, os dados do app vão embora com ele. Ela não tinha como saber.

**Resposta:** **do desenho**. Ou os dados sobem quando há rede, ou o app avisa que eles só existem ali.
