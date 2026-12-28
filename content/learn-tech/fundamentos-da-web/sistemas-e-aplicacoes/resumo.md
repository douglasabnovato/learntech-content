# Introdução a sistemas e aplicações

## A aula em cinco linhas
- **Programar** é escrever, numa linguagem, os passos que resolvem um problema.
- O **hardware** é a parte física. O **software** é a parte escrita, que diz ao hardware o que fazer.
- O **sistema operacional** divide a máquina entre os programas.
- A **internet** liga redes. A **web** é um dos serviços que rodam sobre ela.
- Uma **aplicação web** tem uma parte no navegador, o front-end, e outra no servidor, o back-end.

# Programar

## Algoritmo
Um **algoritmo** é uma sequência de passos, clara e com fim, que resolve um problema. Ele existe antes do código. Para achar a menor nota de uma pilha de provas:

1. Pegue a primeira prova e anote a nota.
2. Pegue a próxima. Se a nota for menor, troque a anotação.
3. Repita o passo 2 até a pilha acabar.
4. A nota anotada é a menor.

Os passos 2 e 3 já têm o que todo programa tem: **decisão** e **repetição**. E a pilha vazia? O passo 1 falha. Achar esses casos é metade do trabalho.

## Do algoritmo ao programa
O computador só executa **código de máquina**, que é binário. Nós escrevemos numa **linguagem de programação**, com regras de escrita (a sintaxe) e de significado (a semântica). Um **compilador** ou um **interpretador** faz a ponte. A [aula de Linguagens e algoritmos](/fundamentos-da-web/linguagens-e-algoritmos) explica a diferença.

# Hardware

## As partes
| Parte | O que faz |
|---|---|
| Processador (CPU) | executa as instruções |
| Memória RAM | guarda o que está em uso; perde tudo sem energia |
| Armazenamento (SSD, HD) | guarda os arquivos, mesmo desligado |
| Placa-mãe | liga as peças; os caminhos são os **barramentos** |
| Fonte | alimenta tudo |

O resto são **periféricos**, separados pelo sentido do dado:
- **de entrada:** teclado, mouse, microfone;
- **de saída:** monitor, impressora, caixa de som;
- **de entrada e saída:** tela de toque, modem.

Há quem ponha também o HD, o SSD e a placa de vídeo entre os periféricos, por não serem vitais para ligar a máquina.

## O programa também fica na memória
Os primeiros computadores eletrônicos eram reprogramados trocando cabos e chaves. Na **arquitetura de von Neumann**, as instruções e os dados ficam na mesma memória. Trocar de programa é só escrever outra coisa nela.

A CPU repete um ciclo: **buscar** a próxima instrução, **decodificar** e **executar**. O [visual](/fundamentos-da-web/sistemas-e-aplicacoes/demonstracao) mostra uma máquina pequena que faz isso.

A **frequência** (o clock), em GHz, conta os ciclos por segundo: 3 GHz são três bilhões. Ela só compara bem processadores da mesma família, porque o trabalho feito em cada ciclo muda de um para outro, e o número de núcleos também conta.

## RAM e armazenamento
Abrir um arquivo é copiá-lo do armazenamento para a RAM. Salvar é o caminho de volta. O **HD** tem discos que giram e uma cabeça que lê. O **SSD** não tem parte móvel e é bem mais rápido, mas costuma custar mais por gigabyte.

## Quatro gerações
| Geração | Tecnologia |
|---|---|
| 1ª | válvulas |
| 2ª | transistores |
| 3ª | circuitos integrados |
| 4ª | muitos milhares de transistores num chip só (VLSI) |

## Escolher um computador para programar
Em 2022, uma recomendação comum era processador intermediário recente, mais de 8 GB de RAM e SSD. Os modelos envelhecem, mas a ordem da conta continua boa:
1. RAM suficiente para o editor, o navegador e um servidor local abertos ao mesmo tempo. Veja se dá para aumentar depois.
2. SSD, e não HD, para o sistema e os projetos.
3. Processador recente. Compare por testes do uso real, e não só por GHz.
4. Construção: teclado, tela, calor e conserto. É o que se usa o dia todo.

# Software
| Tipo | Papel |
|---|---|
| Sistema operacional | liga o hardware aos programas |
| Driver | ensina o sistema a falar com um aparelho |
| Ferramenta de programação | editor, compilador, interpretador |
| Aplicativo | resolve um problema da pessoa |

**Software livre** dá a liberdade de usar, estudar, mudar e redistribuir. Não quer dizer grátis. O **proprietário** tem o uso limitado pela licença, e também pode ser grátis.

# Sistema operacional

## As partes
- **Núcleo (kernel):** fala com o hardware e controla o acesso a ele.
- **Escalonador:** decide qual programa usa a CPU agora.
- **Gerenciador de arquivos:** organiza o que está no disco.
- **Interface:** janelas e ícones, ou o **terminal**, onde se escreve o comando.

