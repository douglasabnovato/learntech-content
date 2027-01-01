# Plano de aula de programação: algo pronto em 90 minutos

**O que é.** Um modelo de aula prática, com os minutos de cada parte, um exemplo completo e uma ficha para copiar.

**Para quem.** Quem vai dar a primeira aula numa escola, numa ONG ou num grupo de estudo.

**O que foi lido.** Um roteiro de aula de um curso prático de programação, e partes da ementa, do projeto e do manual de quem ensina. As aulas gravadas não foram vistas, e nada foi copiado. O modelo, os tempos, o exemplo e os exercícios são nossos.

## A ideia central: comece pelo fim
Antes de escolher o assunto, escreva o que a pessoa vai **conseguir fazer** quando a aula acabar. Use um verbo que se vê.

- **Ruim:** "entender a internet". Ninguém consegue ver isso.
- **Bom:** "apontar, na tela, um pedido e a resposta dele".

Com o fim escrito, fica fácil cortar: o que não ajuda a chegar lá sai da aula.

## As cinco partes
| Parte | Minutos | O que acontece |
|---|---|---|
| Ligar ao projeto | 10 | "hoje o seu projeto ganha isto" |
| Conceito | 15 | uma ideia, um desenho |
| Fazer junto | 25 | quem ensina digita, a turma digita |
| Fazer sozinho | 30 | um desafio com três itens de "pronto" |
| Conferir | 10 | a lista de "pronto" e uma dúvida por escrito |

São 90 minutos, com 55 de mão na massa: **61%**. Se faltar tempo, corte do conceito, e nunca do "fazer sozinho".

Ponha os horários no quadro. Este código faz a conta:

```js
const PARTES = [
  ['Ligar ao projeto', 10],
  ['Conceito', 15],
  ['Fazer junto', 25],
  ['Fazer sozinho', 30],
  ['Conferir', 10],
];

const relogio = (minutos) => `${Math.floor(minutos / 60)}h${String(minutos % 60).padStart(2, '0')}`;

function horarios(partes, inicio) {
  let agora = inicio;
  return partes.map(([nome, minutos]) => {
    const linha = `${relogio(agora)} ${nome}`;
    agora += minutos;
    return linha;
  });
}
```

Para uma aula às 19h, `horarios(PARTES, 19 * 60)` diz que o "fazer sozinho" começa às **19h50**, e a conferência, às **20h20**.

## Exemplo completo: "O que acontece quando abro um site?"
- **Ao final, a pessoa consegue:** apontar, na aba Rede do navegador, um pedido e a resposta dele.
- **Ligar:** "a página que você fez ontem está só no seu computador".
- **Conceito:** pedido e resposta, com um restaurante. A mesa pede, e a cozinha entrega. A mesa não entra na cozinha.
- **Junto:** abrir as ferramentas do navegador, recarregar a página, achar o primeiro pedido e o código da resposta. 200 quer dizer "deu certo"; 304, "não mudou, use a cópia que você tem".
- **Sozinho:** achar o maior arquivo da página, provocar um 404 e dizer o que mudou.
- **Conferir:** cada pessoa mostra o seu 404 na tela.

## Conferir sem dar nota
Uma lista clara só é justa se houver **nova chance**. Marque três estados: pronto, falta pouco, vamos refazer. E mostre a lista **antes** da tarefa, e não depois.

## Ficha para copiar
```text
Título:
Ao final, a pessoa consegue (um verbo que se vê):
Precisa saber antes:
Preparar:
As cinco partes, com horários:
Três itens de "pronto":
O erro mais provável, e como desfazer:
Extra, para quem terminar cedo:
Se a internet cair:
Depois da aula, o que mudar:
```

## Exercícios resolvidos
### 1. Quais destes objetivos se veem? "Conhecer o CSS", "centralizar um título", "aprender laços", "imprimir de 1 a 10 com um laço"

<details>
<summary>Resposta do exercício 1</summary>

**O segundo e o quarto.** Os outros dois são assuntos, e não objetivos. Para consertar, pergunte: "o que vou pedir para a pessoa me mostrar?".

