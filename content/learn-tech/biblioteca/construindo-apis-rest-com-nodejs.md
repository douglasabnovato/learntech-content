# Construindo APIs REST com Node.js, de Caio Ribeiro Pereira: proteger a tarefa dos outros

**O que é.** Um livro brasileiro que constrói uma API de tarefas: Express, SQLite, autenticação, testes, documentação, produção e uma tela que a usa.

**Para quem.** Quem já fez um servidor simples, como o de [Primeiros passos com Node.js](/biblioteca/primeiros-passos-com-nodejs).

**O que foi lido para esta página.** O capítulo 6 quase todo (as rotas de tarefas), as seções 7.1, 7.3 e 7.4 (autenticação) e o começo da 9.1 (testes). No arquivo, os códigos são figuras: lemos a explicação em volta. O resto não é avaliado aqui. O exemplo é nosso e foi executado.

## A ideia central: saber quem é não basta
São duas perguntas, e cada uma tem o seu lugar no código:

| Pergunta | Nome | Se falhar |
|---|---|---|
| Quem é você? | autenticação | 401 |
| Isto é seu? | autorização | 404, ou 403 |

O livro faz as rotas no capítulo 6 e só no 7 põe o dono em cada consulta. Muita API real para no 6. Ela pede senha, passa nos testes e entrega a tarefa de Beto para Ana.

## Exemplo completo: a lista de tarefas de cada um

**As rotas.** O recurso é um nome, e a ação é o método:

| Ação | Pedido | Deu certo |
|---|---|---|
| listar | `GET /tarefas` | 200 |
| criar | `POST /tarefas` | 201 |
| mudar uma parte | `PATCH /tarefas/7` | 200 |
| apagar | `DELETE /tarefas/7` | 204, sem corpo |

**Parte 1: as tarefas.** Repare que `dono` está em **todas** as consultas.

```js
import { DatabaseSync } from 'node:sqlite';

const tituloLimpo = (t) => {
  const limpo = typeof t === 'string' ? t.trim() : '';
  return limpo && limpo.length <= 200 ? limpo : null;
};

export function criarTarefas(banco = new DatabaseSync(':memory:')) {
  banco.exec(`CREATE TABLE IF NOT EXISTS tarefa (
    id INTEGER PRIMARY KEY, dono TEXT NOT NULL, titulo TEXT NOT NULL)`);
  return {
    listar(dono, limite = 20) {
      const quantas = Math.min(Math.max(Math.trunc(Number(limite)) || 20, 1), 100);
      const linhas = banco.prepare('SELECT id, titulo FROM tarefa WHERE dono = ? ORDER BY id LIMIT ?').all(dono, quantas);
      return { codigo: 200, tarefas: linhas.map((l) => ({ ...l })) };
    },
    criar(dono, corpo) {
      const titulo = tituloLimpo(corpo?.titulo);
      if (!titulo) return { codigo: 400 };
      const { lastInsertRowid } = banco.prepare('INSERT INTO tarefa (dono, titulo) VALUES (?, ?)').run(dono, titulo);
      return { codigo: 201, id: Number(lastInsertRowid) };
    },
    mudar(dono, id, corpo) {
      const titulo = tituloLimpo(corpo?.titulo);
      if (!titulo) return { codigo: 400 };
      const { changes } = banco.prepare('UPDATE tarefa SET titulo = ? WHERE id = ? AND dono = ?').run(titulo, id, dono);
      return { codigo: Number(changes) === 1 ? 200 : 404 };
    },
    apagar(dono, id) {
      const { changes } = banco.prepare('DELETE FROM tarefa WHERE id = ? AND dono = ?').run(id, dono);
      return { codigo: Number(changes) === 1 ? 204 : 404 };
    },
  };
}
```

**Parte 2: o crachá.** O livro usa JWT: depois da senha, o servidor entrega um texto assinado, e a pessoa o mostra a cada pedido. Este é o mesmo desenho, reduzido para você ver por dentro:

```js
import { createHmac, timingSafeEqual } from 'node:crypto';

const selo = (texto, segredo) => createHmac('sha256', segredo).update(texto).digest('base64url');

export function criarCracha(id, segredo, agora = Date.now(), minutos = 15) {
  const texto = Buffer.from(JSON.stringify({ id, vence: agora + minutos * 60_000 })).toString('base64url');
  return `${texto}.${selo(texto, segredo)}`;
}

export function lerCracha(cracha, segredo, agora = Date.now()) {
  const partes = String(cracha).split('.');
  if (partes.length !== 2) return null;
  const veio = Buffer.from(partes[1]);
  const certo = Buffer.from(selo(partes[0], segredo));
  if (veio.length !== certo.length || !timingSafeEqual(veio, certo)) return null;
  const { id, vence } = JSON.parse(Buffer.from(partes[0], 'base64url').toString('utf8'));
  return agora < vence ? id : null;
}
```
Num projeto de verdade, use uma biblioteca pronta. O segredo é sorteado, com 32 bytes ou mais, e fica fora do código.