## As três funções
**Processos.** Um programa em execução é um **processo**. Cada um recebe a CPU por um instante e volta para a fila. A troca é tão rápida que tudo parece rodar junto. Com vários núcleos, alguns rodam mesmo ao mesmo tempo.

O escalonador precisa equilibrar metas que brigam: ser justo, responder rápido a quem clica e não deixar a CPU parada.

**Memória.** Cada processo tem a sua área e não alcança a dos outros. A **área de transferência**, do copiar e colar, é um espaço que o sistema oferece para eles trocarem dados.

**Arquivos.** Um arquivo tem nome, tamanho, data e tipo. A **extensão**, depois do último ponto, indica o tipo, mas é só parte do nome: trocar `.png` por `.pdf` não converte nada. As **pastas** guardam arquivos e outras pastas, e o conjunto forma uma árvore.

| \ | Windows | Linux e macOS |
|---|---|---|
| Começo da árvore | uma letra por unidade, `C:\` | uma raiz só, `/` |
| Separador | `\` | `/` |
| Exemplo | `C:\aulas\web\notas.txt` | `/home/ana/aulas/notas.txt` |

## Onde ele roda
- **Computador pessoal:** Windows, macOS e as distribuições Linux.
- **Servidor:** principalmente Linux, e também o Windows Server. O que conta é estabilidade e segurança.
- **Celular:** Android, que usa o núcleo Linux, e iOS.
- **Embarcado:** relógio, caixa eletrônico, roteador. Faz poucas coisas, com poucos recursos.

# Internet

## Uma rede sem centro
A **ARPANET** ligou os primeiros quatro computadores em 1969. Ela usava **comutação de pacotes**: a mensagem é cortada em partes numeradas, e cada uma pode seguir por um caminho. Se uma linha cai, as partes vão por outra.

Um **protocolo** é um conjunto de regras combinadas para conversar. Em 1º de janeiro de 1983, a ARPANET passou a usar o **TCP/IP**, que ainda é a base da internet:
- o **IP** leva cada pacote até o endereço;
- o **TCP** numera, confere, pede de novo o que faltou e junta na ordem.

## Como a sua casa se conecta
O aparelho fala com o **roteador** ou modem. Ele usa a **rede de acesso** (fibra, cabo, rádio) para chegar ao **provedor**, que entrega um endereço IP e a saída para a internet.

## IP e MAC
| \ | Endereço IP | Endereço MAC |
|---|---|---|
| Identifica | uma conexão com a rede | uma placa de rede |
| Alcance | entre redes | só dentro da rede local |
| Formato | IPv4: quatro números de 0 a 255 | seis bytes em hexadecimal |
| Exemplo | `203.0.113.7` | `00:00:5E:00:53:01` |
| Muda? | sim, conforme a rede | vem de fábrica, mas o sistema pode trocar |

O IPv4 tem cerca de 4,3 bilhões de endereços, e já não basta. O **IPv6** usa 128 bits.

## DNS
O **DNS** troca nomes por números IP. Ele é distribuído: nenhum servidor sabe tudo, e cada um indica quem sabe mais. Foi descrito em 1983 e entrou em uso em 1984.

# Web
A web é de 1989, e não é a internet: é um serviço sobre ela, como o e-mail. Ela junta três ideias:
- o **HTML**, que escreve páginas com ligações;
- a **URL**, que dá um endereço a cada coisa;
- o **HTTP**, que pede e entrega.

O **cliente** (o navegador) pede. O **servidor** responde.

## As partes de uma URL
```
https://cantina.example:8443/busca?prato=sopa&dia=2#precos
```
| Parte | No exemplo | Obrigatória ao escrever? |
|---|---|---|
| Protocolo | `https` | não: o navegador completa |
| Servidor | `cantina.example` | sim |
| Porta | `8443` | não: 443 no https e 80 no http |
| Caminho | `/busca` | não: sem ele, vale `/` |
| Parâmetros | `prato=sopa` e `dia=2` | não |
| Âncora | `#precos` | não; fica no navegador |

Em `loja.cantina.example`, o `loja` é um **subdomínio**: um nome criado por quem é dono de `cantina.example`.

## Pedido e resposta
O navegador manda um verbo e um caminho: `GET /busca`. O servidor responde com um código e o conteúdo. `200` deu certo, `404` não existe, `500` o servidor falhou. O HTTP **não guarda memória** entre um pedido e outro. Quem faz o site lembrar de você é outra peça, como o cookie.

# Aplicações web

## Página, site e aplicação
Uma **página** é um documento com a sua URL. Um **site** é um conjunto de páginas. Uma **aplicação web** é um programa que se usa pelo navegador, sem instalar: e-mail, loja, editor de texto.

- **Site estático:** o servidor entrega arquivos prontos. É simples, rápido e barato.
- **Site dinâmico:** a página é montada na hora, em geral com dados de um banco. Quem edita usa uma tela, como a de um **CMS**, e não precisa mexer no código.

