# As defesas do dia a dia

A clínica comprou um antivírus caro. Três meses depois, a recepção parou por causa de um programa desatualizado, e a cópia mais nova era de agosto. Defesa boa é chata: poucas coisas, feitas **sempre**, por alguém com nome.

**Para quem é.** Quem cuida de computadores, os seus ou os de uma equipe pequena. A regra 3-2-1 e a escolha de um cofre de senhas estão em [A senha que ninguém lembra](/disciplinas/redes-e-seguranca/a-senha-que-ninguem-lembra-e-a-copia-que-ninguem-testou). **Para ir mais fundo:** agendar tarefas, em [Sistemas Operacionais](/disciplinas/sistemas-operacionais-ads).

## A ideia central: rotina ganha de produto
Cinco hábitos, e o que cada um corta:

| Hábito | Corta |
|---|---|
| **atualizar** sistema, programas e roteador | a porta já conhecida |
| **fechar** o que não se usa | portas que ninguém vigia |
| **copiar** e testar a volta | o estrago do sequestro e do dedo errado |
| **treinar** gente, aos poucos | o golpe por conversa |
| **olhar** os registros | o problema que ninguém percebeu |

O antivírus entra como ajuda. Ele conhece o que já foi visto, e observa comportamento estranho. O que é novo pode passar. E ele não vê a ligação do falso irmão.

## A barreira de rede: na dúvida, não
O *firewall* lê cada pedido e decide se passa. Há duas políticas: deixar tudo, menos uma lista; ou barrar tudo, menos uma lista. Compare o que acontece com algo **que ninguém previu**:

```js
const pedidos = [
  { de: 'internet', porta: 443, o: 'site' },
  { de: 'internet', porta: 5432, o: 'banco de dados' },
  { de: 'internet', porta: 9100, o: 'impressora nova' },
];
const proibidos = [5432];
const permitidos = [443];
for (const { porta, o } of pedidos) {
  const aberta = proibidos.includes(porta) ? 'barra' : 'passa';
  const fechada = permitidos.includes(porta) ? 'passa' : 'barra';
  console.log(`${o}: política aberta ${aberta}, política fechada ${fechada}`);
}
```
```tela
site: política aberta passa, política fechada passa
banco de dados: política aberta barra, política fechada barra
impressora nova: política aberta passa, política fechada barra
```

A impressora nova chegou, ninguém avisou, e na política aberta ficou exposta à internet. É a mesma regra de [A porta, o crachá e a senha](/disciplinas/seguranca-da-informacao/a-porta-o-cracha-e-a-senha): a lista diz o que **pode**.

Quem oferece algo à internet, como um site, põe essa máquina numa área separada, a **DMZ**. Se ela for invadida, ainda há uma porta até os computadores de dentro. E quem trabalha de casa entra por um túnel cifrado, a **VPN**. Ela protege o **caminho**. Não limpa o computador da ponta.

## Exemplo completo: que cópia fazer?
São três jeitos. A clínica tem 100 GB, e 5 GB mudam por dia (dias diferentes, arquivos diferentes). Cópia completa no domingo.

| Jeito | Copia | Para voltar, precisa de |
|---|---|---|
| **completa** | tudo, sempre | a última |
| **diferencial** | o que mudou desde a **completa** | a completa e a última diferencial |
| **incremental** | o que mudou desde a **última cópia** | a completa e **todas** as seguintes |

```js
const TUDO = 100, POR_DIA = 5, DIAS = 6;
const dias = Array.from({ length: DIAS }, (_, i) => i + 1);
const soma = (lista) => lista.reduce((a, b) => a + b, 0);
const espaco = {
  completa: TUDO * (DIAS + 1),
  diferencial: TUDO + soma(dias.map((d) => d * POR_DIA)),
  incremental: TUDO + soma(dias.map(() => POR_DIA)),
};
const pecas = { completa: 1, diferencial: 2, incremental: 1 + DIAS };
for (const tipo in espaco) console.log(`${tipo}: ${espaco[tipo]} GB na semana; voltar no sábado usa ${pecas[tipo]} peça(s)`);
```
```tela
completa: 700 GB na semana; voltar no sábado usa 1 peça(s)
diferencial: 205 GB na semana; voltar no sábado usa 2 peça(s)
incremental: 130 GB na semana; voltar no sábado usa 7 peça(s)
```

A incremental gasta pouco e tem uma corrente comprida: se a cópia de terça estragar, os dias seguintes ficam sem apoio. A diferencial fica no meio. Muitos programas atuais fazem a incremental e cuidam da corrente sozinhos. Mesmo assim, **teste a volta**.

## Treinar sem assustar
Uma palestra por ano não muda hábito. O que funciona melhor:

- **curto e frequente:** cinco minutos por mês, com um golpe que chegou de verdade;
- **para todos,** começando por quem manda: é quem tem mais acesso;
- **com ensaio:** uma mensagem falsa de teste, e a conversa depois;
- **sem humilhar:** conte quantos **avisaram**, e não quem clicou.

O número que importa é o tempo até o primeiro aviso. Um aviso em cinco minutos salva os outros.

## O registro que alguém lê
Registro que ninguém abre só serve depois do desastre. Escolha poucas perguntas e faça a máquina avisar:

```js
const entradas = [
  ['seg 08:01', 'teo', 'ok'], ['seg 08:03', 'nair', 'falha'], ['seg 08:03', 'nair', 'ok'],
  ['ter 03:10', 'admin', 'falha'], ['ter 03:10', 'admin', 'falha'], ['ter 03:11', 'admin', 'falha'],
  ['ter 03:11', 'admin', 'falha'], ['ter 03:12', 'admin', 'ok'],
];
const falhas = {};
for (const [hora, quem, como] of entradas) {
  if (como === 'falha') falhas[quem] = (falhas[quem] ?? 0) + 1;
  else {
    if (falhas[quem] >= 3) console.log(`AVISO ${hora}: ${quem} entrou depois de ${falhas[quem]} falhas`);
    falhas[quem] = 0;
  }
}
```
```tela
AVISO ter 03:12: admin entrou depois de 4 falhas
```

Nair errou uma vez e acertou: normal. Às três da manhã, quatro falhas e um acerto: alguém precisa olhar **agora**. Este aviso pega um caso só. Muitas falhas sem acerto, e uma falha em cada conta, pedem outros dois.

## Passo a passo: uma hora por mês
1. Recupere **um** arquivo da cópia, em outra pasta, sem gravar por cima do atual. Abra e confira.
2. Com a cópia boa, atualize tudo, inclusive roteador e celular.
3. Olhe quem tem acesso. Alguém saiu?
4. Leia os avisos do mês. Nenhum? Provoque um, para ver se chega.
5. Conte à equipe um golpe recente.
6. Anote a data e o que ficou para trás.

## Para fazer hoje
- [ ] Veja há quanto tempo o seu roteador não é atualizado. Se nunca foi, é a tarefa desta semana.
