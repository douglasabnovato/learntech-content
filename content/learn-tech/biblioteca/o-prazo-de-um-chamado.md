# O prazo de um chamado

**O que é.** Como calcular, em JavaScript, quando vence um chamado de suporte que só conta as horas de trabalho.

**Para quem.** Quem gosta de processo tanto quanto de código, ou vai trabalhar com uma plataforma de atendimento.

**O que foi lido.** A página de um curso de 12 semanas, de 2023, sobre uma plataforma de atendimento, e duas telas dele. As aulas não foram vistas. Os chamados, os horários e o código são nossos.

## A ideia central: o relógio que para
"Quatro horas úteis" não são quatro horas. O relógio do prazo anda só no expediente: para à noite, no sábado e no domingo. Errar essa conta faz a equipe atrasar sem saber, ou correr sem precisar.

Antes do prazo vem a **prioridade**. Combine o **impacto** (quantas pessoas param) com a **urgência** (quanto pode esperar):

| Impacto | Urgência alta | Urgência baixa |
|---|---|---|
| **alto** | 1 | 2 |
| **baixo** | 2 | 3 |

O caixa da loja parou num sábado: 1. O monitor de uma pessoa está com a cor estranha: 3. Os nomes da área, como incidente e problema, estão em [Do bit ao chamado](/biblioteca/do-bit-ao-chamado).

## Exemplo completo: aberto na sexta à tarde
**Um chamado foi aberto na sexta, às 16h30, com prazo de 4 horas úteis. O atendimento é de segunda a sexta, das 8h às 18h. Quando vence?**

1. Na sexta, sobra 1h30.
2. Faltam 2h30. Sábado e domingo não contam.
3. Na segunda, 8h mais 2h30: **segunda, às 10h30**.

O código faz o mesmo caminho: gasta o que cabe no dia e leva o resto para o próximo.

```js
const ABRE = 8 * 60;
const FECHA = 18 * 60;
const diaUtil = (d) => d.getUTCDay() !== 0 && d.getUTCDay() !== 6;

function vencimento(inicio, minutos, trabalha = diaUtil) {
  const d = new Date(inicio);
  if (Number.isNaN(d.getTime()) || !Number.isFinite(minutos) || minutos <= 0) throw new Error('Dados inválidos');
  d.setUTCSeconds(0, 0);
  for (;;) {
    const agora = d.getUTCHours() * 60 + d.getUTCMinutes();
    if (!trabalha(d) || agora >= FECHA) {
      d.setUTCDate(d.getUTCDate() + 1);
      d.setUTCHours(8, 0);
    } else if (agora < ABRE) {
      d.setUTCHours(8, 0);
    } else if (minutos <= FECHA - agora) {
      d.setUTCMinutes(d.getUTCMinutes() + minutos);
      return d;
    } else {
      minutos -= FECHA - agora;
      d.setUTCHours(18, 0);
    }
  }
}
```

`vencimento('2026-06-12T16:30Z', 240)` devolve 15 de junho, às 10h30.

**1. Por que conferir os dados antes?** Uma data inválida ou um prazo infinito deixaria o laço rodando para sempre.

**2. Por que UTC?** Para o resultado não depender do computador que roda o código. O exercício 8 mostra o que acontece sem esse cuidado.

**3. Por que `trabalha` entra de fora?** Porque cada empresa tem os seus dias. A conta fica igual, e só a regra muda.

## Antes de escolher uma plataforma
Conhecer um produto abre portas em quem usa esse produto. Pergunte: quantas vagas de entrada pedem isso na minha região? E o que aprendo aqui que serve fora? Processo, JavaScript e atendimento servem.

O curso lido era ao vivo, das 8h às 18h, por 12 semanas: não cabia junto com um emprego de dia. Confira o horário antes de se animar com o programa.

## Exercícios resolvidos
### 1. O mesmo erro parou três caixas na semana. O que registrar?

<details>
<summary>Resposta do exercício 1</summary>

**Três incidentes**, um por parada, e **um problema**, ligado aos três. Os incidentes fecham quando cada caixa volta. O problema só fecha quando a causa some.

</details>

### 2. Aberto no sábado, às 11h, com 1 hora útil. Quando vence?

<details>
<summary>Resposta do exercício 2</summary>

**Segunda, às 9h.** O relógio só começa a andar na segunda, às 8h.

</details>