## Front-end e back-end
| \ | Front-end | Back-end |
|---|---|---|
| Roda | no navegador | no servidor |
| Cuida | do que se vê e toca | das regras e dos dados |
| Linguagens | HTML, CSS, JavaScript | JavaScript, Java, Python, PHP, C#, Go |
| Quem vê o código | qualquer visitante | só quem cuida do servidor |

A última linha tem uma consequência: **senha e regra de negócio não podem morar no front-end**. O navegador pode conferir um campo para ajudar, mas o servidor precisa conferir de novo.

## API, endpoint e JSON
Uma **API** é o conjunto de pedidos que um sistema aceita de outro. Cada endereço dela é um **endpoint**, como `/api/pratos/7`. A resposta costuma vir em **JSON**, que é texto:
```json
{ "nome": "Feijoada", "preco": 32 }
```
O JSON parece um objeto do JavaScript, mas é mais rígido: os nomes vão entre aspas duplas, e não há comentário.

## Tradicional ou SPA
No site tradicional, cada clique traz um documento novo. Na **SPA** (*single-page application*), o navegador carrega um documento só, e o JavaScript troca o conteúdo.

A SPA fica mais fluida depois de aberta. Em troca, a primeira carga pesa mais, e o endereço, o botão voltar e a leitura por buscadores passam a exigir cuidado.

# Engenharia de software

## Por que não é como fabricar
Fabricar a segunda geladeira custa quase o mesmo que a primeira. Copiar um programa custa quase nada: o custo está em **criar e manter**.

O software também não gasta com o uso. Mas ele **deteriora**: cada mudança feita às pressas deixa a próxima mais difícil.

## Cinco atividades
| Atividade | Pergunta |
|---|---|
| Comunicação | do que a pessoa precisa? |
| Planejamento | quem faz o quê, até quando, com quais riscos? |
| Modelagem | como as partes se encaixam? |
| Construção | o código funciona, e os testes provam? |
| Implantação | quem usa ficou bem atendido? |

Elas não acontecem uma vez só. O comum é dar voltas pequenas, com uma entrega em cada.

## Sete princípios
1. **Ter um motivo.** Se não serve a quem usa, não faça.
2. **Manter simples.** Simples não é malfeito: tirar o que sobra dá trabalho.
3. **Manter a visão.** Sem uma ideia central, o sistema vira remendo.
4. **Pensar em quem vem depois.** Alguém vai ler, corrigir e continuar.
5. **Estar aberto ao futuro.** As exigências mudam.
6. **Planejar o reúso.** O que se aproveita bem foi pensado para isso.
7. **Pensar antes de fazer.**

O 2 e o 5 puxam para lados opostos. Preparar tudo para um futuro que não chega também é complicar. Um bom acordo: deixe **fácil de mudar**, em vez de já deixar pronto.

## Boas práticas
Código é lido muito mais vezes do que é escrito. Nome claro, função pequena, teste e um histórico que explica o porquê valem mais do que esperteza. Código limpo não roda mais rápido por ser limpo; ele é mais fácil de corrigir.

# Áreas de trabalho
- **Front-end**, **back-end** e **full stack**, que faz os dois.
- **Mobile:** aplicativos de celular.
- **DevOps:** o caminho do código até o ar, e a saúde do que está no ar.

Três conselhos não envelhecem: comece pelos fundamentos, estude com constância e fique perto de quem sabe mais. Números de vagas e salários mudam rápido. Para decidir algo hoje, procure a pesquisa do ano.

# Enganos comuns
| Costuma-se ler | O certo |
|---|---|
| a ARPANET estava em 17 locais em 1966 | os quatro primeiros pontos são de 1969 |
| o HTTP e o HTML são de meados dos anos 90 | a proposta da web é de 1989, e o primeiro navegador e o primeiro servidor, de 1990 |
| o Red Hat é mantido pela Oracle | a Red Hat é da IBM desde 2019. A Oracle tem o Oracle Linux, que é outro |
| o MAC identifica cada máquina, e é por ele que o provedor separa os aparelhos | ele é da placa de rede, vale só na rede local, e celulares usam endereços sorteados |
| o caminho da URL é obrigatório | quem escreve pode omitir: vale `/` |
| mais frequência é mais velocidade | só vale entre processadores parecidos |
| aplicação web é tudo o que roda em servidor de terceiro | o que a define é o uso pelo navegador; parte dela roda nele, e o servidor pode ser seu |

As fontes estão em [Usos práticos e fontes](#usos-praticos-e-fontes).

## Para conferir se entendeu
1. O computador desligou no meio de um texto não salvo. Por que ele se perdeu?
2. O erro 404 prova que o DNS funcionou?
3. Por que esconder um botão no front-end não protege uma função?

<details>
<summary>Respostas</summary>

1. A parte nova estava só na RAM, que se apaga sem energia.
2. Prova que algum servidor recebeu o pedido e respondeu. Para isso, o nome precisou virar um IP, a não ser que o endereço já fosse um IP.
3. Porque o código do navegador está na mão do visitante, que pode fazer o pedido sem o botão. Quem protege é o back-end.

</details>
