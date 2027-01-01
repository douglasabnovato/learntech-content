# Uma apresentação sem cara de modelo

**O que é.** Um método para montar uma apresentação curta: primeiro a mensagem, depois o tempo e, só no fim, o modelo.

**Para quem.** Quem tem um modelo bonito aberto e não sabe o que escrever nele.

**O que foi lido.** Modelos prontos de apresentação e as instruções que vêm dentro deles. Nenhuma tela e nenhum texto deles aparece aqui. O método, os exemplos, o código e os exercícios são nossos, e os números são inventados.

## A ideia central: a mensagem vem antes do modelo
O modelo resolve cor, letra e alinhamento. Não resolve o que dizer. Quem começa por ele acaba enchendo caixas: havia três caixas, então surgiram três "diferenciais".

Faça ao contrário. Escreva **uma frase por tela**, em papel. Se as frases, lidas em ordem, contam a história, aí sim abra o modelo.

## Tópico não é mensagem
| Tópico | Mensagem |
|---|---|
| Resultados | O atraso caiu de 9 para 4 dias |
| Mercado | Três em cada dez clientes desistem na fila |
| Próximos passos | Preciso do seu sim até sexta |

A mensagem tem verbo. Quem só lê os títulos entende a apresentação inteira.

## Exemplo completo: pedir um laboratório para a escola
Uma professora tem **5 minutos** com a direção. Ela quer receber 10 computadores usados.

### Parte 1: O pedido e as frases
O pedido, em uma frase: "Quero autorização para receber 10 computadores doados e usar a sala 7."

| Tela | Mensagem | O que aparece | Tempo |
|---|---|---|---|
| 1 | Metade da turma faz a lição de casa no celular | uma lição aberta no celular | 40 s |
| 2 | No celular, a planilha da aula 4 não abre | a planilha cortada | 40 s |
| 3 | Uma empresa do bairro doa 10 máquinas | o número 10, grande | 50 s |
| 4 | A sala 7 fica vazia à tarde | a grade de horários | 50 s |
| 5 | Preciso da sala e de uma assinatura | o pedido, escrito | 60 s |

### Parte 2: A conta do tempo
1. 40 + 40 + 50 + 50 + 60 = **240 segundos**, ou 4 minutos. Sobra 1 para perguntas.
2. Nesta página, a fala tem 130 palavras por minuto. Meça a sua: leia em voz alta por um minuto e conte.
3. Em 4 minutos cabem 4 × 130 = **520 palavras**.
4. O rascunho tinha 700. Corte **180**, ou ele passa 1 minuto e 23 segundos do tempo.

### Parte 3: O modelo, por último
São cinco telas de um modelo de 48. As outras **43 saem**. Saem também as instruções, o texto de preenchimento e a página de ícones.

### Parte 4: A conferência
```js
function conferir(telas, minutos, palavrasPorMinuto = 130) {
  const palavras = (t) => t.trim().split(/\s+/).filter(Boolean).length;
  const avisos = [];
  telas.forEach(({ titulo = '', itens = [], fala = '' }, i) => {
    if (!titulo.trim()) avisos.push(`Tela ${i + 1}: falta a mensagem`);
    if (itens.length > 6) avisos.push(`Tela ${i + 1}: ${itens.length} itens, é muito`);
    if (/lorem ipsum|digite aqui|insira (seu|sua)/i.test([titulo, ...itens, fala].join(' ')))
      avisos.push(`Tela ${i + 1}: sobrou texto do modelo`);
  });
  const total = telas.reduce((s, t) => s + palavras(t.fala ?? ''), 0);
  const segundos = Math.round((total / palavrasPorMinuto) * 60);
  if (segundos > minutos * 60) avisos.push(`Passa ${segundos - minutos * 60} s do tempo`);
  return avisos;
}

const telas = [
  { titulo: 'A sala 7 fica vazia à tarde', fala: 'palavra '.repeat(700) },
  { titulo: '', itens: ['Digite aqui o seu texto'] },
];
console.log(conferir(telas, 4).join('\n'));
```

```text
Tela 2: falta a mensagem
Tela 2: sobrou texto do modelo
Passa 83 s do tempo
```

O limite de seis itens é uma regra prática, e não uma lei. O código conta palavras, mas não sabe se a história faz sentido. Isso só o ensaio mostra: em voz alta, com relógio, duas vezes.

