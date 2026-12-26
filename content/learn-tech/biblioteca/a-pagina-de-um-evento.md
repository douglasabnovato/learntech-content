# A página de um evento: contagem, programação e o dia seguinte

**O que é.** O que uma página de evento precisa fazer antes, durante e depois da data, com os erros que achei lendo uma página real.

**Para quem.** Quem vai fazer o site de uma feira, um encontro ou uma formatura.

**O que foi lido.** O código de uma página de evento de tecnologia feita em grupo, com React, Vite e Tailwind. O código é do grupo e não aparece aqui. Os exemplos são nossos.

## A ideia central: a página tem três vidas
| Quando | O que a pessoa quer | O que mostrar primeiro |
|---|---|---|
| antes | saber se vai, e se inscrever | data, lugar, preço, botão |
| durante | saber o que está acontecendo **agora** | a programação do dia, com a sala |
| depois | rever, e saber do próximo | fotos, materiais, aviso da próxima edição |

Quase todo site de evento é feito só para a primeira. No dia seguinte, a contagem fica negativa, e o botão "inscreva-se" leva a um formulário fechado.

## Oito erros comuns, e o conserto
| Erro | O que acontece | Conserto |
|---|---|---|
| contagem sem fim | mostra −1 dia depois da data | três estados: antes, durante, depois |
| mês de 30 dias | 120 dias viram "4 meses", e faltam 3 meses e 28 dias | contar só em dias |
| data sem fuso | cada país conta até uma hora diferente | escrever o fuso: `-03:00` |
| item de menu que só responde ao mouse | o teclado não chega nele | `<a href="#programacao">` |
| descrição com o ano antigo | o buscador mostra a edição passada | data num lugar só do código |
| `lang="en"` em página em português | o leitor de tela lê com sotaque inglês | `lang="pt-BR"` |
| carrossel que não para | cansa e atrapalha a leitura | botão de pausa, e parado para quem pediu menos movimento |
| texto alternativo "Slide 3" | não diz nada | descrever, ou `alt=""` se for enfeite |

E um que não aparece na tela: um `return` vazio esquecido antes da tabela escondia a programação inteira. O código estava lá, o build passava, e ninguém via. **Abra a página e procure cada seção, uma por uma.**

## Exemplo completo: a Feira do Livro
A feira é em 15 de maio de 2027, das 9h às 18h, em Juiz de Fora.

**A data mora num lugar só**, com o fuso:

```js
const FEIRA = {
  inicio: new Date('2027-05-15T09:00:00-03:00'),
  fim: new Date('2027-05-15T18:00:00-03:00'),
};

function contagem(agora, { inicio, fim }) {
  if (agora >= fim) return { estado: 'depois' };
  if (agora >= inicio) return { estado: 'durante' };
  const minutos = Math.ceil((inicio - agora) / 60000);
  return {
    estado: 'antes',
    dias: Math.floor(minutos / 1440),
    horas: Math.floor((minutos % 1440) / 60),
    minutos: minutos % 60,
  };
}
```

Sem o `-03:00`, o JavaScript lê a hora como a do aparelho. Quem abrisse em Lisboa veria a contagem terminar quatro horas antes.

**Confira três momentos:**

| Agora | Resultado |
|---|---|
| 13/05, 8h30 | faltam 2 dias, 0 h e 30 min |
| 15/05, 9h em ponto | durante |
| 15/05, 18h em ponto | depois |

**A programação é uma lista**, e a tela pergunta o que está acontecendo:

| Início | Fim | Sala | Atividade |
|---|---|---|---|
| 09:00 | 10:00 | Pátio | Abertura |
| 10:00 | 11:30 | Sala 1 | Oficina de cordel |
| 10:30 | 11:30 | Sala 2 | Roda de leitura |
| 13:00 | 14:00 | Sala 1 | Troca de livros |

```js
const agoraNaFeira = (lista, hora) => lista.filter((a) => a.inicio <= hora && hora < a.fim);

function choques(lista) {
  const pares = [];
  lista.forEach((a, i) => lista.slice(i + 1).forEach((b) => {
    if (a.sala === b.sala && a.inicio < b.fim && b.inicio < a.fim) pares.push([a.nome, b.nome]);
  }));
  return pares;
}
```

