# O código dos outros: exercícios resolvidos

O site pede calendário e som. Calendário pede datas e cores; som pede cores e ondas; datas pede fusos; ondas pede matriz.

## A árvore

### 1. O defeito em cores
**Enunciado.** O pacote `cores` tem um defeito. Por quantos caminhos ele chega ao site?

**Resolução.** Siga as setas de trás para a frente: quem pede cores? O calendário e o som.

**Resposta:** **dois caminhos**. Atualizar só um pode deixar o outro com a versão velha.

### 2. Sem o som
**Enunciado.** Se você tirar o botão de som, quantos pacotes sobram?

**Resolução.** Saem som, ondas e matriz. O pacote cores fica, porque o calendário também o pede.

**Resposta:** **quatro pacotes**: calendário, datas, cores e fusos.

### 3. A notícia
**Enunciado.** Chega a notícia: “falha grave na biblioteca X”. Qual é a primeira pergunta?

**Resolução.** Quem tem a lista de tudo o que usa responde em um minuto. Quem não tem gasta o dia procurando.

**Resposta:** **“Nós temos X, em que versão e por onde?”**

## A versão

### 4. Dois ponto zero
**Enunciado.** O projeto diz `^2.0.1`. Ele aceita a `2.0.0`? E a `2.1.0`?

**Resolução.** O sinal pede esta ou mais nova, sem mudar o primeiro número. A primeira é mais velha. A segunda é mais nova, e começa com 2.

**Resposta:** **não aceita a 2.0.0, e aceita a 2.1.0**.

### 5. Dois zeros
**Enunciado.** O projeto diz `^0.0.3`, com dois zeros na frente. Ele aceita a `0.0.4`?

**Resolução.** Com um zero na frente, o segundo número não muda. Com dois, nem o terceiro.

**Resposta:** **não aceita**. Só serve a própria `0.0.3`.

### 6. Travamos tudo
**Enunciado.** “Travamos todas as versões, então não precisamos atualizar.” O que falta nessa conta?

**Resolução.** A trava impede a surpresa. E impede também a correção de um defeito conhecido.

**Resposta:** **falta atualizar de propósito**. Travar e atualizar andam juntos.

## Confiar

### 7. O selo confere
**Enunciado.** O pacote que chegou confere com o selo. Ele é seguro?

**Resolução.** O selo compara com o que foi travado. Se já era ruim naquele dia, continua conferindo.

**Resposta:** **ele está igual ao que foi travado**. Se era bom, é outra pergunta.

### 8. Só nos testes
**Enunciado.** O aviso é grave, mas o pacote só é usado nos testes. Dá para ignorar?

**Resolução.** Ele não chega ao site, e a pressa é menor. Mas os testes rodam na sua máquina e na esteira, com as suas chaves.

**Resposta:** **não ignore**: defeito comum, atualize no próximo ciclo; pacote feito para o mal, trate a máquina e a esteira como invadidas (capítulo 10), troque as chaves a partir de outra máquina, limpa, e veja o que as velhas fizeram.

### 9. Quatro anos parado
**Enunciado.** Um pacote sem atualização há quatro anos é ruim?

**Resolução.** Se faz uma coisa pequena e acabou, pode estar pronto. Se fala com a rede ou lê arquivos de fora, preocupa.

**Resposta:** **depende do que ele faz**. Olhe se há avisos sem resposta.
