# O que se pode ver

Caio viu a multa virar 2 e depois 1. Davi viu 1 e depois 2. Os dois juram que estão certos, e os dois estão contando a verdade. Quando há cópias, "qual é o valor?" não basta. É preciso combinar o que cada um **pode ver**.

**Antes de começar:** as três cópias, no [capítulo 6](/disciplinas/sistemas-distribuidos/tres-copias-tres-opinioes), e quem causou o quê, no [capítulo 5](/disciplinas/sistemas-distribuidos/que-horas-sao-depende).

## A ideia central: um modelo é um contrato
O **modelo de consistência** é um acordo entre quem guarda e quem usa: "se você seguir estas regras, eu nunca lhe mostrarei aquilo". Quanto mais forte o contrato, mais fácil programar. E mais as cópias precisam conversar antes de responder.

Vamos escrever as histórias assim. `g x 1` quer dizer "gravou 1 em x". `l x 1` quer dizer "leu x e viu 1". Tudo começa em 0. Cada pessoa tem uma linha, na ordem em que ela fez.

## Exemplo completo: cinco histórias
**História 1.** Beto lê antes e depois da gravação.

```text
Ana: g x 1
Beto: l x 0, l x 1
```

**História 2.** Caio e Davi discordam da ordem.

```text
Ana: g x 1
Beto: g x 2
Caio: l x 2, l x 1
Davi: l x 1, l x 2
```

**História 3.** Os dois veem 2 e depois 1.

```text
Ana: g x 1
Beto: g x 2
Caio: l x 2, l x 1
Davi: l x 2, l x 1
```

**História 4.** Beto viu a gravação de Ana e só então gravou y. Caio vê o y, e não vê o x.

```text
Ana: g x 1
Beto: l x 1, g y 1
Caio: l y 1, l x 0
```

**História 5.** Cada um grava a sua e não vê a do outro.

```text
Ana: g x 1, l y 0
Beto: g y 1, l x 0
```

O nosso programa experimenta todas as ordens e responde:

| História | Sequencial | Causal |
|---|---|---|
| 1 | sim | sim |
| 2 | **não** | sim |
| 3 | sim | sim |
| 4 | não | **não** |
| 5 | **não** | sim |

