# Do bit ao chamado: bases, portas lógicas e a linguagem do suporte

**O que é.** Três assuntos que abrem muitos cursos gratuitos de tecnologia, explicados do zero: números binários, portas lógicas e ITIL.

**Para quem.** Quem vai começar um curso de base ou uma vaga de suporte e quer chegar sabendo.

**O que foi lido.** Um texto com a lista de assuntos de dois cursos da SoulCode: a introdução gratuita e o de desenvolvimento em ServiceNow. Só a lista de temas foi usada. As explicações são nossas.

## A ideia central: o mesmo truque em três alturas
Um computador só distingue dois estados. Com oito deles, faz um número. Com poucas regras entre dois estados, faz uma soma. E uma equipe de suporte faz algo parecido: transforma "não funciona!" em poucos campos com regras claras.

## 1. Binário
Em decimal, cada casa vale dez vezes a anterior. Em binário, vale o dobro:

| 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|
| 1 | 0 | 1 | 1 | 0 | 1 |

32 + 8 + 4 + 1 = **45**.

**Para ir de decimal a binário**, divida por 2 e guarde os restos: 45 → 22 resto 1, 11 resto 0, 5 resto 1, 2 resto 1, 1 resto 0, 0 resto 1. Leia **de baixo para cima**: 101101.

Hexadecimal é só um jeito curto de escrever binário: quatro bits por símbolo. 0010 1101 vira **2D**. É por isso que as cores da web têm seis símbolos: dois para cada cor, de 00 a FF, que é 255.

## 2. Portas lógicas
Uma porta recebe bits e devolve um:

| A | B | E | OU | OU exclusivo |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 |

**O OU exclusivo (XOR) responde "são diferentes?"** É a lâmpada da escada com dois interruptores: mexer em qualquer um muda o estado.

E ele guarda uma surpresa: XOR e E, juntos, **somam**. 1 + 1 em binário é 10: o XOR dá o 0 que fica, e o E dá o 1 que sobe.

```js
function somar(a, b, bits = 8) {
  let vaiUm = 0;
  let total = 0;
  for (let i = 0; i < bits; i++) {
    const x = (a >> i) & 1;
    const y = (b >> i) & 1;
    total |= (x ^ y ^ vaiUm) << i;
    vaiUm = (x & y) | (vaiUm & (x ^ y));
  }
  return { total, estourou: vaiUm === 1 };
}
```

Não há nenhum sinal de `+` entre `a` e `b`. É assim, com portas, que o processador soma.

**Confira 45 + 27:**

| \ | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|
| sobe | 1 | 1 | 1 | 1 | 1 | 1 | |
| 45 | 0 | 1 | 0 | 1 | 1 | 0 | 1 |
| 27 | 0 | 0 | 1 | 1 | 0 | 1 | 1 |
| soma | 1 | 0 | 0 | 1 | 0 | 0 | 0 |

64 + 8 = **72**.

## 3. ITIL
ITIL é um conjunto de boas práticas para cuidar de serviços de tecnologia. A versão 4 é a dos cursos listados. A [PeopleCert](https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1), que aplica as provas, já oferece também a **versão 5**. Se for pagar por uma prova, confira qual.

O vocabulário é o que mais ajuda no primeiro dia. As definições abaixo são nossas, conferidas em glossários de terceiros, e não no livro oficial:

| Palavra | Quer dizer | Exemplo |
|---|---|---|
| incidente | algo parou ou piorou, sem ser planejado | a impressora não imprime |
| problema | a causa de um ou mais incidentes | o programa da impressora trava com arquivos grandes |
| requisição | um pedido normal | preciso de acesso à pasta |
| mudança | algo que vai ser alterado e pode dar errado | atualizar o programa em 40 máquinas |

**Incidente pede rapidez; problema pede causa.** Reiniciar a impressora fecha o incidente. Se ele volta toda semana, alguém precisa abrir o problema.

O ServiceNow é uma das ferramentas em que isso vira tela: formulário, fila, prazo e aviso.

## Exemplo completo: a manhã da secretaria
Cinco chamados chegam antes das 9h. Impacto e urgência vão de 1 (alto) a 3 (baixo). Uma regra simples: **prioridade = impacto + urgência − 1**, de 1 a 5.

