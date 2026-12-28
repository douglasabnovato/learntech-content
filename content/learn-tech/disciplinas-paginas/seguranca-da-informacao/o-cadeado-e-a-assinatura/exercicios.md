# O cadeado e a assinatura: exercícios resolvidos

Escolher a ferramenta pelo medo: que leiam, que mudem ou que finjam.

## Escolher pelo medo

### 1. Que ferramenta?
**Enunciado.** (a) Saber se o arquivo baixado chegou inteiro. (b) Proteger o notebook que pode ser roubado. (c) Provar quem aprovou o pedido.

**Resolução.** Primeiro o medo: mudar, ler ou fingir.

**Resposta:** **(a) resumo; (b) cifra do disco; (c) assinatura**.

### 2. O computador ligado
**Enunciado.** O disco está cifrado, e o computador está ligado e destravado na mesa. A cifra protege?

**Resolução.** Com a máquina ligada, a chave está em uso.

**Resposta:** **não: a cifra do disco protege a máquina desligada**. Trave a tela ao sair.

### 3. A lista vazou
**Enunciado.** A lista de resumos de senha vazou. As senhas foram descobertas?

**Resolução.** Quem roubou testa palpites. Uma função lenta e um sal diferente por pessoa atrasam cada um.

**Resposta:** **as fracas, em pouco tempo; as longas resistem muito mais**. Avise e peça a troca de qualquer jeito.

## Que chave usar?

### 4. Só a Nair lê
**Enunciado.** Téo quer que só Nair leia a mensagem. Com qual chave ele fecha?

**Resolução.** Só a privada dela abre o que a pública dela fechou.

**Resposta:** **com a chave pública de Nair**.

### 5. Foi a Nair
**Enunciado.** Nair quer provar que a receita é dela. Com qual chave ela assina?

**Resolução.** Só ela tem a chave privada. Todos conferem com a pública.

**Resposta:** **com a chave privada dela mesma**.

### 6. As duas coisas
**Enunciado.** E se Nair quiser provar que foi ela e, ao mesmo tempo, que só Téo leia?

**Resolução.** Uma chave é de quem escreve, e a outra, de quem lê.

**Resposta:** **assina com a própria privada e fecha com a pública de Téo**.

## As contas por dentro

### 7. Descobrir a privada
**Enunciado.** Quem tem a chave pública consegue descobrir a privada?

**Resolução.** Seria preciso separar o produto nos dois primos. Com 187 = 11 × 17, é fácil.

**Resposta:** **com os tamanhos atuais, não há jeito viável conhecido**. No nosso 187, sim, em segundos.

### 8. Quarenta e cinco chaves
**Enunciado.** Dez pessoas querem conversar em pares, cada par com a sua chave secreta. Quantas chaves são?

**Resolução.** Cada uma das 10 combina com 9, e cada par foi contado duas vezes: 10 × 9 ÷ 2.

**Resposta:** **45 chaves**. Com par público e privado, bastam 10 pares.

### 9. Fechar o 5
**Enunciado.** No RSA de brinquedo, com 3 e 187, feche a mensagem 5 com a chave pública.

**Resolução.** 5 × 5 × 5 = 125, e 125 é menor que 187.

**Resposta:** **125, que é o resto da divisão por 187**.
