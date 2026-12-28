# Guardar cada versão: exercícios resolvidos

Duas perguntas guiam o capítulo: o que está em uso agora, e como voltar se der errado.

## O que está em uso

### 1. Três pastas parecidas
**Enunciado.** No computador há `agenda`, `agenda-nova` e `agenda-nova-agora-vai`. Ninguém sabe qual está no balcão. O que faltou fazer no dia da entrega?

**Resolução.** Nome de pasta muda, e "nova" envelhece. A entrega precisa de uma marca que não mude.

**Resposta:** **marcar a entrega com um número**, com `git tag v1.0.0`, e mostrar esse número na tela da agenda.

### 2. Piorou depois do conserto
**Enunciado.** A entrega de sexta corrigiu a conta, mas a agenda agora leva um minuto para abrir. Voltar à entrega de quinta resolve?

**Resolução.** A de quinta abre depressa, e tem a conta errada. Voltar troca um problema pelo outro.

**Resposta:** **resolve a demora e traz a conta errada de volta**. Se voltar, avise o balcão para conferir a conta à mão até a próxima entrega.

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
