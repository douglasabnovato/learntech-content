# Do projeto de curso ao portfólio

**O que é.** Como transformar um projeto feito em um curso em algo seu: achar onde ele quebra, consertar, testar e contar.

**Para quem.** Quem terminou um curso de programação e tem projetos iguais aos de muita gente.

**O que foi lido.** A descrição de quatro desafios de um curso de front-end. Nenhum texto deles aparece aqui. Os códigos, os exemplos e os exercícios são nossos.

## A ideia central: o projeto é seu quando você sabe onde ele quebra
O enunciado é igual para todos. O que muda é o que você acrescentou depois: um caso real, um defeito achado, um teste, uma decisão explicada.

| Muita gente tem | Vira seu quando |
|---|---|
| decodificador de texto | você achou a palavra que quebra e escreveu o teste |
| página de portfólio | tem um caso contado, com erro e número |
| loja | vende algo da sua cidade, com estoque que acaba |
| catálogo de vídeos | organiza as aulas do seu grupo, com legenda |

## Exemplo completo: a palavra que quebra o decodificador
Uma brincadeira de língua secreta troca cada vogal por uma palavra. Com a regra abaixo, "gato" vira "galitovo".

### Parte 1: O defeito
A solução que parece óbvia desfaz **uma troca por vez**:

```js
const CODIGO = {
  e: 'ema',
  i: 'ilha',
  a: 'ali',
  o: 'ovo',
  u: 'uva',
};
const cifrar = (texto) =>
  texto.replace(/[aeiou]/g, (v) => CODIGO[v]);

function decifrarEmPassos(texto) {
  for (const letra in CODIGO) {
    texto = texto.replaceAll(CODIGO[letra], letra);
  }
  return texto;
}

console.log(decifrarEmPassos(cifrar('gato')));
console.log(decifrarEmPassos(cifrar('toalha')));
```

```text
gato
toali
```

Com "gato", funciona. Com **"toalha"**, não:

| Passo | Texto |
|---|---|
| cifrado | `tovoalilhali` |
| desfaz `ilha` | `tovoalili` |
| desfaz `ali` | `tovoali` |
| desfaz `ovo` | `toali` |

No segundo passo, o programa achou "ilha" onde ela não existia: era o fim de "ali", mais "lh" e o começo de outro "ali". A palavra voltou errada, e nenhum erro apareceu.

### Parte 2: O conserto
A cura é ler **uma vez só**, da esquerda para a direita. Cada palavra do código começa por uma vogal diferente, e no texto cifrado toda vogal minúscula e sem acento pertence a uma delas. A leitura pega a palavra inteira e continua **depois** dela: o "i" de "ali" já foi lido, e não pode começar "ilha". Por isso, nunca fica em dúvida:

```js
const LETRA = {};
for (const letra in CODIGO) {
  LETRA[CODIGO[letra]] = letra;
}
const decifrar = (texto) =>
  texto.replace(/ema|ilha|ali|ovo|uva/g, (p) => LETRA[p]);

console.log(decifrar(cifrar('toalha')));
```

```text
toalha
```

**O teste que vale por muitos:** para qualquer texto em minúsculas, `decifrar(cifrar(texto))` tem de devolver o mesmo texto. Em vez de escolher exemplos, sorteie milhares.

### Parte 3: Como contar
"A versão em passos estraga a palavra *toalha*. Achei o defeito com textos sorteados, passei a ler uma vez só e deixei o teste no projeto." São três frases: o defeito, como você achou e o que mudou. Só escreva depois de fazer.

## Segundo exemplo: a loja com estoque que acaba
```js
function comprar(estoque, carrinho) {
  const faltas = Object.entries(carrinho)
    .filter(([item, n]) =>
      !Number.isInteger(n) ||
      n < 1 ||
      !Object.hasOwn(estoque, item) ||
      estoque[item] < n)
    .map(([item]) => item);
  if (faltas.length) {
    return { ok: false, faltas, estoque };
  }
  const novo = { ...estoque };
  for (const item in carrinho) {
    novo[item] -= carrinho[item];
  }
  return { ok: true, faltas: [], estoque: novo };
}

const estoque = { mel: 3, queijo: 1 };
const deu = comprar(estoque, { mel: 2, queijo: 1 });
const faltou = comprar(estoque, { mel: 2, queijo: 2 });
console.log(JSON.stringify(deu));
console.log(JSON.stringify(faltou));
```

```text
{"ok":true,"faltas":[],"estoque":{"mel":1,"queijo":0}}
{"ok":false,"faltas":["queijo"],"estoque":{"mel":3,"queijo":1}}
```

