# Resolver questão e aprender com o erro

A Jordana leu o capítulo de Redes duas vezes. Grifou de amarelo. Entendeu tudo.

No dia seguinte, tentou uma questão. Não saiu nada.

"Mas eu li isso **ontem**!"

**Para quem é.** Para quem lê muito e acerta pouco. **Para ir mais fundo:** famílias de questões de lógica, no guia [Raciocínio lógico em testes de seleção](https://douglasabnovato.github.io/career/guias/raciocinio-logico.html).

## A ideia central: lembrar é um treino

Reconhecer um texto é fácil. Buscar a resposta na cabeça é outra coisa, e é isso que a prova pede.

Num [estudo de 2006 (em inglês, PDF)](https://learninglab.psych.purdue.edu/downloads/2006/2006_Roediger_Karpicke_PsychSci.pdf), um grupo leu um texto num só período e, em outros três, **tentou lembrar** o que leu. Outro grupo passou os quatro períodos lendo. Uma semana depois, o primeiro lembrava 61% das ideias, e o segundo, 40%. Só que, cinco minutos depois do estudo, quem releu estava na frente. Por isso reler engana.

[Outro estudo (em inglês, PDF)](https://files.eric.ed.gov/fulltext/ED505660.pdf) mudou o intervalo entre estudar e rever. Rever cedo demais rendeu menos, e tarde demais também. Quanto mais longe a prova, maior podia ser o intervalo.

Errar no treino faz parte. O que se faz com o erro muda conforme o tipo:

| O erro foi… | Sinal | O que fazer |
|---|---|---|
| de conteúdo | "nunca vi isso" | voltar ao assunto, no texto |
| de memória | "eu sabia!" | pôr na revisão |
| de leitura | "não vi o **exceto**" | sublinhar o que a pergunta pede |
| de conta ou distração | "fiz 7 × 8 = 54" | refazer no papel, conferir no fim |
| de chute certo | "acertei sem saber" | tratar como erro |

O último engana mais. No papel, aparece como acerto.

## Exemplo completo: o caderno de erros

A cada erro, a Jordana escreve quatro linhas:

> **Assunto:** máscara de rede.
> **O que marquei e por quê:** 16 endereços para uso numa rede /28, porque 2⁴ = 16.
> **O certo:** 14. O primeiro é o da rede, e o último, o de aviso a todos.
> **Tipo:** conteúdo.

Ela não copia a questão inteira. Escreve a **ideia** que faltou.

Depois, marca três voltas. O programa dá as datas:

```js
const voltas = [1, 7, 21];
function revisoes(dia) {
  return voltas.map((n) => {
    const d = new Date(`${dia}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(8, 10) + '/' + d.toISOString().slice(5, 7);
  });
}
console.log(revisoes('2027-02-10').join(', '));
```
```tela
11/02, 17/02, 03/03
```

Os intervalos de 1, 7 e 21 dias são uma escolha nossa, fácil de lembrar. Não são um número mágico. Errou na volta? Comece as três de novo.

### Chutar ou deixar em branco?

Depende da regra. Em algumas provas, a questão errada **tira** ponto. O edital diz.

```js
const media = (chance, acerto, erro) => (chance * acerto + (1 - chance) * erro).toFixed(2).replace('.', ',');
console.log('5 opções, erro não desconta:', media(1 / 5, 1, 0));
console.log('certo ou errado, erro tira 1:', media(1 / 2, 1, -1));
console.log('a mesma, com 70% de certeza:', media(0.7, 1, -1));
console.log('5 opções, erro tira 1:', media(1 / 5, 1, -1));
```
```tela
5 opções, erro não desconta: 0,20
certo ou errado, erro tira 1: 0,00
a mesma, com 70% de certeza: 0,40
5 opções, erro tira 1: -0,60
```

Se o erro não desconta, não deixe nada em branco. Se desconta, faça a conta com a regra do **seu** edital. No certo ou errado que tira 1, o chute no escuro, em média, não ganha nada; com mais razão para um lado, marcar compensa em média. Com cinco opções e desconto de 1, o chute no escuro **perde**. Em uma questão só, tudo pode acontecer.

## Passo a passo: uma hora de questões

1. Resolva dez, sem consultar. Marque as que foram no chute.
2. Corrija todas, inclusive as certas.
3. Classifique cada erro pela tabela.
4. Escreva a ideia que faltou, com as suas palavras.
5. Explique uma delas em voz alta, sem olhar.
6. Marque as voltas no calendário.

## Para fazer hoje

- [ ] Resolver cinco questões, corrigir e escrever o tipo de cada erro.
