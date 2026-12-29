# Um neurônio: exercícios resolvidos

Aceso vale 1, e apagado vale 0. O neurônio responde sim quando a soma passa de zero.

## Leia os pesos

### 1. Que regra é essa?
**Enunciado.** Um neurônio tem pesos 1 e 1 e viés 0. Que regra ele segue, com entradas 0 e 1?

**Resolução.** Uma acesa: 1 + 0 + 0 = 1, sim. As duas: 2, sim. Nenhuma: 0, não.

**Resposta:** **é a regra “ou”: basta uma acesa**. Só o caso sem nada aceso fica de fora.

### 2. Agora com viés
**Enunciado.** O que muda se o viés do mesmo neurônio for −1? Refaça os quatro casos.

**Resolução.** Uma acesa: 1 − 1 = 0, não. As duas: 1 + 1 − 1 = 1, sim. Nenhuma: −1, não.

**Resposta:** **vira a regra “e”: precisa das duas**. O viés mudou a regra sem mexer nos pesos.

### 3. O contrário
**Enunciado.** Com uma entrada só, que peso e que viés fazem o neurônio responder o contrário dela?

**Resolução.** Tente peso −1 e viés 1. Com 0: 0 + 1 = 1, sim. Com 1: −1 + 1 = 0, não.

**Resposta:** **peso −1 e viés 1, por exemplo**. Outros pares também servem, como −2 e 1.

## O que o número quer dizer

### 4. Peso zero e peso negativo
**Enunciado.** Num neurônio que prevê a venda de um fardo, o que dizem um peso zero e um peso negativo?

**Resolução.** O peso multiplica a entrada. Zero apaga; negativo puxa a soma para baixo.

**Resposta:** **zero: não influi; negativo: puxa para o não**. A umidade teria peso negativo: mais úmido, menos chance de vender.

### 5. Noventa e oito por cento?
**Enunciado.** A sigmoide deu 0,98. Isso garante 98% de chance de a resposta estar certa?

**Resolução.** É um número entre 0 e 1. Para ser chance, precisa ser conferido: dos casos com 0,98, uns 98 em cada 100 deram certo?

**Resposta:** **não garante: é preciso conferir com dados**. Modelos podem ser confiantes demais.

### 6. Começar do zero
**Enunciado.** Por que começar com todos os pesos em zero não atrapalha um neurônio sozinho?

**Resolução.** Há um só, e o primeiro erro já mexe nele.

**Resposta:** **porque não há outro neurônio para ficar igual a ele**. Com vários, começar iguais faz todos andarem juntos.

## O limite de uma reta

### 7. Quantos ele acerta?
**Enunciado.** Na regra “só um aceso”, quantos dos quatro casos um neurônio acerta, no máximo?

**Resolução.** Os quatro pediriam uma reta que separasse cantos opostos. Já “ou” erra só o caso das duas acesas.

**Resposta:** **três dos quatro casos, no máximo**. O treino do capítulo nem sempre para nos três.

### 8. Uma entrada a mais
**Enunciado.** Acrescentei uma terceira entrada: “os dois acesos”. Com pesos 1, 1 e −2 e viés 0, o “só um” funciona?

**Resolução.** Um aceso: 1, sim. Os dois: 1 + 1 − 2 = 0, não. Nenhum: 0, não.

**Resposta:** **funciona nos quatro casos possíveis**. Uma boa característica pode valer uma camada.

### 9. A chuva
**Enunciado.** Três perguntas valem 1 ou 0: nuvem escura, previsão de chuva, vou de carro. Pesos 1, 2 e −2, viés −1. Levo guarda-chuva com nuvem e previsão, a pé? E de carro?

**Resolução.** A pé: 1 + 2 − 1 = 2, passa de zero. De carro: 1 + 2 − 2 − 1 = 0, não passa.

**Resposta:** **a pé, sim; de carro, não**. O peso negativo do carro empatou a soma.