Na segunda compra faltou queijo, e o mel continuou no estoque. Essa é a decisão que vale contar.

## Passo a passo
1. Escolha **um** projeto. Um bem contado vale mais que quatro iguais.
2. Tente quebrá-lo por 30 minutos: campo vazio, texto repetido, acento, número negativo, dois cliques seguidos.
3. Anote o primeiro defeito e escreva um teste que falha por causa dele.
4. Conserte e veja o teste passar.
5. Troque os dados do curso por um caso da sua cidade.
6. Separe por escrito o que veio do curso, o que é de outra pessoa e o que é seu.
7. Reescreva o README e publique o link.

**Um README que alguém lê** tem sete partes: o que é, em uma frase; o link para usar; uma imagem; como rodar; **uma decisão difícil**; o que falta; e o que veio do curso.

## Exercícios resolvidos
### 1. Trocar vogais por palavras é criptografia?

<details>
<summary>Resposta do exercício 1</summary>

**Não serve como proteção.** Quem conhece a regra lê tudo, e a regra está no código da página. Chame de língua secreta, e nunca use para guardar senha.

</details>

### 2. O que `cifrar` faz com "Água"?

<details>
<summary>Resposta do exercício 2</summary>

Devolve **"Águvaali"**. Só as vogais minúsculas e sem acento são trocadas: o "Á" passa direto e volta igual. Decida se isso serve para o seu projeto e escreva no README.

</details>

### 3. Por que conferir o carrinho todo antes de descontar?

<details>
<summary>Resposta do exercício 3</summary>

Se houver mel e faltar queijo, descontar o mel primeiro deixaria a compra **pela metade**. Ou tudo é vendido, ou nada é. Por isso a função confere primeiro e só depois mexe em uma cópia do estoque.

</details>

### 4. E se duas pessoas comprarem o último pote ao mesmo tempo?

<details>
<summary>Resposta do exercício 4</summary>

Cada página vê estoque 1, e as duas acham que podem. Quem decide é o **servidor**, em uma operação só:

```sql
UPDATE produto SET estoque = estoque - 1 WHERE nome = ? AND estoque >= 1;
```

Se nenhuma linha mudou, o pote já foi vendido. Para vários produtos, faça todos os `UPDATE` em uma **transação**, e desfaça tudo se algum deles não mudar nenhuma linha.

</details>

### 5. O carrinho pede −2 potes de mel. O que aconteceria sem a conferência?

<details>
<summary>Resposta do exercício 5</summary>

Descontar −2 **soma** 2 ao estoque: de 3 iria para 5. Por isso a função recusa todo número menor que 1.

</details>

### 6. A tela de entrada do meu projeto só muda de página ao clicar. Posso escrever "login"?

<details>
<summary>Resposta do exercício 6</summary>

**Não.** Escreva "tela de entrada, ainda sem conferência de senha". Quem avalia pode abrir o código, e uma promessa falsa custa mais que uma falta assumida.

</details>

### 7. Comecei a partir de um projeto que achei na internet. O que faço?

<details>
<summary>Resposta do exercício 7</summary>

Diga de onde veio, com o link, veja a licença e conte o que você mudou. Sem licença, peça permissão antes de publicar. Confira também o campo `author` do `package.json`: ele pode guardar o nome de quem começou.

</details>

### 8. O teste sorteia 1.000 textos e todos passam. Está provado que não há defeito?

<details>
<summary>Resposta do exercício 8</summary>

**Não.** Está provado para aqueles 1.000. Se o sorteio nunca cria a letra "h", "toalha" nunca aparece, e esse caso fica escondido. Há outros: em passos, "uli" volta como "u". Sorteie todas as letras, e guarde "toalha" e "uli" como casos fixos.

</details>

### 9. Tenho uma tarde. O que faço primeiro?

<details>
<summary>Resposta do exercício 9</summary>

O **link que funciona**. Depois, a primeira frase do README. Depois, a decisão difícil. Um projeto que ninguém consegue abrir não é avaliado.

</details>

### 10. Com o código desta página, qual texto cifrado dá "tovoali", e o que ele era?

<details>
<summary>Resposta do exercício 10</summary>

Leia da esquerda para a direita: "t", depois "ovo", que é "o", e depois "ali", que é "a". Era **"toa"**. Conferindo: "t" + "ovo" + "ali" = "tovoali". Repare que esse texto apareceu no meio dos passos da "toalha": o erro produz textos que parecem certos.

</details>

## Para fazer hoje
- [ ] Achei uma entrada que quebra um projeto meu.
- [ ] Escrevi um teste que falha por causa dela.
- [ ] Escrevi em três frases o defeito, como achei e o que mudou.
