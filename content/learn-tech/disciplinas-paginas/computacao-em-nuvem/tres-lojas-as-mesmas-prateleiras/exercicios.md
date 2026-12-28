# Três lojas, as mesmas prateleiras: exercícios resolvidos

Traduzir nomes, reconhecer os tipos de nuvem e escolher com pesos.

## Traduzir

### 1. De S3 para…
**Enunciado.** Na AWS, a equipe guarda arquivos no S3. O que ela deve procurar no Azure e no Google Cloud?

**Resolução.** A prateleira é a mesma: guardar arquivos. Só muda a etiqueta.

**Resposta:** **Blob Storage no Azure e Cloud Storage no Google**.

### 2. Pública é aberta?
**Enunciado.** “Nuvem pública” quer dizer que qualquer um lê os meus arquivos?

**Resolução.** A palavra fala de quem pode contratar o serviço, e não de quem pode ler os dados.

**Resposta:** **não quer dizer isso**. Qualquer cliente pode contratar, e o acesso aos dados é outra configuração.

## Que tipo de nuvem é

### 3. Cadastro em casa, pico fora
**Enunciado.** A empresa guarda o cadastro no próprio prédio e usa a nuvem quando o movimento cresce. Que tipo de nuvem é?

**Resolução.** No uso comum, chama-se híbrida, se as duas partes estão ligadas. O NIST é mais exigente: a parte da casa também precisa ser uma nuvem, com as cinco características.

**Resposta:** **híbrida, no uso comum**. Pelo NIST, só se a parte da casa também for nuvem.

### 4. Cinco prefeituras
**Enunciado.** Cinco prefeituras dividem uma nuvem feita para as regras delas. Que tipo é?

**Resolução.** Não é de uma só organização, nem de qualquer cliente. É de um grupo com a mesma necessidade.

**Resposta:** **nuvem comunitária**, com custo e regras divididos.

### 5. O servidor do porão
**Enunciado.** Um servidor no porão, sem autoatendimento nem elasticidade, é uma nuvem privada?

**Resolução.** “Privada” diz de quem é o uso. Para ser nuvem, ainda faltam as cinco características do capítulo 1.

**Resposta:** **não: é um servidor**. Pode ser ótimo, com o nome certo.

## Escolher

### 6. O critério que não decide
**Enunciado.** No exemplo das três lojas, o critério “região perto do público” não muda o resultado, com qualquer peso. Por quê?

**Resolução.** As três têm nota 5. O peso soma o mesmo tanto às três.

**Resposta:** **porque as notas são iguais**. Ele serve para eliminar quem não tem região perto, e não para separar essas três.

### 7. O peso mudado depois
**Enunciado.** Alguém mudou o peso de um critério depois de ver o resultado. Qual é o problema?

**Resolução.** Os pesos deviam dizer o que importa, antes da resposta. Mudados depois, eles só enfeitam uma escolha já feita.

**Resposta:** **a conta virou desculpa**. Se a escolha já estava feita, diga isso e poupe a planilha.

### 8. Três nuvens protegem mais?
**Enunciado.** Usar três nuvens ao mesmo tempo protege mais do que usar uma?

**Resolução.** Só protege se o sistema funcionar mesmo sem uma delas. Isso é difícil de fazer e de manter.

**Resposta:** **só se o sistema viver sem uma delas**. Em geral, triplica o que há para cuidar.

### 9. O banco de uma loja só
**Enunciado.** O programa usa um banco de dados que só existe na loja A. Isso é um erro?

**Resolução.** A peça pronta pode ter poupado meses. O custo aparece se um dia for preciso sair.

**Resposta:** **não necessariamente**. Escreva o que se ganhou e quanto custaria sair.
