# Guardar cada versão: exercícios resolvidos

Duas perguntas guiam o capítulo: o que está em uso agora, e como voltar se der errado.

## Duas versões ao mesmo tempo

### 1. Só na nova
**Enunciado.** A oficina usa a versão 1, que tem um erro. A versão 2 está pela metade. Por que não consertar só na 2?

**Resolução.** O balcão ficaria com o erro até a 2 terminar. E a 2, pela metade, tem erros que ninguém conhece.

**Resposta:** **porque a 1 é a que está em uso**. Conserte a 1, entregue, e leve o conserto para a 2.

### 2. Esqueci da outra
**Enunciado.** Você consertou a versão 1 e esqueceu de levar o conserto para a 2. O que vai acontecer?

**Resolução.** A 2 foi separada antes do conserto, e ainda tem o erro.

**Resposta:** **o erro volta no dia em que a 2 for entregue**. Um teste para esse erro, levado para a 2, avisa antes.

## O número da versão

### 3. Um botão de outra cor
**Enunciado.** A versão em uso é a `1.4.2`. Você mudou a cor de um botão. Que número ela ganha?

**Resolução.** O último número é de conserto, e o do meio, de novidade.

**Resposta:** **`1.4.3`, se foi um conserto; `1.5.0`, se é uma novidade**. O que não pode é continuar `1.4.2`.

### 4. A função que saiu
**Enunciado.** A versão em uso é a `1.5.0`. Você tirou uma função que outros programas chamam. Que número vem agora?

**Resolução.** Quem usa vai precisar mudar algo do lado de lá.

**Resposta:** **`2.0.0`, porque quebra quem usa**. O primeiro número é o aviso para olhar antes de atualizar.

## Voltar atrás

### 5. Desfazer sem apagar
**Enunciado.** Uma mudança ruim já foi entregue, e outras pessoas já a baixaram. Por que usar `git revert`, e não apagar o commit?

**Resolução.** O `revert` cria um commit novo, que desfaz o antigo.

**Resposta:** **porque os outros já têm aquela história**. Assim, eles só recebem mais um passo, e o motivo fica escrito.

### 6. Mil mudanças
**Enunciado.** Há 1.000 mudanças entre a versão boa e a ruim. Testando sempre a do meio, quantos testes são precisos para achar a culpada?

**Resolução.** Cada teste corta a lista pela metade, e 2 elevado a 10 é 1.024.

**Resposta:** **uns 10 testes**. Vale a pena ter um teste que rode sozinho.

## Montar igual

### 7. Na minha máquina funciona
**Enunciado.** “Na minha máquina funciona.” O que falta guardar, além do código?

**Resolução.** A outra máquina pode ter outra versão da linguagem, das peças ou das opções.

**Resposta:** **o ambiente: as versões das ferramentas e as opções**. Se um computador limpo monta, a frase some.

### 8. Duas horas para montar
**Enunciado.** Montar e testar tudo leva duas horas. Dá para fazer isso a cada mudança?

**Resolução.** Nem todo teste precisa rodar toda vez.

**Resposta:** **rode os rápidos a cada mudança, e o conjunto inteiro à noite**. E meça para achar a parte mais lenta.

### 9. A senha no Git
**Enunciado.** A senha do banco foi parar no Git. Basta apagar o arquivo?

**Resolução.** O arquivo sai da versão de hoje, mas continua na história e nas cópias dos outros.

**Resposta:** **não: troque a senha primeiro**. Depois, tire do código e leia de um lugar protegido.
