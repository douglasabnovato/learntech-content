# Automação de marketing para quem programa: o lembrete da primeira aula

**O que é.** Uma automação pequena vista por dentro: o que a dispara, o que ela espera, quando para, e como importar uma planilha de contatos sem estragar a base.

**Para quem.** Quem programa e vai cuidar das mensagens de uma escola, de uma loja ou de um evento.

**O que foi lido.** O texto das anotações de um curso sobre uma ferramenta de automação, feitas em 2025. Elas têm muitas imagens de tela, que não foram abertas. De lá vieram o tema, as peças e o ponto da importação. O exemplo, o código e os exercícios são nossos.

**De qual site é.** Este texto é do [Tools](https://douglasabnovato.github.io/tools), o site de ferramentas do LearnTech, e mora aqui na Biblioteca.

## A ideia central: eventos, regras e dados
Uma ferramenta de automação envia a mensagem certa quando algo acontece. Para quem programa, são peças conhecidas:

| Peça | Para o marketing | Para quem programa |
|---|---|---|
| Contatos | a lista | uma tabela com uma chave única |
| Conteúdo | o e-mail, a mensagem | um modelo com variáveis |
| Jornada | o caminho do cliente | uma máquina de estados |
| Relatório | abriu, clicou, comprou | registros de eventos |

A jornada acompanha a pessoa, da curiosidade à volta:

1. **Inspiração:** a pessoa descobre. Ofereça conteúdo útil.
2. **Pesquisa:** compara. Mostre casos e responda às dúvidas.
3. **Decisão:** escolhe. Facilite falar com alguém.
4. **Depois da compra:** usa. Ajude, e só então peça uma opinião.

## Exemplo completo: menos faltas na primeira aula
Uma escola quer que mais gente apareça na primeira aula. A jornada, em português:

```text
QUANDO alguém se inscreve
  envie a confirmação
  espere até 24 horas antes da aula
  SE cancelou, pare
  envie o lembrete
QUANDO a aula termina
  SE veio, envie o material
  SENÃO, ofereça outra data
```

Em código, não é preciso "esperar". De hora em hora, pergunte para cada inscrição: **o que falta mandar agora?** Os tempos estão em horas:

```js
function proximaMensagem(p, agora) {
  if (p.saiuDaLista || p.cancelou) return null;
  const falta = (nome) => !p.enviadas.includes(nome);
  const horas = p.aula - agora;

  if (horas > 0 && falta('confirmação')) return 'confirmação';
  if (horas > 0 && horas <= 24 && falta('lembrete')) return 'lembrete';
  if (p.veio === true && falta('material')) return 'material';
  if (p.veio === false && falta('outra data')) return 'outra data';
  return null;
}
```

Quem chama a função envia a mensagem e põe o nome dela em `enviadas`. É essa lista que impede o envio repetido. Para uma aula na hora 100:

| Hora | O que aconteceu | Mensagem |
|---|---|---|
| 10 | inscreveu-se | confirmação |
| 11 | nada | nenhuma |
| 76 | faltam 24 horas | lembrete |
| 77 | nada | nenhuma |
| 102 | a presença foi marcada: veio | material |

**Quatro perguntas que evitam vexame:** e se a pessoa se inscrever duas vezes? E se cancelar cinco minutos antes do envio? E se o fuso for outro? E se ela já pediu para sair da lista? As respostas estão nos exercícios.

## Importar uma planilha sem estragar a base
1. Escolha a chave: um código, e não o nome.
2. Padronize datas, telefones e codificação do texto.
3. Teste com 5 linhas suas.
4. Confira os totais: lidas = novas + atualizadas + recusadas.
5. Só importe quem **permitiu** o contato, e registre quando.

```js
const dataReal = (texto) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(texto)) return false;
  const d = new Date(texto);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(texto);
};

function motivoParaRecusar(codigo, permitiu, data, hoje) {
  if (!codigo) return 'sem código';
  if (permitiu !== 'sim') return 'não permitiu';
  if (data && !dataReal(data)) return 'data fora do formato 2027-01-31';
  if (data > hoje) return 'data no futuro';
  return null;
}

function importar(base, linhas, hoje) {
  const conta = { lidas: 0, novas: 0, atualizadas: 0, recusadas: [] };
  for (const l of linhas) {
    conta.lidas++;
    const codigo = l.codigo.trim();
    const data = (l.permitiuEm ?? '').trim();
    const motivo = motivoParaRecusar(codigo, l.permitiu, data, hoje);
    if (motivo) {
      conta.recusadas.push({ linha: conta.lidas, motivo });
      continue;
    }
    const antes = base.get(codigo);
    if (antes) conta.atualizadas++;
    else conta.novas++;
    const permitiuEm = [antes?.permitiuEm, data].filter(Boolean).sort().at(-1);
    const importadoEm = antes?.importadoEm ?? hoje;
    base.set(codigo, { ...antes, nome: l.nome.trim(), permitiuEm, importadoEm });
  }
  return conta;
}
```

O `...antes` guarda o que já se sabia. Sem ele, quem saiu da lista voltaria a receber mensagens só porque estava na planilha.

O `permitiuEm` é a data em que a pessoa aceitou. Se a planilha e a base trazem datas diferentes, fica **a mais nova**: uma planilha antiga não apaga um aceite recente. Se nenhuma das duas tem a data, o campo fica vazio. O `importadoEm` guarda o dia da **primeira** importação e só prova que o aceite veio **até ali**: peça a data a quem montou a planilha.

A data precisa vir como `2027-01-31`, com o ano primeiro. **Uma linha com `31/12/2020`, o jeito mais comum numa planilha brasileira, é recusada inteira, com o motivo:** escreva `2020-12-31` na planilha e importe de novo. Também são recusados um dia que não existe, como `2027-02-30`, e uma data no futuro. Sem essa conferência, `31/12/2020` venceria `2027-01-15`, porque o código compara letra por letra, e "3" vem depois de "2". Cada recusada diz o número da linha, contando a partir da primeira linha de dados.

Quem saiu da lista continua fora, mesmo com uma data nova: para voltar, a própria pessoa precisa pedir. O que mais guardar está em [LGPD nas comunicações de CRM](/blog/lgpd-nas-comunicacoes-de-crm).

## O que medir
Abertura é um número fraco: há programas de e-mail que carregam as imagens sozinhos. Prefira o que importa ao objetivo. No exemplo, é a presença na aula. Compare com um grupo que não recebeu o lembrete.

Para ver a permissão e os números com mais calma, leia [Marketing Cloud](/biblioteca/marketing-cloud).

## Exercícios resolvidos
### 1. "Quem comprou há 30 dias e não voltou recebe um cupom." Qual é o evento, qual é a regra e quais são os dados?

<details>
<summary>Resposta do exercício 1</summary>

Evento: completaram-se 30 dias da compra. Regra: não houve outra compra, e a pessoa aceita mensagens. Dados: a data da última compra e a permissão. Falta uma decisão: quantas vezes o mesmo cliente pode ganhar o cupom?

</details>

### 2. A pessoa se inscreveu duas vezes na mesma aula. Como evitar duas confirmações?

<details>
<summary>Resposta do exercício 2</summary>

A chave da inscrição é **a pessoa e a aula, juntas**. A segunda inscrição acha a primeira e não cria outra. Faça o banco recusar a repetição, com uma restrição de valor único: dois cliques quase juntos passam por uma conferência feita só no código.

</details>

### 3. Alguém cancelou cinco minutos antes do lembrete. Ele sai?

<details>
<summary>Resposta do exercício 3</summary>

**Não**, se a função for chamada na hora do envio, porque a primeira linha olha o cancelamento. Sairia se a lista do dia fosse montada de manhã e enviada à noite sem olhar de novo.

</details>

### 4. Alguém se inscreve 2 horas antes da aula. O que recebe?

<details>
<summary>Resposta do exercício 4</summary>

A **confirmação**, e na hora seguinte o **lembrete**: duas mensagens quase iguais. Conserto: se faltam menos de 24 horas, ponha o horário na confirmação e marque as duas como enviadas.

</details>

### 5. A aula é às 19h em Brasília, e o servidor usa o horário UTC. Que hora ele guarda?

<details>
<summary>Resposta do exercício 5</summary>

**22h**. Escreva o fuso junto da hora, e deixe a conta para o computador:

```js
const aula = new Date('2027-03-10T19:00:00-03:00').toISOString();
```

Dá `2027-03-10T22:00:00.000Z`. Sem o `-03:00`, cada computador entende uma hora diferente.

</details>

### 6. O servidor ficou parado da hora 74 à 79. Quem devia receber o lembrete na hora 76 fica sem?

<details>
<summary>Resposta do exercício 6</summary>

**Recebe na hora 80**, quando o servidor volta: faltam 20 horas, e a regra diz "24 ou menos". Se ela dissesse "exatamente 24", o lembrete se perderia. Prefira regras que se recuperam de um atraso.

</details>

### 7. A base já tem o código A2. Importe estas seis linhas. Quanto dá cada total?

| codigo | nome | permitiu |
|---|---|---|
| A1 | Ana | sim |
| A2 | Beto | sim |
| A3 | Caio | não |
| | Duda | sim |
| A1 | Ana Reis | sim |
| A4 | Eva | sim |

<details>
<summary>Resposta do exercício 7</summary>

Lidas **6**, novas **2** (A1 e A4), atualizadas **2** (A2 e a segunda linha do A1), recusadas **2** (Caio não permitiu, e Duda está sem código). 2 + 2 + 2 = 6: a conta fecha.

</details>

### 8. Uma importação disse: 500 lidas, 310 novas, 150 atualizadas e 30 recusadas. Está tudo bem?

<details>
<summary>Resposta do exercício 8</summary>

**Não.** A soma dá 490, e **10** linhas sumiram sem aviso. Ache-as antes de continuar. Somar é barato, e pega um erro que ninguém veria.

</details>

### 9. Um contato que já estava na base aparece na planilha com "não" em `permitiu`. O que a função faz, e o que devia fazer?

<details>
<summary>Resposta do exercício 9</summary>

Ela recusa a linha, e o contato **continua recebendo**, porque a base não mudou. Devia marcar que a pessoa saiu da lista. Um "não" mais novo vale mais que um "sim" antigo.

</details>

### 10. Com lembrete, vieram 30 de 40. Sem lembrete, 24 de 40. O lembrete funcionou?

<details>
<summary>Resposta do exercício 10</summary>

Foram **75%** contra **60%**: 15 pontos, ou 6 pessoas a mais. É um bom sinal, e não uma prova, porque os grupos são pequenos. Repita com outra turma, e sorteie quem fica em cada grupo: se os mais animados forem todos para um lado, a comparação não vale.

</details>

## Para fazer hoje
- [ ] Desenhei uma jornada com um começo, uma espera, uma condição e um fim.
- [ ] Respondi às quatro perguntas do vexame.
- [ ] Conferi se os totais da minha última importação fecham.
