# Exercícios resolvidos

Os enunciados são nossos. Os de código foram executados, e dão o resultado mostrado.

## 1. A ordem
**Enunciado.** Léo sabe HTML e CSS e quer começar por Redux. O que falta antes?

**Resposta:** JavaScript, React, estado e propriedades. O Redux organiza um estado que cresceu demais; sem o problema, a ferramenta parece só trabalho extra.

## 2. O que pedem as vagas
**Enunciado.** Em 10 anúncios, contaram-se: Git 9, React 8, TypeScript 7, testes 5, GraphQL 1. Você sabe Git e React. Qual é o próximo?

**Resposta:** TypeScript. Aparece em 7 de 10 e apoia o React, que você já usa.

## 3. HTML com significado
**Enunciado.** Conserte: `<div onclick="salvar()">Salvar</div>`

**Resposta:** `<button type="button" onclick="salvar()">Salvar</button>`. O botão recebe foco, funciona com Enter e Espaço e é anunciado como botão pelo leitor de tela.

## 4. Filtrar e transformar
**Enunciado.** Escreva `atrasados(lista, hoje)`, que devolve os nomes dos itens não devolvidos com prazo antes de hoje.

**Resposta:**
```js
function atrasados(lista, hoje) {
  return lista
    .filter(e => !e.devolvido && e.prazo < hoje)
    .map(e => e.item);
}
```
As datas no formato `2027-03-09` podem ser comparadas como texto, porque o ano vem primeiro.

## 5. Contar
**Enunciado.** Escreva `porPessoa(lista)`, que conta quantos itens estão com cada pessoa.

**Resposta:**
```js
function porPessoa(lista) {
  const total = {};
  for (const e of lista) {
    if (!e.devolvido) total[e.pessoa] = (total[e.pessoa] ?? 0) + 1;
  }
  return total;
}
```

## 6. O verbo e a resposta
**Enunciado.** Escolha o verbo e o código de resposta: (a) ver os empréstimos; (b) criar um; (c) marcar como devolvido; (d) apagar; (e) pedir um que não existe.

**Resposta:** (a) `GET`, 200. (b) `POST`, 201. (c) `PATCH`, 200. (d) `DELETE`, 204. (e) `GET`, 404.

## 7. Conferir no servidor
**Enunciado.** A tela já exige o nome do item. O servidor precisa conferir de novo? Escreva `validar(corpo)`.

**Resposta:** sim. Qualquer pessoa pode mandar um pedido sem passar pela tela.
```js
function validar(corpo) {
  const erros = [];
  if (typeof corpo?.item !== 'string' || corpo.item.trim() === '') erros.push('Informe o item.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(corpo?.prazo ?? '')) erros.push('Informe o prazo como AAAA-MM-DD.');
  return erros;
}
```
Ela confere o formato da data, mas não se o dia existe: `2027-99-99` passaria. Essa é a melhoria seguinte.

## 8. SQL
**Enunciado.** Tabelas: `pessoas(id, nome)` e `emprestimos(id, pessoa_id, item, devolvido)`. Liste cada pessoa com o total em aberto, inclusive quem não tem nenhum.

**Resposta:**
```sql
SELECT p.nome, COUNT(e.id) AS abertos
FROM pessoas p
LEFT JOIN emprestimos e ON e.pessoa_id = p.id AND e.devolvido = 0
GROUP BY p.id, p.nome
ORDER BY p.nome;
```
O `LEFT JOIN` mantém quem não tem empréstimo. Se `devolvido = 0` estivesse num `WHERE`, essas pessoas sumiriam.

## 9. O dado dos outros
**Enunciado.** A rota `/emprestimos/12` devolve o empréstimo 12 para qualquer pessoa logada. Qual é o defeito e o conserto?

**Resposta:** falta conferir o dono. A busca deve usar o número **e** a pessoa da sessão. Se não achar, responda 404, sem revelar que o item existe.

## 10. Um commit
**Enunciado.** Melhore a mensagem "ajustes".

**Resposta possível:** "Mostra aviso quando o prazo está vazio". Diz o que muda para quem usa. Se não couber em uma frase, talvez sejam dois commits.

## 11. O que testar primeiro
**Enunciado.** Há tempo para dois testes no controle de empréstimos. Quais?

**Resposta:** que uma pessoa não vê os dados de outra e que um empréstimo criado aparece na lista. O primeiro protege as pessoas; o segundo, a função principal.

## 12. Pedir ajuda
**Enunciado.** Melhore: "Não funciona, alguém ajuda?"

**Resposta possível:** "Ao salvar um empréstimo, recebo 400 com a mensagem *Informe o prazo*. Esperava que salvasse. Já conferi que o campo está preenchido, e na aba Rede o prazo sai como `09/03/2027`. O formato pode ser a causa?"

## 13. Júnior ou pleno
**Enunciado.** O pedido é: "Os usuários esquecem de devolver. Resolva." Esse pedido se parece mais com qual nível? Qual é o primeiro passo?

**Resposta:** pleno, porque chega um problema, e não uma tarefa. O primeiro passo é entender: quantos esquecem, e por quê? O aviso por e-mail é só uma das soluções.

## 14. O tempo do plano
**Enunciado.** O plano de 12 semanas usa 8 horas por semana. Quantas horas são? Com 5 horas por semana, quantas semanas leva?

**Resolução.** 12 × 8 = 96. 96 ÷ 5 = 19,2.

**Resposta:** 96 horas, e 20 semanas.
