# Sete andares para um recado: exercícios resolvidos

Para cada defeito, diga primeiro o andar. Só depois pense no conserto.

## Que andar é?

### 1. A luz apagada
**Enunciado.** A luz da placa de rede não acende, com o computador ligado. Em que andar está o defeito?

**Resolução.** A luz mostra se há sinal no cabo. Nada acima dela pode funcionar.

**Resposta:** **no andar 1, o físico**. Olhe o cabo, o conector e a tomada.

### 2. O nome que não vira número
**Enunciado.** O servidor responde pelo número, mas o nome do site não vira número. Que andar investigar?

**Resolução.** Se o número responde, os andares de baixo estão bem. Quem troca nome por número é o DNS.

**Resposta:** **o da aplicação**: o DNS é um protocolo dela.

### 3. As letras trocadas
**Enunciado.** Um texto chega com `Ã©` no lugar de `é`. Que camada do OSI trata disso?

**Resolução.** O recado chegou inteiro. Os dois lados é que usam formatos diferentes para a mesma letra.

**Resposta:** **a 6, apresentação**. No TCP/IP, é assunto da aplicação.

### 4. Camada 4 ou 7?
**Enunciado.** Um balanceador manda os pedidos de `/api` para um grupo de máquinas e o resto para outro. Ele é de camada 4 ou 7?

**Resolução.** Endereço e porta são iguais para todos os pedidos. O `/api` está escrito dentro do pedido.

**Resposta:** **de camada 7**: ele precisa ler o caminho do pedido.

## Pensar em camadas

### 5. O roteador e a porta
**Enunciado.** O roteador olha a porta do programa para escolher o caminho?

**Resolução.** O caminho depende do computador de destino, e isso está no endereço IP. O roteador de casa também olha a porta, para saber a que aparelho da casa entregar a resposta.

**Resposta:** **em geral, não olha**. Ele escolhe pelo endereço IP.

### 6. Do cabo para o Wi-Fi
**Enunciado.** Troquei o cabo pelo Wi-Fi. Preciso trocar o navegador, ou mudar alguma coisa nele?

**Resolução.** A troca acontece nos andares de baixo. O serviço que eles entregam para cima continua o mesmo.

**Resposta:** **não muda nada no programa**. É para isso que servem as camadas.

### 7. Promessa e conversa
**Enunciado.** Qual é a diferença entre serviço e protocolo, no modelo em camadas?

**Resolução.** Um é o que o andar promete ao de cima, como “entrego em ordem”. O outro é o que ele combina com o andar igual, do outro lado.

**Resposta:** **serviço é a promessa, e protocolo é a conversa**.

### 8. Uma camada só
**Enunciado.** Por que não usar uma camada só, que faça tudo de uma vez?

**Resolução.** Imagine que surja um rádio novo. Com uma camada só, todo programa teria de ser refeito para usá-lo.

**Resposta:** **porque cada novidade obrigaria a refazer tudo**. O preço das camadas é pequeno: alguns bytes de etiqueta.

### 9. O ping falhou, e daí?
**Enunciado.** O `ping` falha, e o site abre normalmente. Há defeito?

**Resolução.** Muitos servidores e barreiras ignoram o `ping` de propósito. O pedido de verdade foi atendido.

**Resposta:** **não há defeito**. O teste que vale é o da aplicação.
