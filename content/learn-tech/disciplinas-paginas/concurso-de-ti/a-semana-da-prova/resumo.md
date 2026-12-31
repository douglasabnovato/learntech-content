# A semana da prova

Sexta à noite, a Jordana achou um assunto que nunca tinha visto. Fez café. "Dá tempo!"

O irmão apagou a luz da cozinha.

— Dá tempo de dormir.

**Para quem é.** Para quem chega à prova cansado, atrasado ou sem saber o que levar.

## A ideia central: a última semana protege o que você já sabe

Uma semana não cobre um edital. Mas uma noite ruim, um documento esquecido ou o cartão mal preenchido podem estragar meses.

| Quando | O que fazer | O que evitar |
|---|---|---|
| 7 a 4 dias antes | rever o caderno de erros; um treino com tempo | começar matéria grande |
| 3 e 2 dias antes | ver o local, o caminho e a condução | descobrir no dia que a rua fecha |
| véspera | separar documento, caneta e água, como o edital permite | estudar até tarde |
| dia | sair cedo, ler as instruções da capa | comparar resposta no intervalo |

**O que levar está no edital:** o documento aceito, a cor da caneta, o que é proibido. Celular que toca na sala pode eliminar.

## Exemplo completo: a conta do relógio

Exemplo nosso: 50 questões em 4 horas. A Jordana separa 30 minutos para passar as respostas ao cartão e 20 para rever.

```js
const minutos = 4 * 60;
const livres = minutos - 30 - 20;
const porQuestao = livres / 50;
console.log(`${livres} minutos para 50 questões`);
console.log(`${porQuestao.toFixed(1).replace('.', ',')} minutos por questão`);
console.log(`na metade do tempo livre, questão ${Math.floor(livres / 2 / porQuestao)}`);
```
```tela
190 minutos para 50 questões
3,8 minutos por questão
na metade do tempo livre, questão 25
```

Ela faz a prova em voltas:

1. **primeira volta:** só o que sai logo; o resto ganha um sinal na margem;
2. **segunda volta:** as marcadas, da mais fácil à mais difícil;
3. **no fim:** as que ficaram, pela regra do chute.

Questão que passou de 6 minutos espera a próxima volta. No exemplo, todas as questões valem o mesmo. No seu edital, confira o peso antes de escolher a ordem.

**Cartão de respostas:** confira o número a cada cinco. Quem pula uma questão e não pula no cartão desloca todas as seguintes.

### Depois da prova

Guarde o caderno, se puder levar. Quando sair o gabarito, confira. Se achar uma questão com duas respostas certas ou nenhuma, há o **recurso**: um pedido curto, com a prova do erro, dentro do prazo do edital.

E cuidado com quem escreve oferecendo gabarito, vaga garantida ou cobrando taxa por mensagem. Pague só pelo caminho indicado no site oficial. Usar ou divulgar indevidamente conteúdo sigiloso de concurso, para beneficiar a si ou a outra pessoa, é crime: está no artigo 311-A do Código Penal, incluído pela [Lei 12.550](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12550.htm).

## Passo a passo: a véspera

1. Ponha documento e caneta na bolsa, e a bolsa na porta.
2. Leia de novo a página do edital sobre o dia da prova.
3. Combine a condução e um plano B.
4. Veja o caderno de erros por meia hora, e feche.
5. Coma o que você já conhece.
6. Durma.

## Para fazer hoje

- [ ] Calcular os minutos por questão da prova que você quer fazer.
