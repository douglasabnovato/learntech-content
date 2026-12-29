# Depois de publicar

"Oi, sou estudante. Dá para ler recado que ainda não foi ao ar, trocando o número no endereço. Não sei para quem mandar isto." A mensagem ficou onze dias na caixa de pedidos de música, entre um forró e um parabéns. O estudante fez tudo certo. Faltou uma porta com o nome dele.

**Para quem é.** Quem tem um sistema no ar e quer que ele continue bem. **Para ir mais fundo:** avisar as pessoas quando vazam dados, em [Uma regra que dá para cumprir](/disciplinas/redes-e-seguranca/uma-regra-que-da-para-cumprir); religar os serviços e ensaiar, em [E se parar tudo?](/disciplinas/seguranca-da-informacao/e-se-parar-tudo).

## A ideia central: o defeito vai aparecer, então prepare a chegada
Publicar não encerra o trabalho. O código fica igual, e o mundo muda: alguém descobre um defeito novo numa biblioteca velha. O que diferencia as equipes é o tempo entre **alguém saber** e **ninguém mais poder usar**.

Esse tempo tem quatro pedaços, e cada um tem um remédio:

| Pedaço | Encurta com |
|---|---|
| alguém sabe → você sabe | porta para avisos, alertas de pacotes, registros |
| você sabe → você entende | lista do que usa, dono de cada parte |
| entende → conserta | testes e esteira que deixam publicar sem medo |
| conserta → todos usam | atualização fácil, versões velhas com data para acabar |

## A porta para quem quer ajudar
Um arquivo de texto resolve o começo. O padrão chama-se **security.txt** e fica em `/.well-known/security.txt`:

```js
const arquivo = `Contact: mailto:seguranca@radio.example
Expires: 2027-06-30T00:00:00Z
Preferred-Languages: pt, en`;
function conferirAviso(texto, hoje) {
  const campos = texto.split(/\r?\n/).map((l) => l.split(/:\s*(.*)/s).slice(0, 2));
  const de = (nome) => campos.filter(([n]) => n.toLowerCase() === nome).map(([, v]) => v).filter(Boolean);
  const faltas = [];
  if (de('contact').length === 0) faltas.push('sem contato');
  if (de('expires').length !== 1) faltas.push('precisa de uma data de validade');
  else if (!(new Date(de('expires')[0]) > new Date(hoje))) faltas.push('venceu, ou a data não vale');
  return faltas.length ? faltas.join('; ') : 'em ordem';
}
console.log(conferirAviso(arquivo, '2026-12-26'));
console.log(conferirAviso(arquivo, '2027-08-01'));
console.log(conferirAviso('Preferred-Languages: pt', '2026-12-26'));
console.log(conferirAviso('Contact: mailto:x@radio.example\nExpires: um dia', '2026-12-26'));
```
```tela
em ordem
venceu, ou a data não vale
sem contato; precisa de uma data de validade
venceu, ou a data não vale
```

A conta da data está escrita ao contrário de propósito: só passa se for **maior** do que hoje. Com uma data sem sentido, toda comparação dá falso, e a função falha fechada, como no [capítulo 1](/disciplinas/desenvolvimento-de-software-seguro/o-defeito-que-vira-porta).

A validade é obrigatória no padrão, e com razão: um contato que ninguém lê é pior do que nenhum. (Os endereços com `.example` são reservados para exemplos.)

Quando o aviso chega: responda logo que **recebeu**, diga quando volta a falar, não ameace, e combine a data de contar em público. Dê o crédito, se a pessoa quiser.

## Exemplo completo: o que consertar primeiro
Os avisos chegam juntos. A nota de gravidade ajuda, e não basta: um defeito menos grave que **já está sendo usado** contra os outros vem antes de um grave que ninguém alcança.

```js
const avisos = [
  { id: 'A', nota: 9.8, usado: false, deFora: false, onde: 'ferramenta de teste' },
  { id: 'B', nota: 7.5, usado: true, deFora: true, onde: 'site' },
  { id: 'C', nota: 8.1, usado: false, deFora: true, onde: 'site' },
  { id: 'D', nota: 5.3, usado: false, deFora: false, onde: 'painel' },
];
const prazo = (a) => (a.usado && a.deFora ? 1 : a.usado || (a.deFora && a.nota >= 7) ? 7 : a.nota >= 7 ? 30 : 90);
const fila = avisos.map((a) => ({ ...a, dias: prazo(a) })).sort((x, y) => x.dias - y.dias || y.nota - x.nota);
for (const a of fila) console.log(`${a.id} (nota ${a.nota}, ${a.onde}): até ${a.dias} dia${a.dias > 1 ? 's' : ''}`);
```
```tela
B (nota 7.5, site): até 1 dia
C (nota 8.1, site): até 7 dias
A (nota 9.8, ferramenta de teste): até 30 dias
D (nota 5.3, painel): até 90 dias
```

