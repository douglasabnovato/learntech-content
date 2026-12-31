# Quem cria o brinquedo: exercícios resolvidos

No capítulo, o `Balcao` tem o roteiro `receber`, e cada balcão diz qual ficha cria. A fábrica abstrata entrega a toalha e o convite do mesmo tema.

## O método fábrica

### 1. O balcão sem dono
**Enunciado.** O que acontece com `new Balcao().receber('pipa')` em JavaScript? E o que muda em Java, com a classe abstrata?

**Resolução.** Em JavaScript, a classe existe e pode ser criada. O erro só vem quando o roteiro pede a ficha. Em Java, uma classe abstrata não pode ser criada.

**Resposta:** **em JavaScript, erro ao rodar; em Java, nem compila**. Quanto antes o aviso, melhor.

### 2. Balcão de fantasias
**Enunciado.** Crie um balcão de fantasias, que confere botões e lavagem. Quantas linhas do roteiro `receber` mudam?

**Resolução.** São duas classes novas: `FichaDeFantasia`, com `['botões', 'lavagem']`, e `BalcaoDeFantasias`, que a cria.

**Resposta:** **nenhuma linha do roteiro muda, só entram classes**. É isso que o padrão compra.

### 3. Um balcão só
**Enunciado.** Há um balcão só, e ninguém planeja outro. Vale a pena usar o método fábrica?

**Resolução.** O padrão serve quando o roteiro é o mesmo e o objeto muda. Aqui o objeto não muda.

**Resposta:** **não: um `new` direto é mais claro**. Quando vier o segundo balcão, a mudança é pequena.

### 4. Um `new` em cada braço
**Enunciado.** A função tem `if (tipo === 'jogo')`, `else if (tipo === 'rodas')`, e um `new` em cada braço. O que fazer primeiro?

**Resolução.** Junte as criações num lugar: `{ jogo: () => new FichaDeJogo(), rodas: () => new FichaDeRodas() }`. Depois, trate o tipo desconhecido.

**Resposta:** **uma tabela de funções, com erro claro para tipo novo**. As subclasses podem esperar.

## A família que combina

### 5. Chegou o chapéu
**Enunciado.** O kit de festa ganhou um chapéu. Com 4 temas prontos, quantos lugares do programa mudam, no mínimo?

**Resolução.** Cada uma das 4 fábricas precisa saber fazer o chapéu. A função que monta a festa também muda.

**Resposta:** **cinco lugares: quatro fábricas e a `montarFesta`**. É o preço da fábrica abstrata.

### 6. O quinto tema
**Enunciado.** E se, em vez do chapéu, chegar um quinto tema, com toalha e convite? Quantos lugares mudam?

**Resolução.** O tema novo é uma fábrica nova. A função que monta a festa recebe qualquer uma.

**Resposta:** **um lugar só: a fábrica do tema novo**. Fora a tela em que a pessoa escolhe o tema.

### 7. O tema incompleto
**Enunciado.** O tema “espaço” foi escrito só com `toalha`. Faltou `convite`. Quando o erro aparece?

**Resolução.** Com a lista de crianças vazia, `montarFesta` devolve a toalha e parece certa. O convite só é pedido quando há uma criança.

**Resposta:** **só na festa com a primeira criança convidada**. Confira a família ao cadastrar o tema. Em Java, uma interface cobra isso ao compilar.

## Testar e nomear

### 8. Uma ficha de mentira
**Enunciado.** O Davi quer testar o roteiro `receber` sem usar uma ficha de verdade. Como fazer isso com um balcão novo?

**Resolução.** Crie um balcão só para o teste: `class BalcaoDeTeste extends Balcao { criarFicha() { return { conferir: () => ['nada'] }; } }`.

**Resposta:** **o `receber('pipa')` dele responde “pipa: conferir nada”**. O roteiro testado é o mesmo.

### 9. Criar e algo mais
**Enunciado.** A função `criarFicha` também grava no banco e manda uma mensagem. Qual é o problema disso?

**Resolução.** Quem chama lê “criar” e não espera mais nada. Quem testar o roteiro vai gravar e mandar mensagem sem saber.

**Resposta:** **o nome promete criar, e ela faz mais**. Criar é só criar.
