# Do pedido ao desenho: exercícios resolvidos

Quatro lugares para quatro assuntos: tela, aplicação, regras e serviços. Quem está em cima conhece quem está embaixo.

## Cada assunto no seu lugar

### 1. A frase do dia cheio
**Enunciado.** A regra devolve a frase “Este dia está cheio”. A agenda vai ganhar uma versão em espanhol. O que mudar?

**Resolução.** A frase é assunto da tela. A regra só precisa dizer o que aconteceu.

**Resposta:** **a regra passa a devolver um código, como `cheio`**, e cada tela escolhe a frase na sua língua.

### 2. Só desta vez
**Enunciado.** Com pressa, alguém quer que a tela grave no banco direto, “só desta vez”. O que se perde?

**Resolução.** A tela passa a depender do banco, e o limite de consertos por dia deixa de ser conferido.

**Resposta:** **trocar o banco vai quebrar a tela, e a regra é pulada**. Uma exceção vira costume.

### 3. O número quatro
**Enunciado.** O limite de quatro consertos por dia está escrito dentro da função que marca. É um bom lugar?

**Resolução.** O teste quer um limite pequeno, e a oficina pode mudar o dela.

**Resposta:** **melhor receber o limite como parâmetro**. O teste usa 2, a oficina usa 4, e o número mora num lugar só.

### 4. O arquivo de tudo
**Enunciado.** Um arquivo `util.js` guarda funções de data, de senha e de preço. Qual é o problema?

**Resolução.** Os três assuntos mudam por motivos diferentes, e todo mundo depende do mesmo arquivo.

**Resposta:** **coesão baixa: o que está junto não trata do mesmo assunto**. Separe por assunto.

## Trocar e reaproveitar

### 5. Da memória para o arquivo
**Enunciado.** A regra recebe uma guarda com duas funções, `listar` e `gravar`. Hoje a guarda é uma lista na memória. Como passar a gravar num arquivo?

**Resolução.** Quem cumpre as mesmas duas funções entra no lugar da outra.

**Resposta:** **escreva outra guarda com `listar` e `gravar`**. A regra não muda, e os testes dela continuam valendo.

### 6. O protótipo agradou
**Enunciado.** O protótipo foi feito numa tarde, para tirar uma dúvida, e todos gostaram. Dá para entregar assim?

**Resolução.** Ele pulou o que não era a dúvida: erros, cópia de segurança, senha.

**Resposta:** **só depois de tratar o que ele pulou**. Protótipo responde a uma pergunta; não promete durar.

## Decidir

### 7. Programa de cem linhas
**Enunciado.** Um programa de cem linhas precisa das quatro camadas, cada uma na sua pasta?

**Resolução.** A ideia é separar o que muda por motivos diferentes. A quantidade de pastas é outra coisa.

**Resposta:** **não: duas funções bastam**, uma que decide e outra que mostra.

### 8. Seu Nilo discorda
**Enunciado.** A equipe decidiu guardar os dados no computador da oficina, porque a internet cai aos sábados. Meses depois, seu Nilo discorda. O que mostrar?

**Resolução.** A folha da decisão tem o contexto e as consequências. Veja se o contexto ainda é o mesmo.

**Resposta:** **o contexto e o que se perde em cada escolha**. Se a internet melhorou, a decisão pode mudar; a folha antiga fica, com a marca de trocada.

### 9. O desenho está bom?
**Enunciado.** Como saber se o desenho de um programa está ajudando, sem esperar um ano?

**Resolução.** Imagine três mudanças prováveis: a cor da tela, o limite por dia e o banco.

**Resposta:** **conte quantos lugares cada mudança toca**. Se uma mudança pequena mexe em cinco arquivos, ainda não ajuda.
