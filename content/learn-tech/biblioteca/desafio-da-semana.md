# Desafio da semana: dez propostas prontas para virar issue

**O que é.** Uma coleção de ideias de projeto guardadas por meses. Quase todas são só um nome, como "calculadora" ou "clone de tal site". Aqui, dez delas viraram propostas com problema real, critério de pronto e armadilha.

**Para quem.** Quem tem de duas a quatro horas por semana.

**O que foi visto para esta página.** Uma lista de 40 ideias, três telas de desafios de uma plataforma de cursos e o detalhe de um deles. As propostas, os exemplos e o código são nossos.

## A ideia central: um nome não é um desafio
"Faça um cronômetro" não diz quando parar. Sem fim, o projeto cresce até ser abandonado. Um desafio bom tem três coisas:

- **um problema** de alguém, em uma frase;
- **um "pronto quando"** com três itens que outra pessoa consegue conferir;
- **uma armadilha**, que é o que você vai aprender de verdade.

> **Problema** · **Pronto quando** · **Armadilha** · **Extra**

"Ficar bonito" não se confere. "Funcionar numa tela de 360 pixels, sem barra para o lado" se confere.

## As dez

| Nível | Desafios |
|---|---|
| Começando | 1, 2, 3 |
| No meio | 4, 5, 6, 7 |
| Avançando | 8, 9, 10 |

**1. Divisor de conta.** Pronto quando: divide por qualquer número de pessoas; a soma das partes é igual ao total; avisa se houver zero pessoas.
*Armadilha:* 100 ÷ 3.

**2. Conversor de medidas de cozinha.** Pronto quando: converte xícara, colher e mililitro; volta ao valor original; diz qual tabela usa.
*Armadilha:* a xícara muda de país para país.

**3. Lista de compras sem internet.** Pronto quando: acrescenta e risca; continua lá depois de fechar; funciona com o teclado.
*Armadilha:* o que foi guardado pode estar estragado. Trate a leitura que falha.

**4. Cronômetro de estudo.** Pronto quando: conta 25 minutos; pausa e volta; mostra o tempo no título da aba.
*Armadilha:* contar voltas de `setInterval` atrasa com a aba escondida.

**5. Jogo da velha.** Pronto quando: acha vitória nas oito linhas; reconhece empate; não aceita casa ocupada.
*Armadilha:* a última jogada pode ser vitória, e não empate.

**6. Quiz do bairro.** Pronto quando: dez perguntas num arquivo à parte; mostra o acerto; a cor não é o único sinal.
*Armadilha:* a resposta está no código da página. Para um quiz, tudo bem. Para uma prova, não.

**7. Teste de digitação.** Pronto quando: mede palavras por minuto; mostra os erros; aceita acentos.
*Armadilha:* "é" pode ser guardado de duas formas.

**8. Previsão do tempo.** Pronto quando: busca uma cidade; mostra carregando e erro; não expõe chave.
*Armadilha:* chave na página é chave pública. Use um serviço sem chave ou um servidor seu.

**9. Confirmação de presença.** Pronto quando: a pessoa confirma e pode mudar de ideia; o total nunca conta duas vezes; ninguém vê a lista de convidados.
*Armadilha:* o clique duplo. E a lista é dado pessoal: guarde o mínimo e diga quando apaga.

**10. Paleta com contraste.** Pronto quando: a pessoa escolhe duas cores; aparece a razão de contraste; diz se serve para texto comum.
*Armadilha:* a conta não é a diferença entre os números das cores. Há uma fórmula, na WCAG.

## Exemplo completo: o divisor de conta, do problema ao teste
**Problema.** Três amigos dividem R$ 100, e alguém sempre fica com o centavo.

**A conta que falha.** 100 ÷ 3 = 33,33, e 33,33 × 3 = 99,99. Falta um centavo.

**A decisão.** Trabalhar em centavos inteiros e distribuir a sobra, um para cada pessoa.

```js
function dividir(centavos, pessoas) {
  if (!Number.isInteger(centavos) || centavos < 0) throw new Error('Valor inválido');
  if (!Number.isInteger(pessoas) || pessoas < 1) throw new Error('Pessoas inválidas');
  const base = Math.floor(centavos / pessoas);
  const sobra = centavos % pessoas;
  return Array.from({ length: pessoas }, (_, i) => base + (i < sobra ? 1 : 0));
}
```

`dividir(10000, 3)` devolve `[3334, 3333, 3333]`.

**O teste.** Em vez de decorar respostas, confira duas regras que valem sempre:

```js
function regrasValem(centavos, pessoas) {
  const partes = dividir(centavos, pessoas);
  const soma = partes.reduce((a, b) => a + b, 0);
  const diferenca = Math.max(...partes) - Math.min(...partes);
  return soma === centavos && diferenca <= 1;
}
```