| Chamado | Tipo | Impacto | Urgência | Prioridade |
|---|---|---|---|---|
| a. escola toda sem internet | incidente | 1 | 1 | 1 |
| b. impressora da sala 2 parada | incidente | 2 | 2 | 3 |
| c. a mesma impressora, de novo | incidente | 2 | 2 | 3 |
| d. acesso para quem chega segunda | requisição | 3 | 2 | 4 |
| e. trocar o papel de parede | requisição | 3 | 3 | 5 |

1. **Primeiro o a**, e avisar a escola: quem sabe que você já sabe não abre outro chamado.
2. **Depois b e c**, que são o mesmo caso. Reiniciar resolve os dois hoje.
3. **Abrir um problema** para a impressora, ligado a b e c. Descobrir a causa não precisa ser agora, mas precisa de dono.
4. **O d tem data**: a prioridade é 4, e o prazo é sexta. Prioridade não substitui prazo.
5. **O e espera**, e a pessoa recebe uma data.

```js
function fila(chamados) {
  return chamados
    .map((c) => ({ ...c, prioridade: c.impacto + c.urgencia - 1 }))
    .toSorted((x, y) => x.prioridade - y.prioridade);
}

function repetidos(chamados, minimo = 2) {
  const porItem = Object.groupBy(chamados.filter((c) => c.tipo === 'incidente'), (c) => c.item);
  return Object.keys(porItem).filter((item) => porItem[item].length >= minimo);
}
```

## Escrever um chamado que se resolve
- **O que aconteceu**, com a mensagem de erro copiada.
- **O que você esperava.**
- **Quando começou**, e se já funcionou.
- **Quem mais tem.** É isso que define o impacto.
- **Nunca a senha.** Ninguém do suporte precisa dela.

## Escolher um curso gratuito
Antes de se inscrever, responda: o que é grátis, a aula ou também o certificado? Há compromisso depois, como pagar com parte do salário? Quantas horas por semana? A turma está aberta? Leia o contrato inteiro.

## Exercícios resolvidos
### 1. Quanto vale 11011?

<details>
<summary>Resposta do exercício 1</summary>

16 + 8 + 2 + 1 = **27**.

</details>

### 2. Escreva 100 em binário

<details>
<summary>Resposta do exercício 2</summary>

64 + 32 + 4: **1100100**.

</details>

### 3. Qual o maior número com 8 bits?

<details>
<summary>Resposta do exercício 3</summary>

255. São 256 valores, e o zero é um deles.

</details>

### 4. O que `somar(200, 100)` devolve?

<details>
<summary>Resposta do exercício 4</summary>

`{ total: 44, estourou: true }`. A soma é 300, que não cabe em 8 bits: 300 − 256 = 44.

</details>

### 5. 45 XOR 27 dá quanto? E o resultado XOR 27?

<details>
<summary>Resposta do exercício 5</summary>

101101 e 011011 dão 110110, que é **54**. E 54 XOR 27 volta a **45**: aplicar duas vezes desfaz.

</details>

### 6. A cor `#2D1B48` em decimal?

<details>
<summary>Resposta do exercício 6</summary>

2D = 45, 1B = 27, 48 = 72: **45, 27, 72**. Os três números deste texto.

</details>

### 7. "Quero um segundo monitor" é incidente?

<details>
<summary>Resposta do exercício 7</summary>

Não: nada parou. É requisição.

</details>

### 8. O acordo promete 99,5% do mês no ar. Quanto pode ficar parado em 30 dias?

<details>
<summary>Resposta do exercício 8</summary>

30 × 24 = 720 horas. 0,5% delas são **3,6 horas**, ou 3 h 36 min.

</details>

### 9. O chamado chega sexta, às 16h, com prazo de 4 horas úteis. O suporte trabalha das 8h às 18h, de segunda a sexta. Quando vence?

<details>
<summary>Resposta do exercício 9</summary>

Duas horas na sexta e duas na segunda: **segunda, às 10h**.

</details>

### 10. Doze incidentes no mês, sete com a mesma causa. O que resolver primeiro?

<details>
<summary>Resposta do exercício 10</summary>

O problema dos sete: 7 ÷ 12 = 58% dos chamados somem de uma vez.

</details>

## Para fazer hoje
- [ ] Converti o meu dia de nascimento para binário e de volta.
- [ ] Sei dizer a diferença entre incidente e problema.
- [ ] Escrevi um chamado com os cinco itens.
