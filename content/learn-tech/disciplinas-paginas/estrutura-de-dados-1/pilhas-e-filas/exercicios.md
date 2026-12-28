# Pilhas e filas: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

Nos desenhos, a pilha é escrita do **fundo para o topo**, e a fila, do **começo para o fim**.

## Seguir passo a passo

### 1. O que falta no programa
**Enunciado.** O programa mostrou 6 e depois 9. No fim, a pilha ficou com 4 e 1. Que valores estavam no lugar de X e de Y?

```cpp
Pilha<int> p;
p.empilhar(4);
p.empilhar(X);
std::cout << p.desempilhar() << '\n';
p.empilhar(1);
p.empilhar(Y);
std::cout << p.desempilhar() << '\n';
```

**Resolução.** Cada `desempilhar` devolve o que entrou por último:

| Linha | Pilha | Na tela |
|---|---|---|
| empilhar 4 | 4 | |
| empilhar X | 4, X | |
| desempilhar | 4 | X |
| empilhar 1 | 4, 1 | |
| empilhar Y | 4, 1, Y | |
| desempilhar | 4, 1 | Y |

A primeira saída é o X, e a segunda, o Y.

**Resposta:** X = 6 e Y = 9. O 4 e o 1 nunca saíram.

### 2. Quanto tempo cada pessoa espera
**Enunciado.** Um balcão atende uma pessoa por vez, em 3 minutos. Lia chega no minuto 0, Rui no 1, Eva no 2 e Ivo no 10. Quanto cada um espera?

**Resolução.** É uma fila: o atendimento segue a ordem de chegada. Cada um começa quando chega **ou** quando o anterior termina, o que vier depois.

| Pessoa | Chega | Começa | Termina | Espera |
|---|---|---|---|---|
| Lia | 0 | 0 | 3 | 0 |
| Rui | 1 | 3 | 6 | 2 |
| Eva | 2 | 6 | 9 | 4 |
| Ivo | 10 | 10 | 13 | 0 |

**Resposta:** 0, 2, 4 e 0 minutos, com média de 1,5. O Ivo não espera: o balcão ficou parado do minuto 9 ao 10.

### 3. A fotografia de uma fila circular
**Enunciado.** Um programa parou com o vetor abaixo, `comeco = 4` e `quantos = 3`. Quem está na fila? Onde entra o próximo? Como ficam as contas depois de duas saídas?

| Casa | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Valor | 12 | 15 | 3 | 7 | 4 | 9 |

**Resolução.**
- **Na fila:** três casas a partir da 4, dando a volta: 4, 5 e 0. São o **4, o 9 e o 12**.
- **Próxima entrada:** (4 + 3) % 6 = **1**. O valor novo apaga o 15, que já não estava na fila.
- **Duas saídas:** saem o 4 e o 9. O `comeco` vai para (4 + 2) % 6 = **0**, e `quantos`, para **1**.

**O que confunde.** O 15, o 3 e o 7 são restos de valores que já saíram. Sair da fila só muda as contas: ninguém limpa a casa.

### 4. Pilha, fila ou nenhuma?
**Enunciado.** Escolha para cada caso: (a) o botão "voltar" do navegador; (b) as mensagens que esperam a internet voltar para serem enviadas; (c) os contatos do telefone, procurados pelo nome; (d) as caixas de uma mudança, umas sobre as outras.

**Resolução.** Pergunte quem precisa sair primeiro.
- **(a) Pilha.** A última página visitada é a primeira a voltar.
- **(b) Fila.** Enviadas em outra ordem, as mensagens não fariam sentido.
- **(c) Nenhuma.** Quem procura pelo nome precisa olhar o meio, e as duas só mostram uma ponta.
- **(d) Pilha.** Só dá para pegar a de cima.

**Resposta:** pilha, fila, nenhuma e pilha.

## Entender e consertar

### 5. O valor que sumiu
**Enunciado.** Nesta fila encadeada, entra o 5, ele sai, e entra o 8. Depois disso, a fila diz que está vazia. Onde está o erro?

```cpp
void entrar(int valor) {
    No* novo = new No{valor, nullptr};
    if (fim == nullptr) comeco = novo;
    else fim->atras = novo;
    fim = novo;
}

int sair() {  // só é chamada com alguém na fila
    No* velho = comeco;
    int valor = velho->valor;
    comeco = velho->atras;
    delete velho;
    return valor;
}
```

**Resolução.** Siga os dois ponteiros:

| Operação | comeco | fim |
|---|---|---|
| entra 5 | nó do 5 | nó do 5 |
| sai 5 | `nullptr` | nó do 5, **já devolvido** |
| entra 8 | `nullptr` | nó do 8 |

Como `fim` não é nulo, o `entrar` acha que há alguém na fila. Ele escreve num nó devolvido, o que já é um erro grave, e nunca muda o `comeco`.

**O conserto.** Em `sair`, depois de mudar o `comeco`: `if (comeco == nullptr) fim = nullptr;`.

