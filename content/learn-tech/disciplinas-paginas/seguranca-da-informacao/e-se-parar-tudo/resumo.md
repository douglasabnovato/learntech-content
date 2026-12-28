# E se parar tudo?

Às dez da manhã, o servidor da clínica não ligou. Havia cópia, e boa. Só que o técnico estava de férias, a senha da cópia estava no servidor, e a agenda do dia, também. Oito donos com seus bichos esperavam. A cópia salva os dados. **Quem salva o dia é o plano.**

**Para quem é.** Quem já tem cópias e quer saber o que vem depois. Quanto dado se aceita perder e em quanto tempo voltar estão em [A fila não avisa antes de explodir](/disciplinas/introducao-a-analise-de-sistemas/a-fila-nao-avisa-antes-de-explodir), com as contas. **Para ir mais fundo:** quem avisar num vazamento, em [Uma regra que dá para cumprir](/disciplinas/redes-e-seguranca/uma-regra-que-da-para-cumprir).

## A ideia central: o que não pode parar?
"Tudo é urgente" não ajuda às dez da manhã. Pergunte, para cada serviço: **depois de quanto tempo parado isso vira um problema grave?**

| Serviço | Grave depois de | Sem sistema, dá para |
|---|---|---|
| atender emergência | já | usar ficha de papel |
| saber a dose dos remédios | 1 hora | usar a tabela impressa |
| agenda | 4 horas | ligar para os do dia |
| cobrar | 1 dia | anotar e cobrar depois |
| relatórios do mês | 2 semanas | esperar |

Isso se chama **análise de impacto no negócio**. Quem responde é quem atende, e não só quem cuida dos computadores. A coluna da direita costuma salvar mais do que qualquer máquina.

## Exemplo completo: em que ordem religar?
A agenda é importante, mas não funciona sem o banco, que não funciona sem o servidor. E ela ainda precisa da internet. A ordem sai das **dependências**, começando pelo mais urgente:

```js
const servicos = {
  internet: { precisa: [], horas: 1 },
  servidor: { precisa: [], horas: 2 },
  banco: { precisa: ['servidor'], horas: 1 },
  fichas: { precisa: ['banco'], horas: 0.5, grave: 1 },
  agenda: { precisa: ['banco', 'internet'], horas: 0.5, grave: 4 },
  cobranca: { precisa: ['banco', 'internet'], horas: 1, grave: 24 },
};
const feitos = [];
let relogio = 0;
function religar(nome) {
  if (feitos.includes(nome)) return;
  servicos[nome].precisa.forEach(religar);
  relogio += servicos[nome].horas;
  feitos.push(nome);
  const { grave } = servicos[nome];
  if (grave) console.log(`${nome}: pronto em ${relogio} h, grave em ${grave} h ${relogio <= grave ? 'ok' : 'NÃO DÁ TEMPO'}`);
}
['fichas', 'agenda', 'cobranca'].forEach(religar);
console.log(feitos.join(' > '));
```
```tela
fichas: pronto em 3.5 h, grave em 1 h NÃO DÁ TEMPO
agenda: pronto em 5 h, grave em 4 h NÃO DÁ TEMPO
cobranca: pronto em 6 h, grave em 24 h ok
servidor > banco > fichas > internet > agenda > cobranca
```

As horas supõem **uma pessoa**, uma coisa por vez. O programa mostrou o buraco: as fichas voltam em 3 horas e meia, e o grave começa em 1. A agenda também passa do limite, por uma hora. Há três saídas:

1. **Trabalhar sem:** a tabela de doses impressa, com a data, trocada **sempre que uma dose mudar**.
2. **Voltar mais rápido:** uma máquina de reserva já pronta. A agenda passa a caber no prazo. As fichas, ainda não.
3. **Mudar a resposta:** o dono do negócio aceita, por escrito, 4 horas para as fichas e 5 para a agenda.

A primeira custa uma folha.

## Quatro planos, uma pasta
Os livros falam em quatro planos. São quatro perguntas:

| Plano | Pergunta |
|---|---|
| **contingência** | o que fazer nos **primeiros minutos**? |
| **administração de crise** | **quem** decide, quem fala com clientes e família? |
| **continuidade operacional** | como **trabalhar** enquanto não volta? |
| **recuperação de desastre** | como **voltar** ao normal? |

Numa equipe pequena, cabem em duas páginas. O conjunto é o **plano de continuidade de negócios** (PCN).

O que não pode faltar na folha:

- telefones, **inclusive os de fora:** luz, internet, fornecedor, vizinho;
- quem decide, e quem decide se essa pessoa não atender;
- onde está a cópia, e onde está a **chave** da cópia: o lugar e quem tem acesso, **nunca a senha**;
- a ordem de religar;
- a frase pronta para os clientes;
- a data do último ensaio.

E a folha existe **em papel**, em dois lugares. Pessoas vêm primeiro, e o servidor que espere. O número dos bombeiros é o [193](tel:193): ponha na folha também.

## Ensaiar
Um plano nunca ensaiado é uma história bonita. Comece pela mesa:

> "São dez da manhã. O servidor não liga. Téo, o que você faz agora?"

Leia o plano em voz alta e siga **ao pé da letra**. Os buracos aparecem em dez minutos: um telefone antigo, uma senha que ninguém tem. Depois, um ensaio de verdade, voltando a cópia em outra máquina, com relógio.

Cada ensaio e cada susto terminam igual: o que mudar na folha?

## Passo a passo: a folha de emergência
1. Liste os serviços e, com quem atende, responda "grave depois de quanto?".
2. Desenhe quem depende de quem.
3. Escreva o jeito de trabalhar sem cada um.
4. Preencha os itens que não podem faltar.
5. Imprima duas. Uma fica fora dali.
6. Ensaie na mesa este mês, e com a máquina neste semestre.
7. Reveja quando alguém sai, quando um sistema muda e depois de cada susto.

Quer um roteiro maior? A norma do assunto é a ISO 22301, hoje na [edição de 2019](https://en.wikipedia.org/wiki/ISO_22301). Nos serviços de TI, a biblioteca **ITIL** trata da mesma preocupação: combinar com o negócio o que precisa voltar, e em quanto tempo.

## Para fazer hoje
- [ ] Escreva num papel três telefones de que você precisaria se o celular sumisse agora. Guarde na carteira.
