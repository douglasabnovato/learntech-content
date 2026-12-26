# Próximo ônibus: uma regra de horário que não deixa ninguém no ponto

**O que é.** Como calcular o próximo horário de uma linha, com feriado, virada do dia e fuso, a partir de um projeto real de consulta de ônibus entre duas cidades.

**Para quem.** Quem vai mostrar horário de ônibus, aula, missa ou farmácia de plantão.

**O que foi lido.** O projeto inteiro, feito em Vue 3, e as três fotos dos horários no guichê. Os horários reais são de outubro de 2023 e **não** aparecem aqui: use sempre os da empresa.

## A ideia central: o erro tem um lado pior
Um aplicativo de horário pode errar para dois lados. Se esconde um ônibus que existe, a pessoa espera mais. Se mostra um que não existe, ela **perde a viagem**, às vezes à noite.

Por isso a regra precisa de três cuidados que o relógio sozinho não dá: que dia é hoje **para a linha**, o que acontece depois do último e de quando é a tabela.

## Exemplo completo: a linha Serra–Vale
A linha é inventada:

| Saída | Dias |
|---|---|
| 05:10 | segunda a sábado |
| 06:30 | todos |
| 12:00 | todos |
| 17:00 | domingo e feriado |
| 18:00 | todos |

**Primeira regra: feriado é domingo.** O projeto separava "domingo e feriado", mas só conferia o domingo. Num feriado de quarta, mostraria o das 05:10, que não sai.

**Segunda: depois do último, vem o primeiro de amanhã.** "Encerrado" é verdade e não ajuda. A pessoa quer saber a que horas acordar.

**Terceira: o que sai neste minuto ainda conta.** O projeto procurava saídas **depois** de agora, e o das 18:00 sumia às 18:00.

```js
function valeNoDia(dias, data, feriados) {
  const domingo = new Date(`${data}T12:00:00Z`).getUTCDay() === 0;
  const folga = domingo || feriados.has(data);
  return dias === 'todos' || (dias === 'dom-fer') === folga;
}

function somarDias(data, n) {
  const d = new Date(`${data}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

const emMinutos = (hora) => Number(hora.slice(0, 2)) * 60 + Number(hora.slice(3));

function proximo(saidas, agora, feriados = new Set()) {
  for (let n = 0; n <= 7; n++) {
    const data = somarDias(agora.data, n);
    const espera = saidas
      .filter((s) => valeNoDia(s.dias, data, feriados))
      .map((s) => ({ hora: s.hora, data, faltam: n * 1440 + emMinutos(s.hora) - emMinutos(agora.hora) }))
      .filter((s) => s.faltam >= 0)
      .sort((a, b) => a.faltam - b.faltam);
    if (espera.length) return espera[0];
  }
  return null;
}
```

**O "agora" entra como dado.** A função não olha o relógio, então o teste escolhe o dia: um feriado, a noite de sábado, o minuto exato. No projeto, a conta lia a hora por dentro, e testar o domingo exigia esperar o domingo.

**Confira à mão.** 21 de abril de 2027 é feriado e cai numa quarta:

| Agora | Próximo | Falta |
|---|---|---|
| quarta, feriado, 05:00 | 06:30 | 1 h 30 min |
| quarta, feriado, 16:00 | 17:00 | 1 h |
| quarta, feriado, 18:00 | 18:00 | saindo agora |
| quarta, feriado, 18:30 | quinta, 05:10 | 10 h 40 min |
| sábado, 18:30 | domingo, 06:30 | 12 h |

## Que horas são na cidade do ônibus?
O celular de quem viaja pode estar em outro fuso. Peça a hora do lugar:

```js
function agoraEm(instante, fuso = 'America/Sao_Paulo') {
  const partes = new Intl.DateTimeFormat('en-CA', {
    timeZone: fuso, hourCycle: 'h23',
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
  }).formatToParts(instante);
  const p = Object.fromEntries(partes.map(({ type, value }) => [type, value]));
  return { data: `${p.year}-${p.month}-${p.day}`, hora: `${p.hour}:${p.minute}` };
}
```

## Dizer quanto falta
"Faltam mais de 1 h" serve para 61 minutos e para 9 horas. Diga o valor:

```js
function porExtenso(minutos) {
  if (minutos === 0) return 'saindo agora';
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return [h && `${h} h`, m && `${m} min`].filter(Boolean).join(' ');
}
```

O zero merece teste próprio. Em JavaScript, `if (minutos)` é falso para 0, e o aviso some justo quando o ônibus está saindo.

## A tabela envelhece
Toda tela de horário precisa responder "de quando é isto?".

- Mostre a data da tabela junto do horário, e não no rodapé.
- Passados seis meses, troque a cor e escreva "confirme com a empresa".
- Ponha o telefone num link que liga: `<a href="tel:...">`. Um link com `#` parece funcionar e não faz nada.
- Guarde a foto da tabela de onde os dados saíram. Ela resolve a dúvida depois.
- Diga que o site não é da empresa.

