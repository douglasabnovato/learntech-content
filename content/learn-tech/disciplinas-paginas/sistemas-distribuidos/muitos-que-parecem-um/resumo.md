# Muitos que parecem um

Oito bibliotecas de bairro emprestam livros entre si. Quem procura "Iracema" não quer saber em qual das oito ele está. Quer digitar o nome e receber uma resposta. Fazer oito computadores parecerem **um** é o trabalho de um sistema distribuído.

**Antes de começar:** nada. Este capítulo abre a disciplina.

## A ideia central: esconder a distância, sem negar que ela existe
Um **sistema distribuído** são computadores independentes que, para quem usa, parecem um só. Esconder a distância chama-se **transparência**, e há várias:

| Esconde | Na rede de bibliotecas |
|---|---|
| **acesso** | cada uma guarda os dados de um jeito, e a tela é a mesma |
| **lugar** | ninguém precisa saber em qual prédio está o livro |
| **mudança** | o acervo mudou de prédio, e o endereço da página, não |
| **cópia** | há três cópias do catálogo, e parece uma |
| **disputa** | duas pessoas reservam ao mesmo tempo, e uma não atropela a outra |
| **falha** | uma biblioteca caiu, e a busca continua |

Esconder **tudo** é um erro. Se a biblioteca vizinha está fora do ar, a pessoa espera um minuto olhando a tela, sem saber por quê. Mostre: "a biblioteca do Centro não respondeu".

As outras metas:

- **dar acesso** a recursos que estão longe;
- **ser aberto:** regras publicadas, para que outro programa possa entrar na rede;
- **crescer** em tamanho, em distância e em número de donos.

**O que os novatos supõem.** Há uma lista famosa de enganos: a rede é confiável; a demora é zero; a largura é infinita; a rede é segura; o desenho dela não muda; há um só administrador; mandar é de graça; tudo é igual por dentro. Cada um deles é falso, e cada capítulo daqui trata de algum.

## Três famílias
- **De cálculo.** Muitas máquinas para uma conta. No **aglomerado** (*cluster*), são iguais, numa sala. Na **grade**, são de donos diferentes.
- **De informação.** Sistemas de empresa que precisam concordar: a reserva, a multa e o cadastro. É o assunto do [capítulo 7](/disciplinas/sistemas-distribuidos/metade-feito).
- **Espalhados no ambiente.** Sensores, relógios, a casa. São pequenos, têm bateria e entram e saem da rede. Quem os projeta supõe que tudo muda o tempo todo.

## Exemplo completo: onde está o livro?
As ligações entre as oito bibliotecas, inventadas para o exemplo:

```text
A: B C
B: A D E
C: A E F
D: B G
E: B C G
F: C H
G: D E H
H: F G
```

**Jeito 1, um catálogo central.** A pergunta, e recebe a resposta: **2** mensagens. É simples e rápido. Se o catálogo cai, ninguém acha nada.

**Jeito 2, perguntar aos vizinhos.** Não há catálogo. A pergunta a B e a C, que perguntam aos vizinhos deles, e assim por diante. É a **inundação**. Quem já ouviu a pergunta não a repassa. E ela leva um **fôlego**, que cai 1 a cada passo:

| Fôlego | Mensagens | Bibliotecas alcançadas |
|---|---|---|
| 1 | 2 | 3 |
| 2 | 6 | 6 |
| 3 | 10 | **8** |
| 4 | 13 | 8 |

Só a pergunta já custa 10 mensagens. Com fôlego 2, a pessoa ouve "não achei", e o livro estava em H. Com 4, gastam-se 3 a mais, à toa.

**Jeito 3, misturar.** Três bibliotecas maiores, as **superpares**, guardam o catálogo das vizinhas. A pergunta à sua, que pergunta às outras duas. Com as respostas, são `2 + 2*2`, ou seja, 6 mensagens.

Há um quarto jeito, sem chefe e sem inundar: combinar **antes** quem guarda cada nome. É o [capítulo 10](/disciplinas/sistemas-distribuidos/quem-guarda-este-nome).

A [demonstração](/laboratorio/muitos-que-parecem-um) deixa você mudar o fôlego da pergunta, ligar cópias e levar o dado ou o programa.

