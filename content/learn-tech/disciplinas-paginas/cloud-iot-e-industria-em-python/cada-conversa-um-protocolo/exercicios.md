# Cada conversa, um protocolo: exercícios resolvidos

Primeiro o meio, depois a forma da conversa. Em cada caso, pense no tamanho do recado, na distância e na pilha.

## Por onde vai

### 1. A câmera de segurança
**Enunciado.** Uma câmera pode mandar vídeo por LoRa, já que ele alcança quilômetros?

**Resolução.** Alcance não é tudo. O LoRa manda poucos bytes por vez, e poucas vezes. Vídeo pede muita velocidade o tempo todo.

**Resposta:** **não pode mandar vídeo assim**. Perto da casa, use cabo ou Wi-Fi. Longe, veja se há rede de celular.

### 2. A pulseira
**Enunciado.** Uma pulseira precisa conversar com o celular do dono, com uma pilha bem pequena. Que meio escolher?

**Resolução.** A distância é de um braço, o recado é pequeno e a pilha manda. Wi-Fi e rede de celular gastam demais.

**Resposta:** **Bluetooth de baixa energia**, feito para perto e para pilha pequena.

### 3. Julho e janeiro
**Enunciado.** O teste do rádio no telhado funcionou em julho e falhou em janeiro. O que pode ter mudado?

**Resolução.** O aparelho é o mesmo. O caminho não: o mato cresceu, choveu ou levantaram um galpão no meio.

**Resposta:** **o caminho mudou, e não o rádio**. Teste no pior dia, e com folga.

## Em que forma

### 4. Uma leitura por hora
**Enunciado.** Um aparelho na tomada manda uma leitura por hora para um site que já existe. Que conversa escolher?

**Resolução.** O site já fala HTTP. O envelope é maior, mas uma vez por hora, na tomada, ninguém sente.

**Resposta:** **HTTP, que o site já entende**. Economizar bytes aqui não mudaria nada.

### 5. Sem ninguém no meio
**Enunciado.** O DDS publica e assina sem intermediário. Por que alguém escolheria isso, e qual é o preço?

**Resolução.** Um ponto no meio atrasa a mensagem e, se parar, para tudo. Sem ele, cada participante precisa achar os outros na rede.

**Resposta:** **para não depender de um ponto que atrasa e falha**. O preço é cada um descobrir os outros.

### 6. Filas numa placa
**Enunciado.** Usar AMQP numa placa a pilha é uma boa ideia? Onde ele se encaixa melhor?

**Resolução.** Ele oferece filas e confirmações ricas, e isso pesa em memória e em mensagens. A placa quase nunca precisa de tanto.

**Resposta:** **em geral, não é uma boa ideia**. Ele faz mais sentido entre os servidores da empresa.

## Bytes e perguntas

### 7. Dois bytes para 11,2
**Enunciado.** Como guardar 11,2 graus em dois bytes, sem usar texto?

**Resolução.** Tire a vírgula: multiplique por dez e guarde o inteiro, 112. Quem lê divide por dez.

**Resposta:** **guardar 112 e dividir por dez na leitura**. Se houver temperatura negativa, combine também o sinal.

### 8. O pacote perdido
**Enunciado.** O CoAP viaja por UDP, que pode perder pacotes. Como ele lida com uma mensagem importante?

**Resolução.** Quem manda marca a mensagem como confirmável. Sem confirmação, manda de novo, até quatro vezes no ajuste padrão.

**Resposta:** **pedindo confirmação e repetindo**. Se nem assim chegar, ele avisa o programa que falhou.

### 9. O mais moderno
**Enunciado.** Numa reunião, alguém diz: "Vamos usar o protocolo mais moderno". Que pergunta está faltando?

**Resolução.** Moderno não diz se chega ao pasto nem quanto dura a pilha. A escolha começa pelo recado.

**Resposta:** **"para mandar o quê, até onde e com que pilha?"** Sem isso, moderno não quer dizer adequado.
