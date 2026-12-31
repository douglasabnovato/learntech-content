# O que a tela conta de você

As três irmãs precisavam de mais uma pessoa. Chegaram 22 currículos.

— Este aqui tem foto na praia, bebendo — disse a Marli, com o celular na mão.

— E daí? — disse a Zuleica. — Eu também tenho. Ele sabe cortar papel?

Ninguém tinha perguntado.

**Para quem é.** Para quem vai ser escolhido e quer ver a mesa do outro lado, e para quem escolhe. **Para ir mais fundo:** responder aos testes, em [Testes de perfil](https://douglasabnovato.github.io/career/guias/testes-de-perfil.html); arrumar as suas páginas, em [Marca pessoal](https://douglasabnovato.github.io/career/guias/marca-pessoal.html); preparar histórias, em [Entrevistas](https://douglasabnovato.github.io/career/guias/entrevistas.html).

## A ideia central: escolher é prever, com pouca informação

Quem contrata tenta adivinhar como alguém vai trabalhar. Cada pista ajuda um pouco, e engana um pouco:

| Pista | O que mostra | Onde engana |
|---|---|---|
| **rede social** | o que a pessoa decidiu mostrar, ou o que outros mostraram dela | parece dizer muito, mas não fala do trabalho |
| **conversa solta** | simpatia | gostamos de quem se parece conosco |
| **teste de perfil** | como a pessoa se descreve | não mede se faz bem |
| **amostra de trabalho** | se a pessoa faz uma tarefa parecida com a real | custa tempo; tem de ser curta |
| **entrevista com as mesmas perguntas** | permite comparar | ainda depende de quem dá nota |

Fazer a todos [as mesmas perguntas, na mesma ordem](https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/) dá a cada pessoa a mesma chance, e deixa comparar as respostas.

### O que são os perfis?

Muitos testes usam quatro letras ou cores. Um dos mais usados em empresas, o DISC, vem de ideias do psicólogo William Marston, dos anos 1920. A pessoa responde sobre si mesma, e sai uma descrição dela. Uma empresa de testes [avisa que ele não prevê o desempenho no trabalho](https://www.criteriacorp.com/blog/why-you-shouldnt-use-the-disc-for-hiring). Ela vende um teste concorrente, então vale olhar a outra prova que traz: um dos próprios editores do DISC não o recomenda para escolher candidatos.

Podem servir para começar uma conversa numa equipe. **Não servem para eliminar uma pessoa.** Ninguém é uma cor.

## O que uma rede mostra, sem querer

Religião, família, saúde, política, bairro, gravidez. Nada disso diz se alguém trabalha bem, e muito disso **não pode** pesar na escolha. Depois de ver, é difícil desver. Por isso a Zuleica propôs uma regra: só se olha o que a pessoa **indicou**, e que tem a ver com a vaga.

Do outro lado, quem procura trabalho pode:

- pesquisar o próprio nome, sem entrar na conta;
- separar o que é público do que é para amigos;
- pôr à vista o que ajuda: um trabalho pronto vale mais que dez adjetivos;
- lembrar que não ter rede social não é defeito.

## Exemplo completo: a escolha, de novo

**1. O que a pessoa vai fazer?** Cortar, dobrar, atender e avisar quando algo der errado.

**2. Uma amostra curta.** Quinze minutos: dobrar dez folhetos e achar dois erros num convite.

**3. As mesmas quatro perguntas a todos.** Uma delas: "conte de um dia em que algo saiu errado, e o que você fez".

**4. Ficaram três.** Saiu quem não podia no horário da loja, quem não quis fazer a amostra e quem se saiu mal nela. O motivo de cada um foi anotado.

**5. Cada irmã deu nota sozinha, antes de conversar.** O programa avisa quando as notas de um critério diferem em 3 pontos ou mais.

```js
const pesos = { amostra: 4, entrevista: 3, experiencia: 1 };
const notas = {
  A: { amostra: [4, 5, 4], entrevista: [3, 3, 4], experiencia: [5, 5, 5] },
  B: { amostra: [5, 5, 4], entrevista: [4, 4, 5], experiencia: [1, 1, 1] },
  C: { amostra: [2, 3, 2], entrevista: [5, 2, 5], experiencia: [3, 3, 3] },
};
const media = (v) => v.reduce((s, x) => s + x, 0) / v.length;
for (const [pessoa, n] of Object.entries(notas)) {
  const total = Object.keys(pesos).reduce((s, c) => s + pesos[c] * media(n[c]), 0);
  const discordam = Object.keys(n).filter((c) => Math.max(...n[c]) - Math.min(...n[c]) >= 3);
  console.log(`${pessoa}: ${total.toFixed(1)}${discordam.length ? '; conversar sobre ' + discordam.join(', ') : ''}`);
}
```
```tela
A: 32.3
B: 32.7
C: 24.3; conversar sobre entrevista
```

**6. Olharam a discordância.** Em C, as notas da entrevista foram 5, 2 e 5. A Neide podia ter ouvido algo que as outras não ouviram, ou dado nota com outra régua. A conversa valia mais que a média.

**7. Conversaram de novo com A e B, e escolheram B.** O motivo ficou escrito.

**8. Responderam aos 22.** Uma linha basta. Quem esperou merece saber.

## Quando um programa escolhe

Algumas empresas usam programas para separar currículos. Alguns seguem regras escritas por alguém; outros aprendem com as escolhas do passado. Nesse segundo caso, se antes só se contratava gente de um bairro, o programa pode aprender o bairro, mesmo por uma pista indireta. Quem programa isso precisa medir **quem fica de fora**. Quem foi recusado por uma máquina, sozinha, pode pedir explicação e revisão: veja os seus direitos em [Quando o sistema erra com alguém](/disciplinas/sistemas-de-informacao-e-sociedade/quando-o-sistema-erra-com-alguem).

## Passo a passo: escolher com justiça

1. Escreva as tarefas do primeiro mês.
2. Tire da vaga o que não é preciso.
3. Crie uma amostra curta, igual para todos. Trabalho de verdade se paga.
4. Faça as mesmas perguntas.
5. Dê nota em separado, com um exemplo do que vale 1 e do que vale 5.
6. Não procure a vida da pessoa.
7. Guarde os dados só pelo tempo necessário, e responda a todos.

## Para fazer hoje

- [ ] Pesquise o seu nome sem entrar na conta e anote uma coisa que quer mostrar e uma que quer guardar.