A soma volta ao total, e ninguém paga mais que um centavo a mais que outra pessoa. Rode com muitos valores: se um falhar, você achou o erro antes de quem usa.

**O que fica de fora, por escrito:** gorjeta e quem comeu mais. Isso é o "extra".

## Passo a passo da sua semana
1. **Dia 1, 20 minutos:** escolha um desafio e copie os três itens de "pronto".
2. **Dia 1:** escreva dois casos estranhos (zero, vazio, enorme).
3. **Dia 2:** faça a conta ou a regra, sem tela.
4. **Dia 3:** faça a tela mais simples que mostra a regra.
5. **Dia 4:** confira os três itens. Peça a alguém para conferir também.
6. **Dia 5:** publique com um texto: o problema, a armadilha e o que faltou.

Se no dia 3 a regra ainda não funciona, corte um item do extra, e não do "pronto".

## Exercícios resolvidos
### 1. Conserte o critério
"O site deve ser rápido."

<details>
<summary>Resposta do exercício 1</summary>

"A lista de 100 itens aparece em até 1 segundo no meu celular." Tem número, situação e aparelho.

</details>

### 2. Uma conta de R$ 200 para 7 pessoas
Quanto paga cada pessoa?

<details>
<summary>Resposta do exercício 2</summary>

20.000 = 7 × 2.857 + 1. Uma paga R$ 28,58, e seis pagam R$ 28,57. Conferência: 2.858 + 6 × 2.857 = 20.000.

</details>

### 3. O cronômetro que não atrasa
Guarde a hora do fim e pergunte quanto falta:

<details>
<summary>Resposta do exercício 3</summary>

```js
function falta(fim, agora) {
  const segundos = Math.max(0, Math.ceil((fim - agora) / 1000));
  const doisDigitos = (n) => String(n).padStart(2, '0');
  return `${doisDigitos(Math.floor(segundos / 60))}:${doisDigitos(segundos % 60)}`;
}
```

Com fim em 1.500.000 milissegundos e agora em 61.000, faltam 1.439 segundos: **23:59**. Se a aba dormiu e o tempo passou, dá `00:00`, e nunca um número negativo.

</details>

### 4. Vitória ou empate?
Confira a vitória **antes** do empate:

<details>
<summary>Resposta do exercício 4</summary>

```js
const LINHAS = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function resultado(casas) {
  for (const [a, b, c] of LINHAS) {
    if (casas[a] && casas[a] === casas[b] && casas[a] === casas[c]) return casas[a];
  }
  return casas.every(Boolean) ? 'empate' : 'segue';
}
```

O tabuleiro cheio `X O X / O X O / O X X` tem a diagonal do X. Quem testa "está cheio?" primeiro diz empate e erra.

</details>

### 5. O "é" que não é igual
Por que `'é' === 'é'` pode dar falso?

<details>
<summary>Resposta do exercício 5</summary>

Um pode ser uma letra só, e o outro, "e" mais um acento separado. Passe os dois por `normalize('NFC')` antes de comparar.

</details>

### 6. Palavras por minuto
Alguém digitou 240 caracteres certos em 90 segundos. Por convenção, 5 caracteres valem uma palavra.

<details>
<summary>Resposta do exercício 6</summary>

240 ÷ 5 = 48 palavras, em 1,5 minuto: **32 por minuto**. Quem esquece de converter o tempo responde 48.

</details>

### 7. O clique duplo
A mesma pessoa confirmou três vezes: sim, sim, não. Quantas vagas ocupa?

<details>
<summary>Resposta do exercício 7</summary>

```js
function vagas(respostas) {
  const ultima = new Map();
  for (const { pessoa, vai } of respostas) ultima.set(pessoa, vai);
  return [...ultima.values()].filter(Boolean).length;
}
```

**Nenhuma.** Vale a última resposta de cada pessoa. Somar um a cada "sim" daria 2.

</details>

### 8. Guardado e estragado
O que acontece com `JSON.parse` se o texto salvo estiver cortado?

<details>
<summary>Resposta do exercício 8</summary>

Ele lança um erro, e a página pode não abrir nunca mais. Trate:

```js
function lerLista(texto) {
  try {
    const valor = JSON.parse(texto);
    return Array.isArray(valor) ? valor : [];
  } catch {
    return [];
  }
}
```

</details>

### 9. Cabe na semana?
Você tem 3 horas. Regra: 1 h. Tela: 1 h. Teste: 40 min. Texto: 30 min. Sobra quanto?

<details>
<summary>Resposta do exercício 9</summary>

60 + 60 + 40 + 30 = 190 minutos, e você tem 180. **Faltam 10.** Corte agora, no papel: a tela pode ter um campo a menos.

</details>

## Para fazer hoje
- [ ] Escolhi um desafio e escrevi os três itens de "pronto" antes de abrir o editor.
