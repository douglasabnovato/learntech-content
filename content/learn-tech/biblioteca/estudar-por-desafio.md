# Estudar por desafio: como fazer uma loja de estudo sair do lugar

**O que é.** Um roteiro nosso para aprender construindo, a partir das anotações de quem passou por uma turma de Front-End do Oracle Next Education (ONE), programa da Oracle com a Alura.

**Para quem.** Quem faz curso, entende a aula e trava quando abre um projeto vazio.

**O que foi lido.** Três documentos com anotações e telas da turma de 2023: o calendário, um desafio de loja virtual e um curso de Flexbox. As telas são do curso e ficaram de fora.

## O programa hoje
O calendário guardado é de 2023 e não serve mais. Em 26/12/2026, a [página oficial](https://www.oracle.com/br/education/oracle-next-education/) apresenta o ONE como gratuito e online, com foco em inteligência artificial:

| Jornada | Duração | Inscrições anunciadas |
|---|---|---|
| ONE AI for Tech | seis meses, 253 horas | 20/01 a 27/02/2027 |
| ONE AI for Business | dois meses, 132 horas | 01/07 a 15/08/2027 |

Datas mudam. Confira na página antes de se organizar por esta tabela.

## A ideia central: o desafio diz quando parar
Um curso tem fim: a última aula. Um projeto pessoal não tem, e por isso morre. O desafio resolve com três limites: **um enunciado, um prazo e uma entrega que outra pessoa abre.**

O método se chama aprendizagem baseada em desafios e tem [três fases](https://www.challengebasedlearning.org/framework/):

| Fase | Pergunta | Numa loja de estudo |
|---|---|---|
| Engajar | que problema vou resolver? | "alguém acha um produto e vê o preço, no celular" |
| Investigar | o que falta saber? | grade que se adapta, validação, guardar dados |
| Agir | o que entrego? | um endereço no ar e um texto curto |

Investigar vem **depois** de escolher o problema. Assim você estuda Flexbox porque a vitrine quebrou, e não porque é a aula 7.

## Exemplo completo: a vitrine em quatro semanas
| Semana | Entrega | Pronto quando |
|---|---|---|
| 1 | a página, só com HTML | dá para ler tudo sem CSS |
| 2 | a vitrine com CSS | funciona de 320 a 1.280 px |
| 3 | o formulário de produto | recusa preço errado e diz por quê |
| 4 | listar, criar, editar e excluir | recarreguei, e os dados estão lá |

Cada semana fecha com algo que funciona. Se parar na segunda, ainda há uma vitrine para mostrar.

### Semana 2: a última linha
Sete produtos, numa área de 1.000 px, com espaço de 20 px. Cada cartão tem pelo menos 180 px.

**Quantos cabem?** (1.000 + 20) ÷ (180 + 20) = 5,1: **5 por linha**. Sobram 1.000 − 5 × 180 − 4 × 20 = 20 px.

Com Flexbox e `flex: 1 1 180px`, a sobra é dividida: 4 px para cada, e o cartão fica com 184. Mas a segunda linha tem só dois, e eles crescem até **490 px**. A vitrine fica torta.

Estas larguras são conta, e não medida na tela. Uma borda, um espaço interno ou uma palavra comprida mudam o resultado: confira no navegador.

```css
.vitrine {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 180px), 1fr));
  gap: 20px;
}
```

Com Grid, as colunas valem para todas as linhas: os sete cartões têm 184 px. Num celular com 288 px de área, cabe um por linha, com 288.

**A regra:** itens em **uma** direção, como menu e botões, Flexbox. Linhas **e** colunas alinhadas, Grid.

### Semana 3: o preço
A pessoa digita "1.299,90". Guardar como número quebrado traz erro de centavo, porque 0,1 + 0,2 não dá 0,3 exato no computador. Guarde **centavos inteiros**.

```js
function emCentavos(texto) {
  const limpo = texto.trim().replace(/^R\$\s*/, '');
  if (!/^(\d{1,3}(\.\d{3})+|\d+)(,\d{2})?$/.test(limpo)) return null;
  const [reais, centavos = '00'] = limpo.replaceAll('.', '').split(',');
  return Number(reais) * 100 + Number(centavos);
}

function validarProduto({ nome, preco }) {
  const erros = {};
  if (!nome.trim()) erros.nome = 'Escreva o nome do produto.';
  const centavos = emCentavos(preco);
  if (centavos === null) erros.preco = 'Escreva o preço assim: 1.299,90.';
  else if (centavos === 0) erros.preco = 'O preço precisa ser maior que zero.';
  return erros;
}
```

A mensagem diz **como corrigir**. "Campo inválido" só diz que a pessoa errou.

### Semana 4: os dados
No estudo, um servidor de mentira que lê um arquivo JSON basta para treinar os quatro pedidos: listar, criar, editar e excluir. Ele não tem senha nem regra. Escreva isso no README, para ninguém confundir com uma loja de verdade.

## Um cuidado com `order`
O Flexbox deixa mudar a ordem só na tela. A tecla Tab e o leitor de tela seguem o HTML. Se o botão "comprar" aparece antes e está depois no código, a navegação pula de um lado para o outro. **Mude a ordem no HTML.**

## O texto de entrega
Quatro partes, dez linhas:

1. O que a página faz, em uma frase, e o endereço.
2. O que foi mais difícil e como resolvi.
3. O que é de mentira ou falta.
4. De onde veio o desafio, com crédito. O desenho e as imagens do curso são de quem fez o curso.

## Passo a passo para o seu desafio
1. Escreva o problema em uma frase, com alguém nela.
2. Escolha quatro entregas, cada uma com "pronto quando".
3. Marque as datas. Corte tamanho, e não prazo.
4. Publique na primeira semana, mesmo feio.
5. Anote cada dúvida e estude só ela.
6. Peça a uma pessoa para usar, e fique calado.
7. Escreva o texto de entrega.

## Exercícios resolvidos
### 1. "Fazer um site de receitas" é um desafio?

<details>
<summary>Resposta do exercício 1</summary>

Falta alguém, prazo e entrega. "Em três semanas, minha tia acha uma receita pelo ingrediente, no celular dela" é.

</details>

### 2. Quantos cartões de 180 px cabem em 700 px, com espaço de 20?

<details>
<summary>Resposta do exercício 2</summary>

(700 + 20) ÷ 200 = 3,6: **3**. A sobra é 700 − 540 − 40 = 120 px, e cada um fica com 220.

</details>

### 3. No Flexbox, uma linha de 1.000 px ficou com três cartões e espaço de 20. Que largura eles têm?

<details>
<summary>Resposta do exercício 3</summary>

(1.000 − 40) ÷ 3 = **320 px**.

</details>

### 4. Duas caixas com base 100 numa linha de 400, sem espaço. Uma cresce 1, a outra 2. Larguras?

<details>
<summary>Resposta do exercício 4</summary>

Sobram 200, em 3 partes: 100 + 66,7 = **166,7** e 100 + 133,3 = **233,3**.

</details>

### 5. O que `emCentavos('12.5')` devolve?

<details>
<summary>Resposta do exercício 5</summary>

`null`. No Brasil, o ponto separa milhar, e "12.5" pode ser 12,50 ou um engano. Perguntar é melhor que adivinhar.

</details>

### 6. E `emCentavos('R$ 1.299,90')`?

<details>
<summary>Resposta do exercício 6</summary>

**129990**.

</details>

### 7. O produto tem nome " " e preço "0,00". Quantos erros aparecem?

<details>
<summary>Resposta do exercício 7</summary>

Dois, um em cada campo. Mostrar um por vez obriga a pessoa a enviar o formulário duas vezes.

</details>

### 8. Estou na semana 3 e atrasei cinco dias. O que faço?

<details>
<summary>Resposta do exercício 8</summary>

Tire uma entrega da lista e mantenha a data. Editar pode ficar para depois: excluir e criar de novo resolve.

</details>

### 9. O calendário de 2023 ia de 12/06 a 03/10. Quantos dias?

<details>
<summary>Resposta do exercício 9</summary>

18 de junho, 31, 31, 30 e 3: **113 dias**, perto de 16 semanas.

</details>

## Para fazer hoje
- [ ] Meu desafio tem uma pessoa, um prazo e uma entrega.
- [ ] A vitrine não fica torta com 7 produtos.
- [ ] O preço é guardado em centavos.
