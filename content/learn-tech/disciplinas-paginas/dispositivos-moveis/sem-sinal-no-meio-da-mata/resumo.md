# Sem sinal no meio da mata

No fundo do parque não há antena. O app do Téo abria, girava um círculo e dizia "tente novamente". A Iara tentou, tentou, e pegou o caderno. Os pássaros não esperaram a internet. "O app só funciona onde não tem pássaro", resumiu a Dona Lina.

**Para quem é.** Quem quer um app que trabalhe sem rede.

## A ideia central: a tela lê do aparelho
No primeiro desenho, a tela pedia ao servidor. No segundo, ela lê **sempre** do que está no aparelho. A rede trabalha por trás, trazendo e levando.

- Sem sinal, a tela funciona igual.
- Com sinal, ela só fica mais nova.
- Ninguém espera um círculo girando para anotar um sabiá.

O nome disso é *offline-first*, "sem rede primeiro". Não quer dizer guardar **tudo**. Quer dizer guardar o que a pessoa precisa **naquele lugar**.

## Onde guardar
| Lugar | Para | Exemplo | Não serve para |
|---|---|---|---|
| **chave e valor** (`AsyncStorage`) | poucas coisas pequenas | tema escuro, última saída | senha; milhares de itens |
| **banco no aparelho** (SQLite) | muitos itens, buscas, relações | as 9.000 anotações | arquivos grandes |
| **arquivo** | fotos e áudio | a foto do tucano | dados para buscar |
| **cofre do sistema** | segredos pequenos | o código da sessão | qualquer coisa grande |

O cofre é assunto do [capítulo 8](/disciplinas/dispositivos-moveis/o-segredo-nao-mora-no-aplicativo). A foto fica em arquivo, e o banco guarda só o **nome** do arquivo. O caminho completo pode mudar numa atualização.

## Exemplo completo: anotar, buscar, contar
O SQLite do aparelho é o mesmo que roda aqui no Node:

```js
const { DatabaseSync } = require('node:sqlite');
const b = new DatabaseSync(':memory:');
b.exec(`CREATE TABLE anotacao (
  id TEXT PRIMARY KEY, especie TEXT NOT NULL, quantos INTEGER NOT NULL CHECK (quantos > 0),
  quando TEXT NOT NULL, enviada INTEGER NOT NULL DEFAULT 0)`);
const guardar = b.prepare('INSERT INTO anotacao (id, especie, quantos, quando) VALUES (?, ?, ?, ?)');
guardar.run('c1-1', 'sabiá', 3, '2026-05-02T09:10:00Z');
guardar.run('c1-2', 'tucano', 1, '2026-05-02T09:25:00Z');
guardar.run('c1-3', 'sabiá', 2, '2026-05-09T09:05:00Z');

const porEspecie = b.prepare('SELECT especie, SUM(quantos) AS total FROM anotacao GROUP BY especie ORDER BY total DESC').all();
console.log(porEspecie.map((l) => `${l.especie}: ${l.total}`));
console.log('para enviar:', b.prepare('SELECT COUNT(*) AS n FROM anotacao WHERE enviada = 0').get().n);
try { guardar.run('c1-4', 'garça', 0, '2026-05-09T09:30:00Z'); } catch (erro) { console.log('recusado:', erro.message); }
```
```tela
[ 'sabiá: 5', 'tucano: 1' ]
para enviar: 3
recusado: CHECK constraint failed: quantos > 0
```

Três escolhas:

**O código nasce no aparelho.** `c1-3` junta o aparelho (`c1`) e um contador. Sem rede, não há servidor para dar o número. Num app de verdade, use um código sorteado longo (UUID), e dois aparelhos quase certamente não criarão o mesmo.

**A hora vai em UTC**, com o `Z` no fim. A tela converte para a hora local: no parque eram 6h10; em UTC, três horas a mais. Quem viaja com o celular não embaralha a ordem.

**A coluna `enviada`** separa o que ainda só existe ali. É a base da fila do [capítulo 6](/disciplinas/dispositivos-moveis/quando-o-sinal-volta).

E as interrogações: o valor vai **separado** do comando. O [manual do SQLite no Expo](https://docs.expo.dev/versions/latest/sdk/sqlite/) lembra que comandos preparados protegem contra texto malicioso, e que a função que executa vários comandos de uma vez não protege. A explicação está em [Recado não é ordem](/disciplinas/desenvolvimento-de-software-seguro/recado-nao-e-ordem).

## O banco também muda de versão
A versão 2 do app quer uma coluna nova, `foto`. No servidor, há um banco, e você o atualiza. Nos celulares, há mil bancos, cada um numa versão, com gente que pulou três atualizações:

```js
const passos = [
  (b) => b.exec("ALTER TABLE anotacao ADD COLUMN foto TEXT"),
  (b) => b.exec("CREATE INDEX por_dia ON anotacao (quando)"),
];
function atualizar(b) {
  const atual = b.prepare('PRAGMA user_version').get().user_version;
  if (atual > passos.length) throw new Error('banco mais novo que o app');
  for (let v = atual; v < passos.length; v++) {
    b.exec('BEGIN');
    try { passos[v](b); b.exec(`PRAGMA user_version = ${v + 1}`); b.exec('COMMIT'); }
    catch (erro) { b.exec('ROLLBACK'); throw erro; }
  }
  return `da versão ${atual} para a ${passos.length}`;
}
console.log(atualizar(b));
console.log(atualizar(b));
console.log('anotações depois:', b.prepare('SELECT COUNT(*) AS n FROM anotacao').get().n);
```
```tela
da versão 0 para a 2
da versão 2 para a 2
anotações depois: 3
```

Cada passo roda **uma vez**, em ordem, e quem pulou versões faz todos. A transação garante que um passo não fique pela metade se a bateria acabar. Não edite um passo já publicado: crie o próximo.

Aqui a tabela já existia, e a versão 0 já a tem. Num app de verdade, o **primeiro passo** da lista é o `CREATE TABLE`, desde a primeira publicação. Assim, quem instala hoje e quem atualiza percorrem a mesma lista. Se o app já saiu sem isso, use `CREATE TABLE IF NOT EXISTS` nesse passo, com as colunas da época.

## O que o aparelho não garante
- **Desinstalou, apagou.** Em geral, os arquivos próprios do app vão embora com ele. A cópia que vale é a do servidor.
- **Falta espaço.** Gravar pode falhar. Trate o erro e diga à pessoa.
- **O sistema limpa a pasta temporária.** O que não pode sumir não mora lá.
- **O aparelho se perde.** Guarde o mínimo e apague o que já não serve.

## Passo a passo: tirar a rede da frente da tela
1. Escreva o que a pessoa precisa fazer **sem** sinal.
2. Escolha os dados mínimos para isso.
3. Escolha o lugar pela tabela.
4. Faça a tela ler só do aparelho.
5. Crie o código do item no aparelho.
6. Numere a versão do banco desde o primeiro dia.
7. Ligue o modo avião e use o app por meia hora.

## Para fazer hoje
- [ ] Ligue o modo avião e abra os cinco apps que você mais usa. Quais ainda servem para alguma coisa?