**Para achar esse erro num teste:** esvazie a fila e coloque mais um. Testes que só enchem e esvaziam uma vez não o mostram.

### 6. Descobrir o que a função faz
**Enunciado.** O que esta função faz com a fila 1, 2, 3, 4, 5 e k = 3? E em geral?

```cpp
Pilha<int> p;
for (int i = 0; i < k; i++) p.empilhar(f.sair());
while (!p.vazia()) f.entrar(p.desempilhar());
for (int i = f.tamanho() - k; i > 0; i--) f.entrar(f.sair());
```

**Resolução.**

| Depois da linha | Fila | Pilha |
|---|---|---|
| 2 | 4, 5 | 1, 2, 3 |
| 3 | 4, 5, 3, 2, 1 | vazia |
| 4 | 3, 2, 1, 4, 5 | vazia |

A linha 3 deixa os três primeiros invertidos, mas no fim da fila. A linha 4 leva o 4 e o 5 para trás deles.

**Em geral:** ela inverte só os k primeiros e mantém a ordem dos outros. Com k igual ao tamanho, inverte a fila toda. É a cena "Inverter uma fila com uma pilha", da [demonstração](/laboratorio/pilhas-e-filas).

**Resposta:** função `virarComeco`. Ela recusa um k negativo ou maior que a fila.

### 7. Somar sem estragar
**Enunciado.** É preciso somar os valores de uma pilha e deixá-la como estava. Compare: (a) copiar a pilha e esvaziar a cópia; (b) passar tudo para uma pilha de ajuda, somando, e passar de volta. Conte quantas vezes se empilha ou desempilha.

**Resolução.** Com n valores:

| Parte | (a) copiar | (b) ida e volta |
|---|---|---|
| ida para a ajuda | 2n | 2n, já somando |
| volta | 3n: sai uma vez e entra em duas pilhas | 2n |
| esvaziar a cópia | n | – |
| **Total** | **6n** | **4n** |

Com 1.000 valores, são 6.000 operações contra 4.000. As duas são O(n), mas a segunda faz menos trabalho e não precisa de lugar para a cópia.

**Quando copiar vale a pena?** Quando a cópia vai continuar existindo, como numa versão guardada.

**Resposta:** (b). A função `copiar` serve para o outro caso.

### 8. Crescer de um em um ou dobrar
**Enunciado.** Uma pilha num vetor começa com 1 casa. Quando enche, cria um vetor maior e copia tudo. Quantas cópias acontecem ao empilhar 16 valores se o vetor cresce (a) uma casa por vez; (b) para o dobro?

**Resolução.**
- **(a)** A cada valor novo, copia todos os anteriores: 1 + 2 + … + 15 = **120**.
- **(b)** Copia só quando passa de 1, 2, 4 e 8 casas: 1 + 2 + 4 + 8 = **15**.

Com 1.024 valores, seriam 523.776 contra 1.023.

**A lição.** Uma entrada isolada ainda pode custar O(n). Mas, dobrando, a **média** fica sempre abaixo de duas cópias por entrada.

**O preço:** logo depois de dobrar, quase metade das casas fica sem uso.

## Programar

### 9. Duas portas, uma catraca
**Enunciado.** Há uma fila em cada porta. A catraca chama um de cada, começando pela primeira porta. Quando uma fila acaba, a outra segue sozinha. Todos passam para uma fila circular, que tem limite.

**Exemplo.** Com 1, 3, 5, 7 numa porta e 2, 4 na outra, passam **1, 2, 3, 4, 5, 7**.

**Resolução.** Guarde de quem é a vez. Se a fila da vez estiver vazia, use a outra.

**E se a fila de destino encher?** Olhe o primeiro, coloque-o no destino e **só depois** tire-o da porta. Se o destino recusar, a pessoa continua onde estava. Na ordem contrária, ela sairia de uma fila sem entrar na outra.

**Custo:** O(n), com n pessoas nas duas portas.

**Resposta:** função `alternar`.

### 10. A soma das últimas medidas
**Enunciado.** Um termômetro envia uma medida por minuto. A partir da terceira, informe a soma das **3 últimas**, sem somar tudo de novo.

**Resolução.** Guarde as medidas numa fila circular de 3 casas e mantenha a soma pronta. Quando chega uma medida:
1. se a fila está cheia, tire a mais antiga e desconte-a da soma;
2. coloque a nova e some-a;
3. se a fila está cheia, informe a soma.

| Chega | Sai | Fila | Soma |
|---|---|---|---|
| 20 | | 20 | |
| 22 | | 20, 22 | |
| 27 | | 20, 22, 27 | 69 |
| 23 | 20 | 22, 27, 23 | 72 |
| 30 | 22 | 27, 23, 30 | 80 |

A média é a soma dividida por 3: 23, 24 e cerca de 26,7.

**Custo:** O(1) por medida, qualquer que seja o tamanho da janela. Somar tudo de novo custaria O(k).

**Resposta:** função `somasDaJanela`.

