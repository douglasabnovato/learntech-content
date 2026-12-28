# Quem cuida de quê

A Luzia alugou uma máquina na nuvem e pôs o site lá. Seis meses depois, alguém entrou por uma falha antiga do sistema operacional. Havia correção desde março.

— Mas a nuvem não cuida disso? — perguntou a Dona Irene.

— Do prédio, cuida. Do cadeado da porta do prédio também. O da nossa sala era conosco.

**Para quem é.** Para quem vai contratar um serviço e precisa saber que trabalho ainda sobra.

## A ideia central: quanto mais pronto, menos se cuida, e menos se escolhe

Pense no lanche do circo. Dá para alugar a cozinha e cozinhar. Dá para usar a cozinha montada e trazer só a receita. Ou dá para comprar o lanche pronto. A nuvem tem os mesmos três jeitos, e o [NIST](https://csrc.nist.gov/pubs/sp/800/145/final) deu nome a eles:

| Modelo | O que você recebe | O que você leva | Exemplo |
|---|---|---|---|
| infraestrutura (**IaaS**) | máquina, disco e rede | sistema, programa e dados | uma máquina virtual |
| plataforma (**PaaS**) | lugar pronto para rodar programas | programa e dados | um serviço que publica o seu site |
| programa pronto (**SaaS**) | o programa funcionando | só os dados e os usuários | e-mail pelo navegador |

Há nomes mais novos. Na **função** (*serverless*), você entrega só um pedaço de código, e ele roda quando é chamado. Fica depois da plataforma: menos ainda para cuidar.

## Exemplo completo: a tabela de quem cuida

```js
const camadas = ['prédio e energia', 'máquina física', 'sistema operacional', 'programa', 'contas e acessos', 'dados'];
const minhas = {                       // a partir de que camada o trabalho é meu
  'máquina embaixo da mesa': 0,
  'infraestrutura': 2,
  'plataforma': 3,
  'programa pronto': 4,
};
for (const [modelo, inicio] of Object.entries(minhas))
  console.log(`${modelo}: eu cuido de ${camadas.slice(inicio).join(', ')}`);

const quem = (modelo, camada) => camadas.indexOf(camada) >= minhas[modelo] ? 'eu' : 'o fornecedor';
console.log('correção do sistema, na infraestrutura:', quem('infraestrutura', 'sistema operacional'));
console.log('correção do sistema, na plataforma:', quem('plataforma', 'sistema operacional'));
```
```tela
máquina embaixo da mesa: eu cuido de prédio e energia, máquina física, sistema operacional, programa, contas e acessos, dados
infraestrutura: eu cuido de sistema operacional, programa, contas e acessos, dados
plataforma: eu cuido de programa, contas e acessos, dados
programa pronto: eu cuido de contas e acessos, dados
correção do sistema, na infraestrutura: eu
correção do sistema, na plataforma: o fornecedor
```

Olhe os dois últimos itens das quatro primeiras linhas. **Contas, acessos e dados são sempre seus.** Nenhum fornecedor sabe que a pessoa que saiu do circo em maio ainda tem a senha.

A tabela é uma simplificação. Em alguns serviços, uma camada é dividida: o fornecedor oferece a correção, e você escolhe a hora de aplicar. Leia a página do serviço que vai usar.

### Dentro e fora

A Amazon resume assim: ela responde pela segurança **da** nuvem, e o cliente, pela segurança **na** nuvem. É a [responsabilidade compartilhada](https://aws.amazon.com/compliance/shared-responsibility-model/). A Microsoft diz o mesmo de outro jeito: [em qualquer modelo](https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility), os dados e as contas continuam com o cliente.

O nome engana um pouco. Não é "os dois cuidam de tudo". É "cada **tarefa** tem um dono", mesmo quando a camada é dividida. O buraco aparece quando cada um pensa que era o outro.

## Passo a passo: antes de contratar

1. Escreva as seis camadas do exemplo.
2. Ao lado de cada uma, ponha **um** nome: o fornecedor ou alguém da equipe. Se a camada é dividida, escreva quem faz cada parte.
3. Alguma sem nome? É ali que vai doer.
4. Para as suas: quem corrige, com que frequência, quem confere?
5. Pergunte ao fornecedor como se **sai**: em que formato os dados voltam.
6. Escolha o modelo mais pronto que ainda deixe fazer o que você precisa.

## Para fazer hoje

- [ ] Escolha um serviço que a sua equipe usa e escreva um nome ao lado de cada uma das seis camadas.
