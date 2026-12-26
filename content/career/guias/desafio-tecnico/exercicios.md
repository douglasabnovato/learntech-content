# Prova: a oficina de bicicletas

**Prova: a oficina de bicicletas.** O caso e os dados são inventados. Tempo sugerido: 4 horas.

> **O caso.** Uma oficina recebe bicicletas para conserto. Cada cliente pode ter várias bicicletas. Para cada conserto, abre-se uma ordem, com a data, o problema contado e a situação: *aberta*, *em conserto* ou *entregue*. Um mecânico cuida de cada ordem, mas ela pode ser aberta antes de haver um mecânico. Uma ordem usa várias peças, em quantidades diferentes, e uma peça aparece em várias ordens. O telefone do cliente é opcional. O preço da peça muda com o tempo, e a ordem antiga guarda o preço do dia.

## 1. O modelo de dados
**Enunciado.** Quais são as tabelas, as chaves e as ligações?

**Resolução.** Procure os substantivos que têm vida própria e pergunte "quantos de cada lado?". Ordem e peça é de muitos para muitos: precisa de uma tabela no meio.

**Resposta:**
```sql
CREATE TABLE clientes (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, telefone TEXT);
CREATE TABLE bicicletas (id INTEGER PRIMARY KEY, cliente_id INTEGER NOT NULL REFERENCES clientes(id), modelo TEXT NOT NULL);
CREATE TABLE mecanicos (id INTEGER PRIMARY KEY, nome TEXT NOT NULL);
CREATE TABLE pecas (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, preco_centavos INTEGER NOT NULL);
CREATE TABLE ordens (
  id INTEGER PRIMARY KEY,
  bicicleta_id INTEGER NOT NULL REFERENCES bicicletas(id),
  mecanico_id INTEGER REFERENCES mecanicos(id),
  aberta_em TEXT NOT NULL,
  problema TEXT NOT NULL,
  situacao TEXT NOT NULL CHECK (situacao IN ('aberta', 'em conserto', 'entregue'))
);
CREATE TABLE ordem_pecas (
  ordem_id INTEGER NOT NULL REFERENCES ordens(id),
  peca_id INTEGER NOT NULL REFERENCES pecas(id),
  quantidade INTEGER NOT NULL CHECK (quantidade > 0),
  preco_centavos INTEGER NOT NULL,
  PRIMARY KEY (ordem_id, peca_id)
);
```
Três detalhes que contam: `mecanico_id` aceita vazio, o preço é **copiado** para `ordem_pecas`, e o dinheiro fica em centavos.

## 2. As classes
**Enunciado.** Que métodos a classe `Ordem` precisa, e por quê?

**Resposta:** `atribuir(mecanico)`, `iniciar()`, `usarPeca(peca, quantidade)`, `entregar()` e `total()`. Eles protegem as regras: não se entrega uma ordem que não começou, e peça não entra em ordem entregue.
```js
class Ordem {
  #situacao = 'aberta';
  #mecanico = null;
  #itens = [];
  get situacao() { return this.#situacao; }
  atribuir(mecanico) { this.#mecanico = mecanico; }
  iniciar() {
    if (this.#situacao !== 'aberta') throw new Error('Só uma ordem aberta pode começar.');
    if (!this.#mecanico) throw new Error('Escolha um mecânico antes.');
    this.#situacao = 'em conserto';
  }
  usarPeca(peca, quantidade) {
    if (this.#situacao !== 'em conserto') throw new Error('A ordem não está em conserto.');
    if (!Number.isInteger(quantidade) || quantidade < 1) throw new Error('Quantidade inválida.');
    this.#itens.push({ nome: peca.nome, centavos: peca.centavos, quantidade });
  }
  entregar() {
    if (this.#situacao !== 'em conserto') throw new Error('A ordem não está em conserto.');
    this.#situacao = 'entregue';
  }
  total() { return this.#itens.reduce((s, i) => s + i.centavos * i.quantidade, 0); }
}
```

## 3. O contrato da API
**Enunciado.** Descreva as rotas para cadastrar e acompanhar ordens.

**Resposta:**

| Verbo e rota | Faz | Certo | Errado |
|---|---|---|---|
| `GET /ordens?situacao=aberta` | lista | 200 | 400, situação que não existe |
| `GET /ordens/12` | mostra uma | 200 | 404 |
| `POST /ordens` | abre | 201, com o endereço da nova | 400, campo faltando |
| `PATCH /ordens/12` | muda mecânico ou situação | 200 | 409, passo proibido |
| `DELETE /ordens/12` | apaga uma aberta por engano | 204 | 409, já começou |

O 409 diz que o pedido está bem escrito, mas briga com a situação atual.

## 4. A mensagem de erro
**Enunciado.** O pedido veio sem a bicicleta e sem o problema. O que a API responde?