### 11. Em que posição está o erro?
**Enunciado.** Um editor quer sublinhar o primeiro erro de `( )`, `[ ]` e `{ }`. Devolva a posição dele, contando a partir de 0, ou −1 se estiver tudo certo. Se sobrar algo aberto, aponte o último que ficou sem fechar.

**Resolução.** Saber só se o texto está certo não basta. A pilha guarda a **posição** de cada abertura:
1. abriu? Empilhe a posição;
2. fechou? Tire uma posição e veja se a abertura combina. Se não combinar, ou se não houver nenhuma, o erro é **aqui**;
3. o texto acabou? Se sobrou alguém na pilha, o erro é a posição do topo.

| Texto | Resposta | Motivo |
|---|---|---|
| `{[()]}` | −1 | |
| `a[i) = 2` | 3 | veio `)`, mas o `[` pedia `]` |
| `f(x))` | 4 | não há nada aberto |
| `(a + b` | 0 | o `(` ficou sem par |

**Custo:** O(n).

**Resposta:** função `primeiroErro`.

### 12. Segundos em horas, minutos e segundos
**Enunciado.** Escreva um número inteiro que não seja negativo em qualquer base. Depois, use a função para transformar 3.725 segundos em horas, minutos e segundos.

**Resolução.** Divida pela base e empilhe os restos. Eles nascem de trás para a frente, e a pilha desfaz a inversão.

| Conta | Resto | Pilha |
|---|---|---|
| 3.725 ÷ 60 = 62 | 5 | 5 |
| 62 ÷ 60 = 1 | 2 | 5, 2 |
| 1 ÷ 60 = 0 | 1 | 5, 2, 1 |

**Resposta do exemplo:** 1, 2, 5, ou seja, **1 h 2 min 5 s**.

**Dois cuidados.** O zero precisa dar um algarismo, e não nenhum: por isso o laço é `do … while`. E a base 1 nunca chegaria a zero: a função só aceita de 2 em diante.

**Resposta:** função `algarismos`. Com base 2, ela dá os mesmos algarismos de `binario`.

### 13. O caminho mais curto até a pasta
**Enunciado.** No caminho de um arquivo, `..` quer dizer "volte uma pasta", e `.`, "fique aqui". Simplifique `fotos/2013/../praia/./mar`.

**Resolução.** Leia as partes, separadas por `/`:

| Parte | O que fazer | Pilha |
|---|---|---|
| `fotos` | empilha | fotos |
| `2013` | empilha | fotos, 2013 |
| `..` | desempilha | fotos |
| `praia` | empilha | fotos, praia |
| `.` | nada | fotos, praia |
| `mar` | empilha | fotos, praia, mar |

No fim, a pilha entrega as pastas ao contrário. Cada uma entra **na frente** do texto já montado.

**O que o enunciado não diz:** e um `..` com a pilha vazia? Decidimos ignorar: não há pasta acima da primeira. Assim, `../mapa` dá `mapa`.

**Resposta:** `fotos/praia/mar`, com a função `simplificar`.

### 14. Os últimos arquivos abertos
**Enunciado.** Um programa mostra os 3 últimos arquivos abertos, sem repetir. Abrir de novo um que já está na lista leva-o para o fim. Que lista resta depois de abrir A, B, C, A e D?

**Resolução.** Use uma fila circular de 3 casas. Ao abrir um arquivo:
1. dê uma **volta completa** na fila: tire cada um e devolva-o, menos o arquivo que está sendo aberto;
2. se a fila ainda estiver cheia, tire o mais antigo;
3. coloque o arquivo no fim.

| Abre | Fila |
|---|---|
| A, B, C | A, B, C |
| A | B, C, A |
| D | C, A, D |

**A ordem dos passos importa.** Tirar o mais antigo antes da volta faria perder um arquivo à toa quando o nome é repetido.

**Resposta:** C, A, D, com a função `abrir`.

### 15. A sala de espera
**Enunciado.** Numa sala de espera, as pessoas chegam, são chamadas na ordem de chegada e podem desistir. Quando alguém desiste, informe quantas pessoas estavam na frente dela.

**Resolução.** Uma fila só oferece as pontas, e quem desiste pode estar no meio. A saída é dar **uma volta completa**: cada pessoa sai e entra de novo no fim, menos quem desistiu. Quem saiu antes dela estava na frente. No fim da volta, a ordem dos outros é a mesma.

**Exemplo.** Chegam Ana, Bento, Cora e Davi.

| Pedido | Resposta | Fila |
|---|---|---|
| Cora desiste | 2 na frente | Ana, Bento, Davi |
| chamar | Ana | Bento, Davi |
| Bento desiste | 0 na frente | Davi |
| Bento desiste de novo | −1: não está na fila | Davi |
| chamar | Davi | vazia |

A cena "Sala de espera: quem está no meio desiste", da [demonstração](/laboratorio/pilhas-e-filas), mostra a volta.

**Custo:** O(1) para chamar e O(n) para desistir. A chegada também custa O(n) aqui, porque confere se o nome já está na fila.

**Resposta:** classe `SalaDeEspera`.
