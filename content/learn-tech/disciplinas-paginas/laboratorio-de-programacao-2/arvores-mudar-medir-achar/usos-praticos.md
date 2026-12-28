# Árvores: mudar, medir, achar: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. Achar quem está acima, na página
Uma página da internet é uma árvore de elementos. Um clique cai no elemento mais fundo, como o texto de um botão. Muitas vezes, o programa precisa do elemento **de fora**: o botão inteiro ou o cartão onde ele está.

A função `closest` faz isso. Ela começa no próprio elemento e sobe em direção à raiz, até achar um que sirva. Se nenhum serve, devolve `null`.

É o nosso caminho, percorrido de baixo para cima. Lá, cada elemento sabe quem é o pai. Nos nossos nós, não: por isso, descemos a partir da raiz.

**Fonte:** [MDN, Element.closest](https://developer.mozilla.org/en-US/docs/Web/API/Element/closest)

## 2. Procurar e apagar pastas
As pastas de um computador também formam uma árvore. O comando `find`, do Linux, tem duas opções que são ideias deste assunto:

| Opção | O que faz | Na árvore |
|---|---|---|
| `-maxdepth` | limita quantos níveis descer | parar num nível |
| `-depth` | trata o conteúdo antes da própria pasta | os filhos antes do pai |

A ação de apagar, `-delete`, liga o `-depth` sozinha. Faz sentido: o conteúdo precisa sair antes da pasta.

**Fonte:** [Linux, find(1)](https://man7.org/linux/man-pages/man1/find.1.html)

## 3. Tirar um nó sem copiar o valor, em C++
O `std::set` guarda valores em ordem. A função `extract` tira um nó de dentro dele **sem copiar nem mover** o valor: só os ponteiros mudam. Quem chamou passa a ser o dono do nó.

Para tirar o menor, basta `s.extract(s.begin())`, com o conjunto não vazio. Uma diferença para o nosso `tirarMenor`: a árvore da biblioteca pode se reequilibrar depois da saída. A nossa não se reequilibra.

**Fonte:** [cppreference, set::extract](https://en.cppreference.com/w/cpp/container/set/extract)