## Os contratos centrados nos dados
**Sequencial.** Existe **uma fila única** que explica tudo o que todos viram, e nela cada pessoa aparece na sua ordem. A definição é de [Lamport, de 1979](https://lamport.azurewebsites.net/pubs/multi.pdf).

- A história 3 tem essa fila: Beto grava 2, os dois leem 2, Ana grava 1, os dois leem 1. No relógio, Ana pode ter gravado antes. O contrato **não fala de relógio**.
- A 2 não tem: numa fila só, o 1 vem antes do 2 ou depois, e não as duas coisas.
- A 5 surpreende. Se Ana leu y como 0, ela gravou x antes de Beto gravar y. Então Beto teria visto o x. Não viu.

**Causal.** Gravações em que uma **pode ter causado** a outra são vistas por **todos** na mesma ordem. As que não sabiam uma da outra podem ser vistas em ordens diferentes. Uma pode ter causado a outra se a mesma pessoa fez as duas em seguida, se a segunda pessoa leu a primeira antes de gravar, ou por uma corrente desses casos. A 2 passa, porque Ana e Beto não sabiam um do outro. A 4 não passa: o y nasceu depois de Beto ver o x. Quem vê a resposta tem de poder ver a pergunta.

**Mais forte que a sequencial** é a **linearizável**: além da fila única, ela respeita o relógio. Se a sua gravação terminou antes de a minha leitura começar, eu a vejo. É o "C" do [capítulo 6](/disciplinas/sistemas-distribuidos/tres-copias-tres-opinioes).

**Por grupo.** Em vez de cuidar de cada gravação, usa-se uma tranca: dentro dela, faz-se tudo; ao soltá-la, o conjunto fica visível. É o que se faz com uma transação.

**Com medida.** "Pode estar atrasado até 10 minutos", ou "até 5 reservas". Muitas vezes é o que o negócio aceita, e é fácil de testar.

## Os contratos centrados na pessoa
Às vezes ninguém disputa o dado. O problema é a **mesma** pessoa mudando de cópia: no ônibus, o celular fala com uma; em casa, com outra. Cada cópia recebeu até certa versão:

| Contrato | Promete | Sem ele |
|---|---|---|
| **ler o que gravou** | sua gravação aparece para você | "salvei e sumiu" |
| **leitura que não volta** | não verá algo mais velho do que já viu | o comentário aparece e some |
| **gravações em ordem** | a sua segunda não chega antes da primeira | a correção é coberta pelo erro |
| **gravar depois do que leu** | sua resposta só aparece onde está a pergunta | resposta sem pergunta |

Uma sessão, com o número da versão vista em cada passo:

```text
gravou 5
leu 5
leu 3
leu 6
```

A terceira linha quebra dois contratos: volta no tempo e não mostra o que a pessoa gravou.

O conserto é barato. A pessoa leva o **número** da maior versão que viu. A cópia atrasada espera, ou passa o pedido a outra.

## Onde pôr as cópias
- **Permanentes:** poucas e escolhidas. São a verdade.
- **Abertas por quem serve:** muita procura num bairro? Uma cópia lá, por um tempo.
- **Abertas por quem usa:** a cache do navegador.

E como a novidade chega a elas?

| \ | Funciona melhor quando |
|---|---|
| mandar o **dado** novo | se lê muito e se muda pouco |
| mandar só um **aviso** de que mudou | se muda muito e quase não se lê |
| mandar a **operação** | o dado é grande, e a conta, pequena |

O outro lado da escolha: a cópia **recebe** ou **pergunta**? Suponha 5 cópias, 2 mudanças por hora e 30 leituras por hora ao todo. Receber custa `2*5`, ou seja, 10 mensagens. Perguntar a cada leitura custa `30*2`, ou seja, 60. Com 200 mudanças por hora, receber custaria `200*5`, ou seja, 1.000.

No meio, há o **aluguel**: "aviso você pela próxima hora; depois, pergunte".

A [demonstração](/laboratorio/o-que-se-pode-ver) procura a fila única de uma história e acompanha uma pessoa que troca de cópia.

## Como se cumpre o contrato
- **Uma principal.** Toda gravação passa por ela, que numera e repassa. A fila única das **gravações** sai de graça. A das leituras, não: quem lê de uma cópia atrasada pode ver o velho. Para a sequencial, leia da principal ou espere a sua cópia chegar ao número que você já viu. Responder **antes** de repassar é rápido, e pode perder a última gravação se ela cair.
- **A principal muda de lugar.** Vai para perto de quem está gravando. Serve para quem trabalha desconectado.
- **Várias gravam.** Ou todas recebem na mesma ordem, como no [capítulo 9](/disciplinas/sistemas-distribuidos/deixe-recado), ou se usa a maioria, do [capítulo 6](/disciplinas/sistemas-distribuidos/tres-copias-tres-opinioes).

## Passo a passo: escolher o contrato
1. Escreva a história que **não pode** acontecer, com nomes: "Ana paga e vê a dívida".
2. É uma pessoa só trocando de cópia? Um contrato de sessão basta.
3. São pessoas respondendo umas às outras? Causal.
4. É disputa pela mesma coisa? Fila única, para **aquele** dado.
5. Pode atrasar? Diga quanto, na tela.
6. Leia o que o seu banco promete por **padrão**. Costuma ser menos do que se imagina.
7. Transforme a história do passo 1 num teste.

## Para fazer hoje
Escreva, com dois nomes, a história mais estranha que o seu sistema poderia mostrar. Ela é permitida?