Comparar horas como texto funciona porque todas têm dois dígitos: "09:00" vem antes de "10:00". Com "9:00", a comparação falha.

`choques` roda **antes** de publicar. Duas atividades na mesma sala e na mesma hora são o erro mais caro da programação, e uma linha de teste acha.

## A contagem não precisa de segundos
Atualizar a cada segundo gasta bateria e não ajuda ninguém a decidir. Uma vez por minuto basta. E não a ponha numa região que o leitor de tela anuncia sozinho: ele falaria sem parar.

## Imagem de abertura
Quatro tamanhos da mesma foto só ajudam se o navegador puder **escolher um**. Mandar carregar os quatro antes de tudo faz o contrário. Use `srcset` com larguras diferentes, e adiante só a que vai aparecer.

## Nomes e fotos de quem participa
Palestrante autorizou para aquele evento. Guarde a autorização, combine até quando a foto fica no ar e tenha um contato para pedir a retirada. Num repositório público, a foto fica no histórico mesmo depois de apagada.

## Passo a passo
1. Escreva data, hora, fuso e lugar num arquivo só.
2. Faça as três versões da abertura e teste mudando o "agora".
3. Ponha a programação em lista e rode a busca por choques.
4. Navegue só com Tab, do menu ao botão.
5. Confira título, descrição e imagem de compartilhamento.
6. Marque, na sua agenda, o dia de trocar para "depois".

## Exercícios resolvidos
### 1. Às 10h45, o que `agoraNaFeira` mostra?

<details>
<summary>Resposta do exercício 1</summary>

Oficina de cordel e Roda de leitura.

</details>

### 2. E às 11h30 em ponto?

<details>
<summary>Resposta do exercício 2</summary>

Nada: o fim não conta. A tela deve dizer o próximo: "Troca de livros, 13h, Sala 1".

</details>

### 3. Entrou "Contação de histórias", na Sala 1, das 11h às 12h. Há choque?

<details>
<summary>Resposta do exercício 3</summary>

Há, com a Oficina de cordel: 11h é antes de 11h30, e 10h é antes de 12h.

</details>

### 4. E se ela for das 11h30 às 12h30?

<details>
<summary>Resposta do exercício 4</summary>

Não há: uma acaba quando a outra começa. Na vida real, deixe dez minutos para trocar a sala.

</details>

### 5. São 9h em Juiz de Fora. Que horas são em Manaus?

<details>
<summary>Resposta do exercício 5</summary>

**8h.** Numa transmissão, escreva "9h, horário de Brasília".

</details>

### 6. Faltam 120 dias. Por que não escrever "4 meses"?

<details>
<summary>Resposta do exercício 6</summary>

Porque mês não tem tamanho fixo. De 1º de agosto a 29 de novembro são 120 dias, e no calendário são 3 meses e 28 dias.

</details>

### 7. O endereço `/assets` manda guardar tudo por um ano. Troquei a foto e ninguém vê a nova. Por quê?

<details>
<summary>Resposta do exercício 7</summary>

O navegador obedeceu e usa a guardada. Guardar por um ano só serve para arquivo cujo **nome muda** quando o conteúdo muda.

</details>

### 8. O ícone do Discord tem o texto alternativo "LinkedIn". Quem percebe?

<details>
<summary>Resposta do exercício 8</summary>

Só quem usa leitor de tela, que clica e cai no lugar errado. Por isso o teste precisa ouvir a página, ou ler os nomes dos links.

</details>

### 9. O evento foi ontem. O que muda primeiro?

<details>
<summary>Resposta do exercício 9</summary>

O botão. "Inscreva-se" vira "Avise-me da próxima", ou some.

</details>

## Para fazer hoje
- [ ] A data está num lugar só, com fuso.
- [ ] Mudei o "agora" para o dia seguinte, e a página fez sentido.
- [ ] Achei todas as seções abrindo a página, e não lendo o código.
