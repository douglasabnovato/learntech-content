# A pousada em quatro pedaços: exercícios resolvidos

Cada pedaço é uma potência de 2 e perde dois endereços: o nome da rede e o aviso a todos.

## Fazer a conta

### 1. Quantos cabem num /27?
**Enunciado.** Quantos aparelhos cabem numa sub-rede `/27`, contando o roteador?

**Resolução.** Sobram 32 − 27 = 5 bits para os aparelhos. 2⁵ = 32 endereços. Tire os dois reservados.

**Resposta:** **30 aparelhos**, e um deles é o roteador.

### 2. Sessenta aparelhos
**Enunciado.** Preciso de uma sub-rede para 60 aparelhos, sem contar o roteador. Que tamanho escolher?

**Resolução.** Com o roteador, são 61. Um pedaço de 32 é pouco. O de 64 dá 64 − 2 = 62.

**Resposta:** **/26, que cabe apertado**. Se a rede vai crescer, /25.

### 3. Que rede é esta?
**Enunciado.** Um computador tem o endereço `192.168.50.200/26`. Qual é o nome da rede dele, e onde ela acaba?

**Resolução.** Um /26 tem 64 endereços. As faixas começam em 0, 64, 128 e 192. O 200 cai na última.

**Resposta:** **192.168.50.192**, e vai até o `.255`.

### 4. Pedaços num /24
**Enunciado.** Uma faixa `/24` será dividida em pedaços `/26`. Quantos pedaços cabem nela?

**Resolução.** Um /24 tem 256 endereços, e um /26 tem 64. 256 ÷ 64.

**Resposta:** **4 pedaços**. É o mesmo que 2 elevado à diferença, 26 − 24.

## Quem fala com quem

### 5. Redes virtuais diferentes
**Enunciado.** Dois computadores estão no mesmo comutador, em redes virtuais diferentes. Eles conseguem falar direto?

**Resolução.** A rede virtual é uma parede dentro do comutador. Para passar, é preciso subir ao roteador.

**Resposta:** **não falam direto**. Só por um roteador, e se a regra deixar.

### 6. Fala com metade
**Enunciado.** Um computador fala com metade da rede e não com a outra metade. O que olhar primeiro?

**Resolução.** Cada computador decide sozinho quem é vizinho, com a própria máscara. Se ela está errada, ele procura no lugar errado.

**Resposta:** **a máscara desse computador**. Compare com a de um que funciona.

### 7. O Wi-Fi tem senha
**Enunciado.** O Wi-Fi dos hóspedes já tem senha. Ainda é preciso separar a rede deles da rede do caixa?

**Resolução.** A senha decide quem entra. Os hóspedes têm a senha, e entram.

**Resposta:** **é preciso, sim**. A separação decide o que eles alcançam depois de entrar.

## Desenhar

### 8. A impressora de todos
**Enunciado.** A impressora serve à recepção e aos hóspedes. Em que pedaço da rede ela deve ficar?

**Resolução.** Junto do trabalho, ela abriria uma porta para os hóspedes. Num pedaço só dela, a regra libera só a impressão.

**Resposta:** **num pedaço só dela**, sem poder começar conversa com o caixa. Ou não a libere para os hóspedes.

### 9. Dois roteadores
**Enunciado.** Uma ligação entre dois roteadores precisa mesmo de 4 endereços?

**Resolução.** O /30 tem 4 e usa 2. O /31 tem só dois, e os dois servem. Foi liberado para esse caso.

**Resposta:** **não necessariamente: há o /31**. Os aparelhos dos dois lados precisam aceitar.
