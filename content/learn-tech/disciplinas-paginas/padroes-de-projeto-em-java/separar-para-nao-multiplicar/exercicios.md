# Separar para não multiplicar: exercícios resolvidos

No capítulo, a ponte separa os avisos (lembrete, atraso, festa) dos meios (cartaz, mensagem, telefone, rádio). O tabuleiro tem 1.200 peças, com 2 formas e 3 cores.

## A ponte

### 1. Mais um de cada
**Enunciado.** Há 3 avisos e 4 meios. Entram a carta e o aviso de aniversário. Quantas peças a ponte ganha? E as classes juntas?

**Resolução.** Na ponte: de 3 + 4 = 7 para 4 + 5 = 9. Juntas: de 3 × 4 = 12 para 4 × 5 = 20.

**Resposta:** **a ponte ganha 2 peças; as juntas, 8 classes**. Quanto maior a tabela, maior a diferença.

### 2. O aviso de festa
**Enunciado.** Escreva a classe do aviso de festa, no mesmo molde do `Lembrete`, que recebe o meio.

**Resolução.** `class Festa extends Aviso { enviar(p) { return this.meio(p.crianca + ', sábado tem festa'); } }`

**Resposta:** **uma classe só, que serve a todos os meios**. Ela sabe o que dizer, e não como entregar.

### 3. Um aviso, um meio
**Enunciado.** A brinquedoteca só manda lembrete, e só por mensagem. Vale a pena montar uma ponte?

**Resolução.** A ponte ajuda quando os dois lados crescem. Aqui, nenhum dos dois cresceu.

**Resposta:** **não: uma função já basta**. Separe quando aparecer o segundo de cada lado.

### 4. O limite do cartaz
**Enunciado.** O cartaz tem limite de 40 letras, e só ele. Em que lado da ponte vai essa regra?

**Resolução.** A regra é do jeito de entregar. Se o aviso perguntasse “você é cartaz?”, passaria a conhecer cada meio.

**Resposta:** **no meio `cartaz`, que corta ou recusa**. O aviso continua sem saber quem o entrega.

## O peso-mosca

### 5. A peça 0 e a peça 6
**Enunciado.** As formas se repetem de 2 em 2, e as cores, de 3 em 3. Por que as peças 0 e 6 têm o mesmo modelo?

**Resolução.** Em 6, a forma completou três voltas e a cor, duas. As duas estão no começo de novo.

**Resposta:** **porque 6 é múltiplo de 2 e de 3**. A peça 12 também repete esse modelo.

### 6. Quatro cores
**Enunciado.** No mesmo código, com 2 formas e 4 cores, uma de cada vez em sequência, sairiam 8 modelos?

**Resolução.** A forma anda de 2 em 2, e a cor, de 4 em 4. A cor já diz qual é a forma: a primeira cor cai sempre na primeira forma.

**Resposta:** **não: apareceriam só 4 modelos**. As misturas possíveis são 8, e só se guarda o que aparece.

### 7. O que não se divide
**Enunciado.** Cada peça tem cor, posição e desenho. Qual desses campos não pode ir para o modelo compartilhado?

**Resolução.** Pergunte o que muda de uma peça para outra igual. A cor e o desenho se repetem.

**Resposta:** **a posição, porque ela é de cada peça**. É o que o livro chama de estado extrínseco.

### 8. Dois números mil
**Enunciado.** Em Java, dois objetos `Integer` com valor 1.000 são iguais quando comparados com `==`?

**Resolução.** O `==` pergunta se é o mesmo objeto. O manual só garante o reaproveitamento de −128 a 127.

**Resposta:** **não conte com isso: use `equals`**. Com 100 daria certo, e é por isso que engana.

### 9. Modelos para sempre
**Enunciado.** O peso-mosca guarda os modelos e nunca os joga fora. Que problema isso pode dar num servidor?

**Resolução.** Se a chave vier do que as pessoas digitam, cada texto diferente vira um modelo novo.

**Resposta:** **a tabela cresce sem parar e ocupa a memória**. Use um conjunto fechado de chaves, ou um limite.