## Passo a passo
1. Escreva a tabela de rotas antes do código.
2. Ponha o dono em cada consulta, inclusive na de apagar.
3. Tire o dono do **crachá**, e nunca do que a pessoa enviou.
4. Escreva primeiro o teste do vizinho: Beto cria; Ana tenta ver, mudar e apagar; a tarefa continua lá.
5. Limite a lista e o tamanho dos textos.
6. Só então documente.

## Exercícios resolvidos
### 1. 403 ou 404?
Ana pede a tarefa de Beto.

<details>
<summary>Resposta do exercício 1</summary>

Aqui, **404**. O 403 diria "existe, mas não é sua", e isso já é informação. Se as pessoas podem saber que ela existe, como numa pasta da equipe, o 403 ajuda mais.

</details>

### 2. O dono no corpo
Ana envia `{"titulo": "Pagar conta", "dono": "beto"}`. De quem é a tarefa?

<details>
<summary>Resposta do exercício 2</summary>

De Ana. O código só lê `titulo`. O livro cuida de um caso parecido: apaga o `id` que vier no corpo. Escolher os campos aceitos é mais seguro que lembrar dos proibidos.

</details>

### 3. PUT ou PATCH?
A tarefa é `{titulo: "Ler", feita: true}`. Chega `{titulo: "Reler"}`.

<details>
<summary>Resposta do exercício 3</summary>

Com **PATCH**, muda uma parte: `feita` continua `true`. Com **PUT**, o que chega **substitui** tudo, e `feita` some ou volta ao padrão.

</details>

### 4. O título estranho
Alguém cria a tarefa `'); DROP TABLE tarefa; --`.

<details>
<summary>Resposta do exercício 4</summary>

Ela é gravada com esse título, e nada mais. O `?` manda o texto separado do comando.

</details>

### 5. Repetir o pedido
A rede caiu, e o celular mandou de novo. O que muda?

<details>
<summary>Resposta do exercício 5</summary>

`DELETE` duas vezes: 204 e depois 404, mas o resultado é o mesmo, uma tarefa a menos. `POST` duas vezes cria **duas** tarefas. Para evitar, o celular manda um código único do pedido, e o servidor ignora o repetido.

</details>

### 6. O crachá é segredo?
Pegue a primeira parte e desfaça o `base64url`.

<details>
<summary>Resposta do exercício 6</summary>

Aparece `{"id":"ana","vence":...}`. **Assinado não é escondido**: qualquer um lê. Não ponha ali senha, CPF nem e-mail.

</details>

### 7. Trocar o nome
Ana troca `ana` por `beto` na primeira parte e mantém o selo.

<details>
<summary>Resposta do exercício 7</summary>

`lerCracha` devolve `null`: o selo não combina com o texto novo, e ela não tem o segredo para fazer outro.

</details>

### 8. O crachá sem prazo
No trecho lido, o conteúdo do token é só o `id`. O que falta?

<details>
<summary>Resposta do exercício 8</summary>

O vencimento. Um crachá roubado valeria até trocarem o segredo. Com 15 minutos, no minuto 14 ele abre, e no 15 já não.

</details>

### 9. A lista inteira
Uma pessoa tem 10.000 tarefas de 200 bytes. Quanto viaja?

<details>
<summary>Resposta do exercício 9</summary>

10.000 × 200 = **2 milhões de bytes**, cerca de 2 MB a cada abertura. Com limite de 20, são 4.000 bytes. O próprio livro chama a lista sem limite de má prática. E quem pedir `limite=999999` recebe no máximo 100.

</details>

## O que atualizar
Confira a versão atual de cada biblioteca antes de copiar um comando. O livro devolve 412 para erro de validação; o mais comum é **400** ou 422. Ele também cita guardar o token no `localStorage`: um código estranho na página consegue lê-lo ali. Um cookie `HttpOnly` não tem esse problema, mas pede `Secure` e `SameSite=Lax` ou `Strict`, e uma defesa contra pedidos forjados vindos de outros sites (CSRF): o `SameSite` sozinho não basta.

## Onde encontrar
Caio Ribeiro Pereira, editora Casa do Código, ISBN 978-85-5519-150-3. O exemplar lido não traz o ano. Está na [página da editora](https://www.casadocodigo.com.br/products/livro-apis-nodejs).

## Para fazer hoje
- [ ] Escrevi o teste do vizinho para um recurso do meu projeto.
