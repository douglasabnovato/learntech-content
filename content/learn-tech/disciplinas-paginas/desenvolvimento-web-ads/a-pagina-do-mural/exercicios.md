# A página do mural: exercícios resolvidos

A página precisa ser entendida sem o CSS, caber num celular e continuar boa num telão.

## O sentido

### 1. Lista ou tabela?
**Enunciado.** Os avisos têm nome, lugar e dia. Quem abre o mural procura um objeto só. Use lista ou tabela?

**Resolução.** Tabela é para comparar colunas. Quem procura um objeto lê um aviso depois do outro.

**Resposta:** **lista**. Se a pessoa fosse comparar os avisos entre si, seria tabela.

### 2. O texto da foto
**Enunciado.** Escreva o `alt` da foto de um chaveiro achado, para quem não vê a imagem.

**Resolução.** Conte o que ajuda a reconhecer. “Foto” e “IMG_2034” não ajudam.

**Resposta:** **por exemplo: “Três chaves num chaveiro vermelho em forma de coração”**.

### 3. Já devolvido
**Enunciado.** No mural, os avisos já devolvidos aparecem em vermelho. Falta algo?

**Resolução.** Quem não distingue a cor, ou ouve a página, não recebe a informação.

**Resposta:** **falta a palavra**: escreva “Devolvido” ao lado da cor.

## As medidas

### 4. Quantas colunas?
**Enunciado.** A área tem 1.000 px. Cada cartão pede no mínimo 16rem, com espaço de 1rem entre eles. Quantas colunas cabem, com 1rem igual a 16 px?

**Resolução.** O cartão pede 256 px. Três ocupam 3 × 256 + 2 × 16 = 800. Quatro, 4 × 256 + 3 × 16 = 1.072.

**Resposta:** **três colunas**. Quatro passariam dos 1.000.

### 5. Para que o min?
**Enunciado.** Por que escrever `min(100%, 16rem)`, e não só `16rem`, no tamanho mínimo do cartão?

**Resolução.** Pense numa área de 200 px. Lá, 16rem são 256 px.

**Resposta:** **para o cartão não vazar numa área estreita**: o `min` escolhe o menor, que ali são os 100%.

### 6. O vídeo sozinho
**Enunciado.** Um vídeo toca sozinho, sem som, no alto da página. Isso é problema?

**Resolução.** Ele gasta os dados do celular e distrai. E, se mostra algo importante, alguém vai perder.

**Resposta:** **é: deixe a pessoa apertar o botão**. Se mostra algo importante, ponha também legenda ou texto.

## As escolhas

### 7. A ordem na tela
**Enunciado.** O CSS pode pôr na tela uma ordem diferente da que está no HTML. Vale a pena?

**Resolução.** A tecla *Tab* e o leitor de tela seguem o HTML. Quem usa teclado pularia de um lado para outro.

**Resposta:** **melhor não: mude a ordem no HTML**.

### 8. O nome dentro do campo
**Enunciado.** O campo mostra “Seu nome” dentro dele, com `placeholder`. Isso dispensa o rótulo?

**Resolução.** Ele some quando a pessoa digita, e o contraste costuma ser fraco.

**Resposta:** **não dispensa**. Use `<label>`, que fica à vista.

### 9. Dois sites?
**Enunciado.** O cliente quer um site para computador e outro para celular. O que perguntar antes de aceitar?

**Resolução.** Dois sites são dois textos para manter. Só vale se o uso for diferente.

**Resposta:** **“Que tarefa é diferente em cada um?”** Se nenhuma, uma página que se ajusta basta.