O de nota 9,8 ficou em terceiro. Os prazos são da rádio. Escolha os seus **antes** do aviso chegar, porque no dia todo mundo tem um motivo para adiar.

Não dá para corrigir já? Diminua: desligue a função, feche a rota, ponha uma barreira na frente. E anote a data de voltar.

## Publicar a correção sem piorar
A pressa da correção derruba mais do que o defeito. Três cuidados cabem em qualquer pressa:

1. **Aos poucos.** Primeiro para poucos, olhando os erros. Depois para todos.
2. **Com volta.** Saiba desfazer em minutos, e tenha feito isso uma vez num dia calmo.
3. **Com teste do defeito.** Ele falha na versão velha e passa na nova.

## Se já entraram
Ordem para o pior dia, com papéis combinados antes:

1. **Conter:** desligue a rota, corte a conta, desative já, sem apagar, a chave que se sabe vazada, tire a máquina da rede. Não a apague nem a desligue: o que está na memória se perde.
2. **Guardar:** copie registros e estado. Sem isso, ninguém sabe o que saiu.
3. **Entender:** por onde, desde quando, o quê.
4. **Consertar e trocar:** o defeito e **todas** as outras chaves que estavam ao alcance, a partir de uma máquina limpa e depois de tirar o acesso do invasor.
5. **Voltar** aos poucos, vigiando.
6. **Contar** a quem foi afetado e a quem a lei manda. O prazo brasileiro está em [Uma regra que dá para cumprir](/disciplinas/redes-e-seguranca/uma-regra-que-da-para-cumprir).
7. **Aprender:** escrever, sem procurar culpado.

Na vida real, as etapas se misturam e voltam. Um número ajuda a melhorar entre um caso e outro:

```js
const minutos = (a, b) => (new Date(b + ':00Z') - new Date(a + ':00Z')) / 60000;
const caso = { comecou: '2026-12-09T22:00', soubemos: '2026-12-21T09:00', contido: '2026-12-21T09:40', consertado: '2026-12-21T15:10' };
const emTexto = (m) => (m >= 1440 ? `${(m / 1440).toFixed(1)} dias` : `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}`);
console.log('até saber    :', emTexto(minutos(caso.comecou, caso.soubemos)));
console.log('até conter   :', emTexto(minutos(caso.soubemos, caso.contido)));
console.log('até consertar:', emTexto(minutos(caso.soubemos, caso.consertado)));
```
```tela
até saber    : 11.5 dias
até conter   : 0h40
até consertar: 6h10
```

A equipe foi rápida: quarenta minutos. Quase todo o tempo se perdeu **antes de saber**. O melhor investimento da rádio não é correr mais. É a porta para avisos.

## O relatório sem culpado
"O Rui errou" encerra a conversa, e o próximo Rui erra igual. Pergunte o que **deixou** o erro passar: faltava conferir o dono, o teste só tinha uma conta, o aviso não tinha para onde ir. Cada resposta vira uma tarefa com dono e data.

## O caminho todo, num mapa
Várias organizações publicam um ciclo de desenvolvimento seguro. Os nomes mudam, e o miolo se repete:

| Quando | O que fazer | Neste texto |
|---|---|---|
| antes | treinar, decidir regras e papéis | caps. [1](/disciplinas/desenvolvimento-de-software-seguro/o-defeito-que-vira-porta) e [9](/disciplinas/desenvolvimento-de-software-seguro/a-esteira-que-sabe-dizer-nao) |
| no desenho | ameaças, fronteiras, o que não guardar | cap. [2](/disciplinas/desenvolvimento-de-software-seguro/onde-comeca-a-desconfianca) |
| no código | entradas, ordens, saídas, dono | caps. [3](/disciplinas/desenvolvimento-de-software-seguro/tudo-que-entra-passa-pela-mesa) a [6](/disciplinas/desenvolvimento-de-software-seguro/foi-voce-mesmo-que-pediu) |
| na montagem | pacotes, chaves, configuração | caps. [7](/disciplinas/desenvolvimento-de-software-seguro/o-codigo-dos-outros) e [9](/disciplinas/desenvolvimento-de-software-seguro/a-esteira-que-sabe-dizer-nao) |
| no teste | regras que valem sempre, invasão autorizada | cap. [8](/disciplinas/desenvolvimento-de-software-seguro/quebrar-de-proposito) |
| no ar | avisos, correção, incidente, aprendizado | este |

## Passo a passo: preparar a chegada
1. Crie um endereço para avisos, lido por duas pessoas.
2. Publique o `security.txt`, com lembrete um mês antes de vencer.
3. Escreva os prazos por tipo de defeito.
4. Decida quem pode desligar o quê, sem pedir licença, num domingo.
5. Ensaie: "vazou a chave do serviço de mensagens". Meia hora, com relógio.
6. Escreva o que faltou, com dono e data.

## Para fazer hoje
- [ ] Procure no seu site: um estranho de boa vontade saberia, em um minuto, para onde mandar um aviso?