**Resposta:** 400, com **todos** os erros de uma vez:
```json
{ "erros": [
  { "campo": "bicicletaId", "mensagem": "Escolha a bicicleta." },
  { "campo": "problema", "mensagem": "Conte o problema." }
] }
```

## 5. Quem não tem telefone
**Enunciado.** Liste os clientes sem telefone. Conte também o texto vazio.

**Resposta:**
```sql
SELECT nome FROM clientes WHERE telefone IS NULL OR TRIM(telefone) = '' ORDER BY nome;
```
`telefone = NULL` nunca encontra ninguém.

## 6. Todas as ordens, com ou sem mecânico
**Enunciado.** Mostre o número da ordem, o cliente e o mecânico. Sem mecânico, escreva "a definir".

**Resposta:**
```sql
SELECT o.id, c.nome AS cliente, COALESCE(m.nome, 'a definir') AS mecanico
FROM ordens o
JOIN bicicletas b ON b.id = o.bicicleta_id
JOIN clientes c ON c.id = b.cliente_id
LEFT JOIN mecanicos m ON m.id = o.mecanico_id
ORDER BY o.id;
```

## 7. Quem voltou
**Enunciado.** Quais clientes têm mais de uma ordem, e quanto gastaram em peças?

**Resposta:**
```sql
SELECT c.nome, COUNT(DISTINCT o.id) AS ordens,
       COALESCE(SUM(p.quantidade * p.preco_centavos), 0) AS centavos
FROM clientes c
JOIN bicicletas b ON b.cliente_id = c.id
JOIN ordens o ON o.bicicleta_id = b.id
LEFT JOIN ordem_pecas p ON p.ordem_id = o.id
GROUP BY c.id, c.nome
HAVING COUNT(DISTINCT o.id) > 1
ORDER BY c.nome;
```
Sem o `DISTINCT`, uma ordem com três peças contaria como três ordens.

## 8. A tela em 12 colunas
**Enunciado.** No computador, o filtro ocupa um quarto da largura, e a lista, o resto. No celular, um fica sobre o outro. Quantas colunas cada um usa?

**Resposta:** 3 e 9 no computador; 12 e 12 no celular.
```css
.painel { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 1rem; }
.filtro, .lista { grid-column: span 12; }
@media (min-width: 60rem) {
  .filtro { grid-column: span 3; }
  .lista { grid-column: span 9; }
}
```

## 9. A crítica ao layout
**Enunciado.** O desenho mostra a situação só pela cor (verde, amarelo, vermelho), uma lixeira pequena sem texto e valores alinhados à esquerda. O que você sugere?

**Resposta:** escrever a situação ao lado da cor; dar nome à lixeira ("Apagar ordem 12") e uma área de toque de pelo menos 24 por 24 pixels, melhor ainda 44 por 44; alinhar os valores à direita, com duas casas. Diga o motivo de cada uma: quem não distingue cores, quem usa leitor de tela ou o dedo, quem compara números.

## 10. Apagar com regra
**Enunciado.** Ao clicar em apagar, pergunte antes. Ordem em conserto não pode ser apagada. Escreva a regra separada da tela.

**Resposta:**
```js
function podeApagar(ordem) {
  if (ordem.situacao === 'aberta') return { pode: true };
  return { pode: false, motivo: `A ordem ${ordem.id} está ${ordem.situacao} e não pode ser apagada.` };
}
function apagar(lista, id, confirmar) {
  const ordem = lista.find(o => o.id === id);
  if (!ordem) return { lista, aviso: 'Ordem não encontrada.' };
  const { pode, motivo } = podeApagar(ordem);
  if (!pode) return { lista, aviso: motivo };
  if (!confirmar(`Apagar a ordem ${id}?`)) return { lista, aviso: '' };
  return { lista: lista.filter(o => o.id !== id), aviso: `Ordem ${id} apagada.` };
}
```
A regra vem **antes** da pergunta: não se pede confirmação do que não pode acontecer. O servidor confere de novo.

## 11. A fila
**Enunciado.** Quando a ordem é entregue, o cliente recebe um aviso. Por que usar uma fila? E se a mesma mensagem chegar duas vezes?

**Resposta:** com a fila, a entrega não espera o envio nem falha se o serviço de mensagens cair. Muitas filas garantem entregar **pelo menos uma vez**, então pode haver repetição. Quem recebe guarda o número da mensagem e ignora a repetida:
```js
function criarLeitor(enviar) {
  const vistas = new Set();
  return mensagem => {
    if (vistas.has(mensagem.id)) return 'repetida';
    enviar(mensagem);
    vistas.add(mensagem.id);
    return 'enviada';
  };
}
```
No exemplo, a lista fica na memória. Num sistema real, ela fica no banco. O número só é guardado depois do envio: se o envio falhar, a mensagem pode ser tentada de novo.
