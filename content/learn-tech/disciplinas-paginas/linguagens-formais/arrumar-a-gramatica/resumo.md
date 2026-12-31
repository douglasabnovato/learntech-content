# Arrumar a gramática sem mudar a linguagem

Uma gramática cresce como qualquer código: sobram regras que ninguém usa, nomes que só repassam para outros, e laços que travam o leitor. Dá para arrumar por etapas, e cada etapa **não muda os textos aceitos**. É refatorar, com prova.

**Antes de começar:** gramáticas e árvores, do [capítulo 5](/disciplinas/linguagens-formais/da-regra-a-arvore).

## A ideia central: muda a forma, não o que se aceita
Duas gramáticas são **equivalentes** quando geram os mesmos textos. Saber isso de duas gramáticas quaisquer é um daqueles problemas sem programa. Mas cada etapa daqui é uma troca pequena, que se prova uma vez e vale sempre.

As convenções: maiúscula é nome; minúscula e sinal são letras do texto; `ε` é "nada".

## Exemplo completo: cinco arrumações
Esta gramática gera uns `a`, um `c` e, depois, no máximo tantos `b` quantos eram os `a`:

```text
S → A S B | C
A → a
B → b | ε
C → D | c
D → d D
E → e
```

**1. Tirar os inúteis.** Um nome serve se gera algum texto **e** é alcançado a partir do primeiro. O `D` só troca `D` por mais `D`: nunca termina. O `E` termina, e ninguém chega nele.

```text
S → A S B | C
A → a
B → b | ε
C → c
```

**2. Tirar as regras vazias.** O `B` pode sumir. Escreva então as duas versões de quem o usa, com ele e sem ele:

```text
S → A S B | A S | C
A → a
B → b
C → c
```

**3. Tirar as cadeias.** `S → C` só repassa. Copie para o `S` o que o `C` faz, e o `C` fica inútil:

```text
S → A S B | A S | c
A → a
B → b
```

**4. Duas partes ou uma letra.** `A S B` tem três. Crie um nome para o par do fim:

```text
S → A X1 | A S | c
A → a
B → b
X1 → S B
```

É a **forma normal de Chomsky**, a que a tabela CYK do [capítulo 6](/disciplinas/linguagens-formais/o-mapa-do-que-da-e-do-que-nao-da) pede. Nela, toda árvore se abre em dois, e um texto de *n* letras sai em exatamente 2*n* − 1 trocas.

**5. Uma letra na frente.** Voltando à etapa 3, troque o `A` do começo pelo que ele gera. Quando há recursão à esquerda, tire-a **antes**, como na seção mais abaixo, ou a troca nunca acaba:

```text
S → a S B | a S | c
B → b
```

É a **forma normal de Greibach**: cada troca põe **uma letra** e, depois dela, só nomes. Um texto de *n* letras sai em *n* trocas. O leitor nunca anda sem consumir nada.

As cinco geram os mesmos textos. Conferimos, com um programa, todos os de até 7 letras.

A [demonstração](/laboratorio/arrumar-a-gramatica) tira os inúteis e as vazias, copia as cadeias, chega às duas formas normais e desfaz uma recursão à esquerda.

## A ordem importa
- As vazias antes das cadeias: tirar uma vazia **cria** cadeias. De `S → A B`, com `B` que some, nasce `S → A`.
- Nos inúteis, primeiro quem não gera, depois quem não é alcançado.
- No fim, passe os inúteis de novo.

**O texto vazio** é o único que se perde. Se ele fazia parte, guarde-o com um começo novo, `I`, que não aparece em mais lugar nenhum. Dê a ele as **mesmas regras** do `S`, mais a vazia. Escrever só `I → S | ε` criaria uma cadeia nova, e a forma de Chomsky não aceita.

## Recursão à esquerda
`E → E + T | T` faz a função `E` chamar a si mesma antes de ler qualquer coisa. O que ela gera? Um `T`, e depois quantos `+ T` se quiser. Escreva isso:

```text
E  → T E'
E' → + T E' | ε
```

A regra geral: de `A → A x | y`, faça `A → y A'` e `A' → x A' | ε`.

**O laço pode ser longo:** `S → A a` e `A → S c` voltam ao `S` em dois passos. Ponha os nomes em ordem e substitua, até que cada um só comece por letras ou por nomes de **depois** dele. Está no exercício 5. O método supõe que não há regras vazias nem círculos de cadeias: tire-os antes.

**O preço:** a árvore vira para a direita. `8-3-2` se leria 8-(3-2). Quem escreve a função conserta isso juntando à medida que lê, como no `while` do capítulo 5.

## Passo a passo
1. Guarde uma lista de textos certos e errados.
2. Tire inúteis, vazias, cadeias e inúteis de novo.
3. Escolha pelo uso: Chomsky para a tabela CYK; sem recursão à esquerda para funções.
4. Depois de cada etapa, rode a lista.
5. Guarde a gramática **original** na documentação. A arrumada serve à máquina, e a original, às pessoas.

## Para fazer hoje
Pegue um arquivo de regras seu (rotas, permissões, tarefas). Marque as que nunca terminam em nada e as que ninguém alcança.
