# Uko: a tabela de um painel, com busca, ordem, páginas e exclusão que funcionam

**O que é.** A ficha do Uko Lite, outro modelo gratuito de painel em React, e uma aula sobre a peça que todo painel tem: a tabela.

**Para quem.** Quem precisa mostrar uma lista de pessoas ou produtos e deixar alguém trabalhar com ela.

**O que foi lido.** As rotas, os guardas, a sessão, a tabela, a lista de pessoas, o servidor de mentira e o README. As outras telas foram só listadas. **O painel não foi instalado nem aberto:** os erros apontados vêm da leitura do código.

## Ficha
| \ | |
|---|---|
| O que é | modelo de painel com uma tela inicial, pessoas, perfil e entrada |
| Feito por | UI Lib |
| Licença | MIT: mantenha o `LICENSE` e o aviso de autoria |
| Usa | React 17, Material UI 5, TypeScript, Create React App |
| Última versão | 1.0.0, de junho de 2022 |
| Origem | [página oficial](https://ui-lib.com/downloads/uko-lite-react-dashboard/) |
| Bom para | estudar um painel pequeno em TypeScript |
| Cuidado com | a idade: React 17 e uma ferramenta de build aposentada |

**Para um projeto novo, não comece por ele.** São quatro anos sem atualização. Como leitura, continua bom: é pequeno, e os erros dele ensinam.

## A ideia central: a tabela é uma sequência
Toda tabela de painel faz a mesma coisa, sempre nesta ordem:

**dados → buscar → ordenar → cortar a página → mostrar**

Trocar a ordem dá erro. Quem corta a página antes de buscar só procura no que está na tela. Quem ordena depois de cortar arruma dez linhas, e não a lista.

## Quatro erros do modelo que você vai encontrar por aí
**1. A busca que não busca.** O campo "procurar" aparece na tela e não está ligado a nada. Um campo que não responde é pior que nenhum campo.

**2. O clique que roda sozinho.** Na linha da tabela, o código **chama** a função em vez de entregá-la:

```jsx
<tr onClick={abrir(linha)}>        {/* errado: roda ao desenhar */}
<tr onClick={() => abrir(linha)}>  {/* certo: roda ao clicar */}
```

A documentação do React resume: a função é passada, e não chamada.

**3. A exclusão que confunde lista com posição.** O servidor de mentira recebe os `ids` a apagar e compara a pessoa da posição 0 com o id da posição 0, a da 1 com o da 1. Só apaga quando as duas posições coincidem.

**4. O rodapé fixo.** O texto "mostrando 1-12 de 24" está escrito à mão. Com 7 pessoas, continua dizendo 24.

## Exemplo completo: a lista de sócios da biblioteca
| id | nome | cidade | livros |
|---|---|---|---|
| a | Ângela | Bicas | 3 |
| b | Bruno | Juiz de Fora | 10 |
| c | Célia | Bicas | 7 |
| d | Davi | Rio Novo | 10 |
| e | Érica | Juiz de Fora | 0 |

```js
const simples = (t) => String(t).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

function buscar(lista, texto, campos) {
  const alvo = simples(texto.trim());
  return lista.filter((item) => campos.some((c) => simples(item[c]).includes(alvo)));
}

function ordenar(lista, campo, sentido = 1) {
  const comparar = (a, b) => (typeof a === 'number' ? a - b : a.localeCompare(b, 'pt-BR'));
  return lista.toSorted((x, y) => sentido * comparar(x[campo], y[campo]));
}

function paginar(lista, pedida, porPagina) {
  const paginas = Math.max(1, Math.ceil(lista.length / porPagina));
  const pagina = Math.min(Math.max(1, pedida), paginas);
  const inicio = (pagina - 1) * porPagina;
  const itens = lista.slice(inicio, inicio + porPagina);
  const rodape = itens.length ? `${inicio + 1} a ${inicio + itens.length} de ${lista.length}` : 'Nada encontrado';
  return { itens, pagina, paginas, rodape };
}

function excluir(lista, ids) {
  const fora = new Set(ids);
  return lista.filter((item) => !fora.has(item.id));
}
```

**Acompanhe um pedido.** A pessoa digita "bicas", ordena por livros, do maior para o menor, com 2 por página:

1. Buscar "bicas" em nome e cidade: Ângela e Célia.
2. Ordenar por livros, de trás para a frente: Célia (7), Ângela (3).
3. Página 1 de 1. Rodapé: **"1 a 2 de 2"**.

**Agora, o caso que quebra tabelas.** Sem busca, 2 por página, ela está na página 3 e exclui Érica, a única da página. Sobram 4 pessoas e 2 páginas. Sem o ajuste, a tela mostraria uma página 3 vazia. `paginar` volta para a 2.

## O que mais uma boa tabela faz
- **Busca sem acento:** "erica" encontra "Érica". Quem digita com pressa não acentua.
- **Volta à página 1 ao buscar.** Senão, o resultado existe e a tela aparece vazia.
- **Guarda busca, ordem e página no endereço.** Dá para mandar o link e usar o botão voltar.
- **Diz a ordem:** `aria-sort` no título da coluna, e um botão dentro dele, para o teclado.
- **Pede confirmação ao excluir,** com nome e quantidade: "Excluir 3 sócios?".

## Até onde fazer no navegador
Com centenas de linhas, tudo no navegador é simples e rápido. Com milhares, a sequência é a mesma, mas roda no banco: `WHERE`, `ORDER BY`, `LIMIT`. A tela manda só o pedido.

## Passo a passo
1. Escreva a lista de exemplo, com acento, empate e zero.
2. Faça as quatro funções, sem tela, e teste.
3. Desenhe a tabela com o resultado.
4. Ligue o campo de busca e volte à página 1 a cada letra.
5. Ligue os títulos das colunas.
6. Teste: nada encontrado, uma linha, a última linha da última página excluída.

## Exercícios resolvidos
### 1. Buscar "RIO" em nome e cidade encontra quem?

<details>
<summary>Resposta do exercício 1</summary>

Davi, de Rio Novo. Maiúscula não faz diferença.

</details>

### 2. Buscar um texto vazio devolve o quê?

<details>
<summary>Resposta do exercício 2</summary>

Todos. Todo texto contém o texto vazio, e é o que se espera de um campo limpo.

</details>

### 3. Ordene por livros, do maior para o menor

<details>
<summary>Resposta do exercício 3</summary>

Bruno (10), Davi (10), Célia (7), Ângela (3), Érica (0). Bruno e Davi empatam e mantêm a ordem que tinham.

</details>

### 4. O que daria errado se os livros fossem texto, como "10" e "7"?

<details>
<summary>Resposta do exercício 4</summary>

A ordem seria de dicionário: "10" vem antes de "3", porque 1 vem antes de 3. Converta para número ao receber.

</details>

### 5. 24 pessoas, 10 por página. O que diz o rodapé da página 3?

<details>
<summary>Resposta do exercício 5</summary>

**"21 a 24 de 24"**. São 3 páginas.

</details>

### 6. A versão errada recebe os ids `b` e `d`. Quem some?

<details>
<summary>Resposta do exercício 6</summary>

Ninguém: ela compara Ângela com `b` e Bruno com `d`. Com o id `a` sozinho ela acerta, por acaso. É o tipo de erro que passa no teste de uma linha só.

</details>

### 7. Por que `toSorted`, e não `sort`?

<details>
<summary>Resposta do exercício 7</summary>

`sort` muda a lista original, e a ordem de antes se perde. `toSorted` devolve outra.

</details>

### 8. Pediram a página 9, e só há 3. O que `paginar` faz?

<details>
<summary>Resposta do exercício 8</summary>

Mostra a 3. E com o pedido 0, mostra a 1.

</details>

### 9. Dois colegas excluem a mesma pessoa ao mesmo tempo. O segundo vê um erro?

<details>
<summary>Resposta do exercício 9</summary>

Não deveria: o resultado que ele queria já aconteceu. Avise "já tinha sido excluída" e atualize a lista.

</details>

## Para fazer hoje
- [ ] Minha tabela busca, ordena e só depois corta.
- [ ] Excluí a última linha da última página, e a tela não ficou vazia.
- [ ] O rodapé vem da conta, e não de um texto fixo.