## As formas de organizar
Os três jeitos são **arquiteturas de sistema**: centralizada, descentralizada e híbrida. A rede em que cada um se liga a quem quiser, como no jeito 2, é a **ponto a ponto não estruturada**. A do capítulo 10, em que uma conta decide quem guarda o quê, é a **estruturada**. Dentro do programa, há também um **estilo**, que diz como as partes se falam:

- **camadas:** cada uma só chama a de baixo. Tela, regras, dados;
- **objetos:** cada um chama o outro, como no [capítulo 8](/disciplinas/sistemas-distribuidos/chamar-de-longe);
- **dados no centro:** todos leem e gravam no mesmo lugar;
- **acontecimentos:** um avisa, e quem quiser escuta, como no [capítulo 9](/disciplinas/sistemas-distribuidos/deixe-recado).

As camadas podem ser cortadas em qualquer altura. A tela no celular e o resto longe. Ou a tela **e** as regras no celular, e só os dados longe. Quanto mais fica com a pessoa, menos ela espera, e mais difícil é atualizar todo mundo.

## A camada do meio
Oito bibliotecas, três marcas de computador, duas linguagens. Em vez de cada programa resolver isso, põe-se uma camada entre o sistema operacional e os programas: o **middleware**. Ele oferece, pronto: chamar de longe, mandar recado, achar pelo nome, provar quem é.

O preço: ele foi feito para o caso geral. Para o seu caso, às vezes é preciso **interceptar** uma chamada no caminho e acrescentar algo, como mandar para duas cópias. Quem chama não percebe.

## O sistema que cuida de si
Às 18h, todos consultam o catálogo. Alguém liga outra cópia à mão? O sistema pode fazer isso, numa volta que não acaba: **medir, comparar, agir**.

A regra: acima de 70% de uso, mais uma cópia. Abaixo de 30%, menos uma. Com 3 cópias a 72%, entra a quarta, e o uso cai para `3*72/4`, ou seja, 54%. Fica quieto.

E se a segunda regra fosse "abaixo de 60%, menos uma"? Com 54%, a quarta sai. O uso volta a 72%, e ela entra. **Para sempre.** Entre subir e descer, deixe uma folga maior que o efeito de uma cópia.

## Levar o dado ou levar o programa?
A estatística precisa ler 50 GB que estão no Centro. A linha passa 100 milhões de bits por segundo.

- Trazer os dados: `50*8*1000/100` dá 4.000 segundos, mais de uma hora.
- Mandar o programa, de 5 MB, e trazer só o resultado: `5*8/100` dá 0,4 segundo de ida.

É a **migração de código**. Ela pode ser:

| \ | O que viaja | Onde recomeça |
|---|---|---|
| **fraca** | só o código, com alguns dados | do início |
| **forte** | o código **e** o ponto em que estava | de onde parou |

O programa que a página manda ao seu navegador é migração [fraca](https://en.wikipedia.org/wiki/Code_mobility). Mudar uma máquina virtual de prédio, ligada, é forte. Nos dois casos, quem recebe roda código de outro: ele precisa ficar numa caixa, sem acesso ao resto.

E o que o programa usava? Um arquivo local não viaja junto. Ou se copia, ou se deixa um caminho até ele, ou se troca por um igual do lugar novo.

## Quem atende muita gente
Um servidor pode atender um por vez, ou abrir uma linha de execução para cada pedido. A caixa que isola um programa está em [Fatias da mesma máquina](/disciplinas/computacao-em-nuvem/fatias-da-mesma-maquina).

Aqui importa outra escolha. O servidor **lembra** de quem pediu?

- **Lembra:** a conversa é curta: "o próximo". Se ele cair, a conversa se perde.
- **Não lembra:** cada pedido traz tudo: "os livros de 21 a 40 de Machado". Qualquer cópia responde, e cair não estraga nada.

## Passo a passo: desenhar a primeira versão
1. Precisa mesmo ser distribuído? Um computador só, com cópia de segurança, evita os outros doze capítulos.
2. Liste o que está longe por natureza: pessoas, prédios, donos.
3. Comece **centralizado**. Meça.
4. O que aperta? Se é leitura, ponha cópias. Se é distância, ponha uma cópia perto.
5. Escolha servidores que não lembram.
6. Diga na tela quando algo longe não respondeu.
7. Só automatize o cuidado que você já faz à mão, com uma regra escrita.

## Para fazer hoje
Escolha um aplicativo. O que ele esconde de você, e o que ele deveria mostrar quando falha?
