# O que vale a pena proteger

A clínica veterinária da Nair tem uma gaveta trancada com os recibos. A lista de clientes, com endereço e horário em que cada um viaja, está colada na parede da recepção. Nair protegeu o que **parecia** importante. Antes de comprar qualquer proteção, é preciso saber o que se tem.

**Para quem é.** Primeira leitura, sem nada antes. **Para ir mais fundo:** sigilo, integridade e disponibilidade virando regra de equipe, em [Uma regra que dá para cumprir](/disciplinas/redes-e-seguranca/uma-regra-que-da-para-cumprir).

## A ideia central: proteja a informação, e não a caixa
`14, 9, 22` são **dados**. "A casa da rua 9 fica vazia de 14 a 22" é **informação**: alguém age por causa dela. O valor aparece quando se sabe do que se trata.

Três perguntas mostram o estrago possível:

| Se a informação… | Perde-se | Na clínica |
|---|---|---|
| for vista por quem não devia | **confidencialidade** | o endereço de quem viajou |
| for mudada por engano ou má-fé | **integridade** | a dose do remédio |
| não estiver lá na hora | **disponibilidade** | a ficha, durante uma emergência |

E três perguntas completam:

- **Autenticidade:** veio mesmo de quem diz?
- **Não repúdio:** quem fez pode negar depois?
- **Legalidade:** a lei deixa guardar isto, assim, por este tempo?

Repare que a mesma informação pode pesar muito numa coluna e nada em outra. A tabela de preços é pública. Mas ai de quem conseguir **mudá-la**.

## A vida de uma informação
Ela nasce, viaja, é usada, é guardada e morre. Em cada etapa há uma porta:

| Etapa | A porta aberta |
|---|---|
| criar | pedir mais do que precisa |
| levar | mandar a ficha pelo grupo de mensagens |
| usar | tela virada para a sala de espera |
| guardar | planilha aberta a todos, para sempre |
| descartar | computador velho doado com o disco dentro |

A última é a mais esquecida. Apagar um arquivo, em geral, só tira o nome dele da lista: o conteúdo continua no disco até outra coisa ocupar o lugar.

## Exemplo completo: o inventário da clínica
Liste o que existe e dê uma nota de 0 a 3 para cada perda. **A pior nota manda.** A média esconderia o perigo.

```js
const itens = [
  { nome: 'tabela de preços', sigilo: 0, integridade: 2, falta: 1 },
  { nome: 'endereço dos clientes', sigilo: 3, integridade: 1, falta: 1 },
  { nome: 'dose dos remédios', sigilo: 1, integridade: 3, falta: 3 },
  { nome: 'fotos da festa', sigilo: 1, integridade: 0, falta: 0 },
];
const CUIDADO = ['livre', 'comum', 'reforçado', 'máximo'];
for (const { nome, ...notas } of itens) {
  const pior = Math.max(...Object.values(notas));
  const motivo = Object.keys(notas).filter((k) => notas[k] === pior).join(' e ');
  console.log(`${nome}: ${CUIDADO[pior]} (${motivo})`);
}
```
```tela
tabela de preços: reforçado (integridade)
endereço dos clientes: máximo (sigilo)
dose dos remédios: máximo (integridade e falta)
fotos da festa: comum (sigilo)
```

O **motivo** vale mais que a nota. Endereço pede esconder. Dose pede conferir quem muda e ter cópia à mão. Cuidado "máximo" não é a mesma coisa nos dois.

## Não ter também protege
A ficha antiga pedia a profissão do dono do bicho. Ninguém usava. Informação que não existe não vaza, não custa cópia e não precisa de regra. No Brasil, a lei de proteção de dados pede justamente que se use só o **necessário** para o objetivo.

## Passo a passo: comece pela lista
1. Ande pelo lugar e anote onde há informação: papel, celular, planilha, sistema, cabeça de alguém.
2. Para cada uma, escreva quem é o dono e quem usa.
3. Dê as três notas e fique com a pior.
4. Escreva por quanto tempo guardar, e como descartar.
5. Separe o que não faz falta. Veja antes se alguma lei manda guardar, e por quanto tempo. Só então descarte direito.

## Para fazer hoje
- [ ] Liste cinco informações que você guarda no celular. Dê as três notas. Qual delas você nem precisava ter?
