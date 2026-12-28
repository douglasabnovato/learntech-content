# Tudo que entra passa pela mesa: exercícios resolvidos

As quatro perguntas, nesta ordem: tipo, tamanho, forma e sentido.

## A mesa

### 1. A palavra proibida
**Enunciado.** O sistema recusa todo recado que tenha a palavra “script”. O que dá errado?

**Resolução.** Procure um recado inocente com ela, e um recado perigoso sem ela. O primeiro existe: “o script da peça de teatro”. O segundo também: uma imagem que roda um programa quando falha não usa a palavra.

**Resposta:** **barra quem não devia e deixa passar outras formas** do mesmo problema.

### 2. O nome que veio em lista
**Enunciado.** O recado chega só com o nome, e o nome é uma lista: `['Lia']`. O recado e o dia não vieram. O que a mesa responde?

**Resolução.** Uma lista não é texto: o nome conta como vazio. O recado e o dia também faltam.

**Resposta:** **recusa, com três motivos**: nome, recado e dia. A lista nunca chega ao banco.

### 3. Idade menos um
**Enunciado.** O campo “idade” veio com `-1`, e só aceita algarismos. Qual das quatro perguntas o recusa?

**Resolução.** O sinal de menos não é um algarismo. Nem é preciso pensar em idade.

**Resposta:** **a da forma**. Num campo que aceita sinal, seria a do sentido.

### 4. A previsão do tempo
**Enunciado.** O site mostra a previsão que vem de outro serviço. A resposta dele também precisa passar pela mesa?

**Resolução.** Ela vem de fora. O serviço pode mudar, falhar ou ser invadido.

**Resposta:** **precisa passar**, como qualquer outra entrada.

## O tamanho e o tempo

### 5. O tamanho primeiro
**Enunciado.** Por que conferir o tamanho do texto antes de usar a expressão regular?

**Resolução.** O tempo de algumas expressões dobra a cada letra. Com 40 letras, já passa de um trilhão de tentativas.

**Resposta:** **porque o limite corta o pior caso** antes de ele começar.

### 6. Vinte e uma letras
**Enunciado.** Uma expressão com repetição dentro de repetição dobra as tentativas a cada letra, e soma uma. Com 20 letras, foram 1.048.575. Quantas são com 21, sem rodar o programa?

**Resolução.** Cada letra dobra o trabalho e soma um: 2 × 1.048.575 + 1.

**Resposta:** **2.097.151 tentativas**. O padrão é 2ⁿ − 1.

## Forma e sentido

### 7. O 31 de fevereiro
**Enunciado.** O texto `2027-02-31` tem a forma certa de uma data. Quem descobre que o dia não existe?

**Resolução.** O programa cria a data e a escreve de novo. O 31 de fevereiro vira 3 de março.

**Resposta:** **a comparação entre o que entrou e o que voltou**: os dois textos não batem.

### 8. O á de dois jeitos
**Enunciado.** Para que serve usar o `normalize('NFC')` nos nomes das pessoas?

**Resolução.** O “á” pode ser escrito como uma letra só, ou como “a” mais um acento. Na tela, os dois são iguais.

**Resposta:** **para juntar as formas**. Sem isso, dois nomes iguais na tela são diferentes para o programa.

### 9. A mensagem que fala demais
**Enunciado.** O ouvinte lê: “entrada inválida no campo 7, tabela recados_v2”. O campo 7 é o dia do pedido, e a data já passou. Como melhorar?

**Resolução.** O nome da tabela não ajuda o ouvinte e ajuda um curioso. E falta dizer o que fazer.

**Resposta:** **“Escolha um dia a partir de hoje.”** Sem a tabela, e com o conserto.