### 3. Aberto na segunda, às 8h, com 10 horas úteis. Vence às 18h de segunda ou às 8h de terça?

<details>
<summary>Resposta do exercício 3</summary>

**Às 18h de segunda.** O prazo cabe exato no dia. Quem troca `<=` por `<` na conta do que cabe dá a noite de presente: o código responde terça, às 8h.

</details>

### 4. A segunda-feira do exemplo é feriado. Como o código fica sabendo?

<details>
<summary>Resposta do exercício 4</summary>

Pela regra que entra de fora:

```js
const feriados = ['2026-06-15'];
const semFeriado = (d) => diaUtil(d) && !feriados.includes(d.toISOString().slice(0, 10));
```

`vencimento('2026-06-12T16:30Z', 240, semFeriado)` devolve **terça, às 10h30**. A função principal não mudou nada.

</details>

### 5. O contrato diz "24 horas". Para o chamado de sexta, às 16h30, que diferença faz a palavra "úteis"?

<details>
<summary>Resposta do exercício 5</summary>

Sem ela, são 24 horas corridas: vence no **sábado, às 16h30**. Com ela, vence na **quarta, às 10h30**: 1h30 na sexta, 10h na segunda, 10h na terça e 2h30 na quarta. Pergunte antes de escrever o código.

</details>

### 6. Às 17h30 da sexta, o suporte pediu uma informação. A pessoa respondeu na segunda, às 14h. E o prazo?

<details>
<summary>Resposta do exercício 6</summary>

Se o acordo diz que o relógio para enquanto a pessoa não responde, o suporte gastou 1 hora e ainda tem 3. Conte de novo a partir da resposta: `vencimento('2026-06-15T14:00Z', 180)` dá **segunda, às 17h**.

</details>

### 7. Na segunda, às 9h, quanto do prazo de 4 horas já foi gasto?

<details>
<summary>Resposta do exercício 7</summary>

1h30 na sexta e 1h na segunda: **150 minutos**, ou 62,5%. Em código, minuto a minuto:

```js
function minutosUteis(inicio, fim, trabalha = diaUtil) {
  const ate = new Date(fim);
  let total = 0;
  for (const d = new Date(inicio); d < ate; d.setUTCMinutes(d.getUTCMinutes() + 1)) {
    if (trabalha(d) && d.getUTCHours() >= 8 && d.getUTCHours() < 18) total++;
  }
  return total;
}
```

É simples e lento, e basta para poucos chamados. Com ele, dá para avisar a equipe antes de o prazo acabar.

</details>

### 8. Em Brasília, alguém escreveu `new Date('2026-06-12T16:30')`, sem o `Z`. O que muda?

<details>
<summary>Resposta do exercício 8</summary>

Sem o `Z`, o JavaScript entende o horário do computador. 16h30 em Brasília são 19h30 em UTC. Para a função, o expediente de sexta já acabou, e ela responde **segunda, às 12h** em UTC, que são 9h em Brasília. O certo seria 10h30 no relógio de Brasília. Escolha uma regra só, escreva-a no código e converta na entrada e na saída.

</details>

### 9. A diretora pediu, "com urgência", para trocar a foto do perfil. Qual a prioridade?

<details>
<summary>Resposta do exercício 9</summary>

**3.** O impacto é baixo, porque ninguém parou, e a foto pode esperar. Urgência é quanto o trabalho aguenta esperar, e não quem pediu. Se a foto fosse para um evento em uma hora, a urgência subiria, e a prioridade seria 2.

</details>

### 10. Como testar muitos prazos sem fazer todas as contas à mão?

<details>
<summary>Resposta do exercício 10</summary>

Use uma função para conferir a outra. Entre a abertura e o vencimento, o tempo útil tem de ser igual ao prazo:

```js
const confere = (inicio, minutos) => minutosUteis(inicio, vencimento(inicio, minutos)) === minutos;
```

Sorteie dias, horas e prazos e chame `confere` em cada um. Uma conta feita por dois caminhos diferentes pega erros que um exemplo só não pega. Ela não pega tudo: no exercício 3, 18h de segunda e 8h de terça têm o mesmo tempo útil. Os limites ainda pedem teste próprio.

</details>

## Para fazer hoje
- [ ] Dei uma prioridade a cinco pedidos da minha semana, com a tabela.
- [ ] Rodei a função com um feriado da minha cidade.
- [ ] Perguntei se o prazo de um serviço que uso é em horas úteis ou corridas.