## Quando duas pessoas apresentam
1. Escreva uma linha por bloco: o assunto, quem fala e quantos segundos.
2. A última frase de uma pessoa chama a outra: "e quem explica as salas é a Bia".
3. Deixe os agradecimentos em um bloco só, com a lista na mão. Esquecer um nome é pior que ler.
4. O pedido, como "preencha o formulário", aparece na tela **enquanto** é falado.

## Passo a passo
1. Escreva o pedido em uma frase.
2. Escreva uma mensagem com verbo por tela.
3. Leia só as mensagens, em ordem. Elas contam a história?
4. Some os tempos e conte as palavras.
5. Escolha o modelo e apague tudo o que não usar.
6. Ensaie em voz alta, com relógio.

Para cores, letras e logo, veja [Um manual de marca em duas páginas](/biblioteca/manual-de-marca-em-duas-paginas). Para quem vai assistir, e não falar, veja [Palestra: saia com uma decisão](/biblioteca/palestra-com-uma-decisao).

## Exercícios resolvidos
### 1. Troque o título "Nossos diferenciais" por uma mensagem.

<details>
<summary>Resposta do exercício 1</summary>

Uma boa troca: "**Entregamos em 2 dias, e antes eram 5.**" Há outras certas. A frase precisa ter verbo e dizer algo que a pessoa possa conferir.

</details>

### 2. Uma fala de 910 palavras cabe em 6 minutos, a 130 por minuto?

<details>
<summary>Resposta do exercício 2</summary>

**Não.** 910 ÷ 130 = **7 minutos**. Em 6 cabem 780 palavras: corte 130.

</details>

### 3. Você tem 10 minutos e quer deixar 2 para perguntas. Quantas palavras cabem?

<details>
<summary>Resposta do exercício 3</summary>

Sobram 8 minutos de fala: 8 × 130 = **1.040** palavras.

</details>

### 4. Uma tela tem 9 tópicos. O que fazer?

<details>
<summary>Resposta do exercício 4</summary>

Procure as mensagens escondidas. Nove tópicos costumam ser **duas ou três telas**, ou um documento que devia ser enviado antes. Diminuir a letra para caber não resolve: ninguém lê.

</details>

### 5. O modelo tem 25 telas, e a sua história, 8. Quantas saem?

<details>
<summary>Resposta do exercício 5</summary>

25 − 8 = **17**. Uma tela que ficou "porque era bonita" gasta o tempo das outras.

</details>

### 6. Três pessoas dividem 9 minutos em blocos de 45 segundos. Quantos blocos para cada uma?

<details>
<summary>Resposta do exercício 6</summary>

9 minutos são 540 segundos. 540 ÷ 45 = 12 blocos, e 12 ÷ 3 = **4 para cada**.

</details>

### 7. Um cartaz diz que "8 em cada 10 profissionais vão investir mais", e não diz de onde tirou. Uso na minha tela?

<details>
<summary>Resposta do exercício 7</summary>

**Não.** Procure quem perguntou, a quantas pessoas e quando. Se não achar, tire o número e diga o que você mesmo viu. Uma pergunta da plateia sobre a fonte derruba o resto da fala.

</details>

### 8. Conte um projeto em quatro frases: como era, o que deu errado, o que você fez e como ficou.

<details>
<summary>Resposta do exercício 8</summary>

Um exemplo: "A biblioteca anotava os empréstimos em um caderno. Um livro sumiu, e ninguém sabia com quem estava. Passei o caderno para uma planilha com data e nome. **Hoje, a lista de atrasados sai em um minuto.**" A última frase é a mais esquecida: sem ela, a história para no conserto.

</details>

### 9. Na tela 4 do exemplo, alguém pede: "ponha a foto dos alunos na sala". O que você responde?

<details>
<summary>Resposta do exercício 9</summary>

A grade de horários já prova que a sala está vazia. Uma foto com alunos, ainda mais menores de idade, pede **autorização** de cada responsável. Se quiser uma imagem, fotografe a sala vazia.

</details>

### 10. O projetor falhou. A professora ainda consegue pedir o laboratório?

<details>
<summary>Resposta do exercício 10</summary>

**Sim**, se as cinco mensagens funcionam sem tela. Ela diz as frases em ordem e entrega o pedido em uma folha. Se a fala depende da imagem para fazer sentido, a mensagem ainda não está pronta.

</details>

## Para fazer hoje
- [ ] Escrevi o pedido em uma frase.
- [ ] Os títulos, lidos em ordem, contam a história.
- [ ] Não sobrou texto do modelo em nenhuma tela.