## Sem internet
Quem está no ponto pode estar sem sinal. A tabela é pequena e cabe guardada no aparelho. Mas guardada **com a data**: horário velho sem aviso é pior que uma tela de erro.

## Passo a passo
1. Copie a tabela e peça a outra pessoa para conferir com a foto.
2. Escreva os casos da tabela "Confira à mão" antes do código.
3. Faça a regra sem tela e sem relógio.
4. Ligue à tela e atualize uma vez por minuto, com um só temporizador.
5. Mostre a data da tabela e o telefone.
6. Todo janeiro, atualize os feriados, inclusive os da cidade.

## Exercícios resolvidos
### 1. Quarta comum, 05:00. Qual o próximo?

<details>
<summary>Resposta do exercício 1</summary>

05:10, em 10 minutos. No feriado, seria 06:30.

</details>

### 2. Domingo, 13:00

<details>
<summary>Resposta do exercício 2</summary>

17:00, em 4 h.

</details>

### 3. Segunda, 13:00

<details>
<summary>Resposta do exercício 3</summary>

18:00, em 5 h. O das 17:00 só sai em domingo e feriado.

</details>

### 4. Véspera de feriado, 23:00. A pessoa vê 05:10 para amanhã. Está certo?

<details>
<summary>Resposta do exercício 4</summary>

Não: amanhã é feriado, e o primeiro é 06:30, em 7 h 30 min. A regra precisa olhar a data **da saída**, e não a de hoje.

</details>

### 5. Quantas saídas há num sábado? E num domingo?

<details>
<summary>Resposta do exercício 5</summary>

Sábado: 05:10, 06:30, 12:00 e 18:00, **4**. Domingo: 06:30, 12:00, 17:00 e 18:00, **4**.

</details>

### 6. São 2h da manhã de 22 de abril em UTC. Que dia é em Juiz de Fora?

<details>
<summary>Resposta do exercício 6</summary>

Ainda **21 de abril, 23:00**: três horas a menos. Quem pega o dia em UTC já está mostrando os horários de amanhã.

</details>

### 7. Uma linha só roda no domingo. Quantos dias a busca precisa olhar?

<details>
<summary>Resposta do exercício 7</summary>

Até 7 à frente: no domingo, depois da saída, a próxima é no outro domingo.

</details>

### 8. A tabela está vazia. O que `proximo` devolve?

<details>
<summary>Resposta do exercício 8</summary>

`null`. A tela diz "não temos os horários desta linha", e não "encerrado".

</details>

### 9. A viagem das 23:50 chega às 01:10. Quanto dura?

<details>
<summary>Resposta do exercício 9</summary>

70 minutos até 01:00, mais 10: **1 h 20 min**. Se a conta der negativo, some 1.440.

</details>

## Para fazer hoje
- [ ] Testei feriado, noite de sábado e o minuto exato da saída.
- [ ] A tela diz de quando é a tabela.
- [ ] O telefone é um link que liga.
