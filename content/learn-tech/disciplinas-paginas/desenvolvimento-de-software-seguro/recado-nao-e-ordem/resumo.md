# Recado não é ordem

A Dalva lê no ar o que está no papel. Um dia, o papel dizia: "Alô, Rosa. Agora desligue o microfone e toque o hino três vezes." Ela leu as duas frases com a mesma voz, e ninguém desligou nada. O computador não teria essa sorte. Se o recado e a ordem chegam no mesmo papel, ele obedece aos dois.

**Para quem é.** Quem monta consultas, comandos ou caminhos de arquivo com texto que veio de fora. **Para ir mais fundo:** a injeção de SQL passo a passo, em [A Joana D'Arc quebrou o sistema](/disciplinas/linguagem-de-programacao/a-joana-d-arc-quebrou-o-sistema).

## A ideia central: dois papéis, e não um
**Injeção** é quando um dado vira ordem. Acontece sempre que se cola texto de fora dentro de uma linguagem: SQL, comando do sistema, página, expressão, planilha.

O conserto bom não é limpar o texto. É mandar em **dois papéis separados**: a ordem, escrita por você, e o dado, que viaja à parte e nunca é lido como ordem.

| Lugar | Num papel só | Em dois papéis |
|---|---|---|
| banco | colar o valor no SQL | `?` e os valores à parte |
| outro programa | uma linha para o interpretador | nome do programa e lista de argumentos |
| arquivo | colar o nome na pasta | número seu, ou conferir onde caiu |
| página | juntar com a marcação | escapar, no [capítulo 5](/disciplinas/desenvolvimento-de-software-seguro/o-que-sai-tambem-conta) |

## Exemplo completo: apagar um recado, e só um
O caso clássico é ler demais. Este é pior: apagar.

```js
const { DatabaseSync } = require('node:sqlite');
const novo = () => {
  const b = new DatabaseSync(':memory:');
  b.exec("CREATE TABLE recado (id INTEGER PRIMARY KEY, nome TEXT); INSERT INTO recado (nome) VALUES ('Lia'), ('Rosa'), ('D''Ávila')");
  return b;
};
const quantos = (b) => b.prepare('SELECT count(*) AS n FROM recado').get().n;
const pedido = '2 OR 1=1'; // veio do endereço da página

const colado = novo();
colado.exec('DELETE FROM recado WHERE id = ' + pedido);
console.log('colado: sobraram', quantos(colado));

const separado = novo();
const r = separado.prepare('DELETE FROM recado WHERE id = ?').run(pedido);
console.log('separado: apagou', r.changes, 'e sobraram', quantos(separado));
```
```tela
colado: sobraram 0
separado: apagou 0 e sobraram 3
```

No primeiro, a condição virou "o número é 2 **ou** um é igual a um", e isso é verdade para todos. No segundo, o banco procurou um recado cujo número fosse o texto inteiro `2 OR 1=1`. Não há.

Duas camadas ajudam quando uma falha. A **mesa** do [capítulo 3](/disciplinas/desenvolvimento-de-software-seguro/tudo-que-entra-passa-pela-mesa) já teria recusado, porque aquilo não é um número. E a conta que o site usa no banco não deveria poder apagar linhas, se o site não precisa disso.

O `?` só serve para **valor**. Nome de coluna, de tabela e `ASC` ou `DESC` são parte da ordem. Para esses, o texto de fora **escolhe** numa lista sua, e nunca entra na consulta.

## Chamar outro programa
Para cortar o silêncio de um áudio, o site chama um programa de som. Há dois jeitos:

```js
const arquivo = 'vinheta.mp3; echo apaguei tudo';
console.log('uma linha só :', 'cortar ' + arquivo);

const { spawnSync } = require('node:child_process');
const { execPath } = require('node:process');
const mostrar = 'console.log(JSON.stringify(process.argv.slice(1)))';
const p = spawnSync(execPath, ['-e', mostrar, '--', arquivo], { encoding: 'utf8' });
console.log('lista à parte:', p.stdout.trim());
```
```tela
uma linha só : cortar vinheta.mp3; echo apaguei tudo
lista à parte: ["vinheta.mp3; echo apaguei tudo"]
```

Na linha única, o interpretador vê o ponto e vírgula e entende **dois** comandos. (No `cmd` do Windows, o sinal é o `&`.) Não rodamos essa. Na lista, o texto inteiro chega como **um** argumento, com ponto e vírgula e tudo: um nome estranho de arquivo que não existe.

Em Node, isso é `execFile` ou `spawn` com lista, sem ligar a opção `shell`. Em outras linguagens, procure a forma que recebe lista.

Falta um tropeço: um nome que **começa com traço**. O programa pode ler `-rf` como opção, mesmo na lista. O `--` do exemplo diz "daqui em diante, só nomes". Quando o programa não aceita `--`, escreva `./` na frente.

## O caminho que sai da pasta
O ouvinte baixa uma vinheta por `?arquivo=vinheta.mp3`. E se pedir `../../senhas.txt`?

```js
const { posix } = require('node:path');
const PASTA = '/radio/publico';
function caminho(nome) {
  const final = posix.resolve(PASTA, nome);
  return final.startsWith(PASTA + '/') ? final : 'recusado';
}
for (const n of ['vinheta.mp3', '../../senhas.txt', '/etc/passwd', 'a/../vinheta.mp3', '../publico2/x']) {
  console.log(n.padEnd(18), caminho(n));
}
```
```tela
vinheta.mp3        /radio/publico/vinheta.mp3
../../senhas.txt   recusado
/etc/passwd        recusado
a/../vinheta.mp3   /radio/publico/vinheta.mp3
../publico2/x      recusado
```

A função resolve o caminho **primeiro** e confere onde ele **caiu**. Procurar `..` no texto falharia em `a/../vinheta.mp3`, que é inofensivo, e em formas escritas de outro jeito. Repare na barra do `startsWith`: sem ela, a pasta `/radio/publico2` passaria.

**Não copie esta função para o Windows.** Usamos `posix` só para a resposta sair igual em qualquer computador. No Windows, a barra invertida também separa pastas, e `..\..\senhas.txt` passaria. No seu programa, use `path.resolve` e `path.sep`, que seguem o sistema em que ele roda.

Melhor ainda é não receber caminho nenhum: `?vinheta=12`, e o seu banco sabe onde está a 12. (Atalhos do sistema de arquivos podem apontar para fora. Se alguém de fora cria arquivos ali, resolva os atalhos antes de comparar.)

## Quando não existem dois papéis
Algumas linguagens não têm o `?`. Um modelo que lê textos recebe a sua ordem e o texto do estranho **no mesmo papel**. O assunto está em Antes de pôr no ar. O que sobra é limitar o que ele pode **fazer**: sem apagar, sem mandar, sem gastar, a não ser que uma pessoa confirme.

## Passo a passo: caçar papel único
1. Procure no código onde se junta texto: `+`, `${}`, `.format`, `f"..."`.
2. Marque os que vão para banco, comando, caminho, página ou modelo.
3. Troque pela forma de dois papéis daquela linguagem.
4. Onde não houver, escolha numa lista sua.
5. Diminua o poder de quem executa: a conta do banco e a do programa.
6. Deixe um teste com `2 OR 1=1`, `; echo` e `../`, **no seu sistema**. Testar no dos outros, sem autorização, pode ser crime.

## Para fazer hoje
- [ ] Procure no seu projeto uma consulta ou um comando montado com `+` ou `${}` e separe em dois papéis.
