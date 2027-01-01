# Achei um arquivo .log estranho: e agora?

**O que é.** Como ler um arquivo de registro que apareceu no computador, contar os erros sem rolar a tela e decidir se dá para apagar.

**Para quem.** Quem achou um arquivo que não criou, e quem escreve programas e quer registros úteis.

**O que foi lido.** O começo de um registro real, deixado por um programa que carrega um modelo e reserva memória. Não havia erro naquele trecho. Os registros daqui são inventados, e os comandos e os exercícios são nossos.

**De qual site é.** Este texto é do [Tools](https://douglasabnovato.github.io/tools), o site de ferramentas do LearnTech, e mora aqui na Biblioteca.

## A ideia central: leia como detetive
Programas anotam o que fazem em arquivos de registro, os *logs*. Achar um com nome desconhecido não prova que há vírus nem defeito. Antes de se assustar ou apagar, responda a quatro perguntas:

1. **Quem escreveu?** Procure o nome do programa nas linhas e no nome do arquivo.
2. **Quando?** Compare a data do arquivo com o que você fazia.
3. **Que nível?** Palavras comuns: `ERROR`, `WARN`, `INFO`, `DEBUG`. Alguns programas usam escalas próprias, então `HIGH` pode ser só um tipo de mensagem.
4. **Deu certo?** Procure `ok`, `fail`, `error` perto do fim.

Veja duas linhas:

```text
HIGH : Audio: model load ok, size = 2048   :audio.c :48
HIGH : Audio: heap alloc ok, size = 1024   :memory.c :86
```

- `Audio` é o componente.
- `model load ok`: carregou um modelo, sem erro.
- `heap alloc ok, size = 1024`: reservou memória. Pelo costume, 1.024 bytes; a linha não diz a unidade.
- `memory.c :86`: o ponto do código que escreveu a linha.

Conclusão: um programa de áudio iniciou, e estas linhas não mostram erro.

## Exemplo completo: a manhã de uma loja
O arquivo `loja.log` tem nove linhas. Um de verdade pode ter milhares:

```text
08:00:01 INFO loja iniciada
08:00:02 WARN cache vazio, vou criar
08:03:10 ERROR pedido=381 pagamento recusado: tempo esgotado
08:03:12 INFO pedido=381 nova tentativa
08:03:15 INFO pedido=381 pagamento aprovado
08:10:44 ERROR pedido=390 pagamento recusado: tempo esgotado
08:10:46 INFO pedido=390 nova tentativa
08:10:49 ERROR pedido=390 pagamento recusado: tempo esgotado
08:15:00 INFO resumo: 0 errors no estoque
```

**Conte em vez de rolar a tela.** No terminal do Linux, do Mac ou no Git Bash:

```bash
grep -ciE 'error|fail' loja.log
grep -iE 'error|fail' loja.log | head
```

O primeiro comando conta as linhas suspeitas: **4**. O segundo mostra as dez primeiras. Aí aparece a surpresa: uma delas é o resumo, que diz "0 errors". **Contar não basta: olhe.**

Para contar só o nível `ERROR`, procure a palavra inteira, com maiúsculas:

```bash
grep -cw 'ERROR' loja.log
```

Agora são **3**. No PowerShell, o mesmo pedido é este:

```powershell
(Select-String -Path loja.log -Pattern '\bERROR\b' -CaseSensitive).Count
```

**Siga um pedido.** O código do pedido costura a história:

```bash
grep -w 'pedido=390' loja.log
```

São três linhas: recusou, tentou de novo, recusou. O 381 acabou aprovado; **o 390, não**. É este que alguém precisa olhar.

## Posso apagar?
O programa pode criar outro. Feche-o, guarde uma cópia por uns dias e só então decida. Se o arquivo cresce sem parar, o problema está no programa, e apagar só esconde.

## Antes de colar um log na internet
Troque nomes, e-mails, endereços, caminhos com o seu usuário, códigos de acesso e chaves. Cole só o trecho do erro.

## Se o log é do seu programa
Escreva quando, em que nível, o que aconteceu e um código para seguir o pedido. **Nunca** senha, cartão ou documento:

```js
const PERMITIDOS = ['pedido', 'etapa', 'tempoMs'];

function registrar(nivel, mensagem, dados = {}, agora = new Date()) {
  const limpos = Object.fromEntries(Object.entries(dados).filter(([nome, valor]) => PERMITIDOS.includes(nome) && typeof valor !== 'object'));
  return JSON.stringify({ quando: agora.toISOString(), nivel, mensagem, dados: limpos });
}
```

A lista diz o que **pode** entrar. O que ninguém previu fica de fora. Um objeto inteiro também, mesmo com um nome da lista: ele poderia trazer uma senha dentro.

## Exercícios resolvidos
### 1. Uma linha diz `LEVEL 3 : Net: connect ok`. É grave?

<details>
<summary>Resposta do exercício 1</summary>

Não dá para saber pelo número: cada programa escolhe a sua escala. Mas `connect ok` diz que a conexão deu certo. Procure a escala na documentação do programa antes de concluir.

</details>

### 2. Por que o `grep -ciE 'error|fail'` contou 4, se a loja teve 3 recusas?

<details>
<summary>Resposta do exercício 2</summary>

O `i` ignora maiúsculas, e `error` também está dentro de "**errors**", na linha do resumo. É um falso alarme. O `-w` pede a palavra inteira, e sem o `i` só vale `ERROR`.

</details>

### 3. Quantos erros teve cada pedido?

<details>
<summary>Resposta do exercício 3</summary>

Pegue as linhas de erro, corte a terceira coluna, ponha em ordem e conte as repetidas:

```bash
grep -w 'ERROR' loja.log | cut -d ' ' -f 3 | sort | uniq -c
```

**1** do `pedido=381` e **2** do `pedido=390`. O `sort` é preciso, porque o `uniq` só junta linhas vizinhas.

</details>

### 4. Quanto tempo o pedido 390 levou, da primeira recusa à segunda?

<details>
<summary>Resposta do exercício 4</summary>

De 08:10:44 a 08:10:49 são **5 segundos**. No 381, da recusa à aprovação, também foram 5. Com dois casos não dá para dizer mais que isso.

</details>

### 5. O log não tem nenhum `ERROR`. O programa está bem?

<details>
<summary>Resposta do exercício 5</summary>

**Não se sabe.** Ele pode ter parado antes de escrever, ou não registrar aquele erro. Veja a hora da última linha: se o programa devia estar rodando e o registro parou há uma hora, isso já é uma pista.

</details>

### 6. Um arquivo cresce 2 MB por hora. Quanto ocupa em 30 dias?

<details>
<summary>Resposta do exercício 6</summary>

2 × 24 × 30 = **1.440 MB**, perto de 1,4 GB. Programas bem cuidados trocam de arquivo todo dia e apagam os antigos. Chama-se *rotação*.

</details>

### 7. O que esconder nesta linha antes de pedir ajuda num fórum? `ERROR C:\Users\maria\loja: falha ao avisar maria@example.com, token=abc123`

<details>
<summary>Resposta do exercício 7</summary>

O usuário no caminho, o e-mail e o código de acesso: `ERROR C:\Users\[usuário]\loja: falha ao avisar [e-mail], token=[oculto]`. Se um código de acesso verdadeiro já foi publicado, apagar a mensagem não basta: **troque o código**.

</details>

### 8. O que `registrar` escreve se alguém passar `{ pedido: 390, senha: 'x' }`?

<details>
<summary>Resposta do exercício 8</summary>

Só o pedido: `"dados":{"pedido":390}`. A senha não está na lista, e some. Mas a função não lê o texto da **mensagem**: quem escrever a senha ali ainda a publica.

</details>

### 9. Por que uma lista do que pode, e não do que não pode?

<details>
<summary>Resposta do exercício 9</summary>

Porque a lista do que não pode sempre esquece alguém: `senha` está lá, mas vem um `senhaNova`, ou uma senha dentro de outro objeto. Na lista do que pode, o esquecido fica de fora. O pior que acontece é faltar um dado útil.

</details>

### 10. `console.log('deu erro')`. O que falta?

<details>
<summary>Resposta do exercício 10</summary>

Onde, em qual pedido, e o que o programa tentava fazer. Por exemplo: `registrar('ERROR', 'pagamento recusado: tempo esgotado', { pedido: 390, etapa: 'pagamento' })`. Quem lê às três da manhã precisa saber por onde começar.

</details>

## Para fazer hoje
- [ ] Abri um log meu e respondi às quatro perguntas.
- [ ] Contei os erros com um comando, e olhei as linhas contadas.
- [ ] Conferi que o meu programa não registra senha.