</details>

### 2. São 18 pessoas. Aos 20 minutos do desafio, 5 terminaram, 9 estão no meio e 4 não começaram. O que fazer?

<details>
<summary>Resposta do exercício 2</summary>

1. **Não** explique tudo de novo para a turma: 14 já passaram do começo.
2. Junte as 4 por cinco minutos e faça o **primeiro passo** com elas.
3. Dê às 5 o extra, ou peça que ajudem com **perguntas**, sem tocar no teclado do outro.
4. Anote: 4 de 18 são **22%**. Com tanta gente parada no começo, desconfie do enunciado e reescreva-o.

</details>

### 3. A aula tem 50 minutos, e não 90. Como dividir?

<details>
<summary>Resposta do exercício 3</summary>

Uma saída: 5, 5, 15, 20 e 5. São 35 minutos de mão na massa em 50, ou **70%**. O conceito encolhe mais que o resto. Se a ideia não cabe em 5 minutos, divida-a em duas aulas.

</details>

### 4. A turma atrasou 20 minutos, e o horário de saída não muda. O que cortar?

<details>
<summary>Resposta do exercício 4</summary>

Sobram 70 minutos. Tire 10 do conceito e 10 do "fazer junto": 10 + 5 + 15 + 30 + 10 = **70**. O desafio fica inteiro. Começando às 19h20, ele vai das **19h50** às 20h20, como no plano.

</details>

### 5. Escreva três itens de "pronto" para "fazer um formulário de contato"

<details>
<summary>Resposta do exercício 5</summary>

- Clicar no nome do campo leva o cursor para ele.
- Enviar sem preencher mostra um aviso.
- Dá para preencher e enviar só com o teclado.

Os três se conferem em um minuto, sem opinião. "Ficou bonito" não entra na lista.

</details>

### 6. São 24 pessoas e 12 computadores. No desafio de 30 minutos, a dupla troca de lugar a cada 10. É justo?

<details>
<summary>Resposta do exercício 6</summary>

**Não.** São três turnos: uma pessoa digita **20** minutos, e a outra, **10**. Troque a cada 15, ou a cada 5, e cada uma digita 15. Quem não digita também trabalha: lê o enunciado e diz o próximo passo.

</details>

### 7. De 18 pessoas, 17 fizeram o item A, 16 o B e 12 o C. O que isso diz sobre a próxima aula?

<details>
<summary>Resposta do exercício 7</summary>

O C ficou em 12 de 18, ou **67%**; os outros passaram de 88%. Comece a próxima aula por ele, com um exemplo novo de cinco minutos. Repetir a aula toda castigaria quem já fez.

</details>

### 8. Alguém pergunta algo que você não sabe. E agora?

<details>
<summary>Resposta do exercício 8</summary>

Diga "não sei" e mostre como procura: a documentação, um teste pequeno. Se for longo, anote no quadro e traga na próxima aula. Ver alguém procurar também ensina. Inventar uma resposta estraga a confiança quando o erro aparece.

</details>

### 9. Uma pessoa terminou o desafio em 5 minutos. O que dar a ela?

<details>
<summary>Resposta do exercício 9</summary>

Um extra **mais fundo**, e não a matéria da próxima aula. No exemplo: "descubra por que um arquivo vem do navegador, e não do servidor". Se ela pular para a frente, na próxima semana vai terminar antes de novo.

</details>

### 10. A aula do exemplo precisa da internet, e ela caiu. Qual é o plano B?

<details>
<summary>Resposta do exercício 10</summary>

Um site simples, pronto numa pasta, com um servidor no seu computador. A aba Rede mostra os mesmos pedidos, e dá para provocar o 404 do mesmo jeito. Teste **na véspera**, com a rede desligada: é assim que se descobre o que a página ainda busca lá fora.

</details>

## Para fazer hoje
- [ ] Escrevi o "pronto" de uma aula antes do conteúdo.
- [ ] Dei essa aula em voz alta, com o relógio ligado.
- [ ] Testei o plano B com a internet desligada.
