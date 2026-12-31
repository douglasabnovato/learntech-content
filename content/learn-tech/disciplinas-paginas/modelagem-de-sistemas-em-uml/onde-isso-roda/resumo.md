# Onde isso roda?

Sábado de feira, a internet da sede caiu. No balcão, vinte pessoas com sementes na mão, e a tela girando. O programa estava perfeito. Só que ele morava em outro lugar.

**Antes de começar:** os componentes, do [capítulo 2](/disciplinas/modelagem-de-sistemas-em-uml/trocar-sem-abrir).

## A ideia central: arquivo dentro de máquina
O **diagrama de implantação** responde a uma pergunta: [que arquivo vai para que lugar](https://www.uml-diagrams.org/deployment-diagrams-overview.html), e por onde eles conversam.

| Palavra | O que é | Na casa |
|---|---|---|
| **nó** | uma máquina, ou um programa que roda outros; desenha-se como um cubo | o servidor, o navegador |
| **artefato** | o arquivo que se copia para lá | `casa-servidor.js`, `pagina.zip`, `casa.db` |
| **caminho** | a linha entre dois nós | HTTPS, na porta 443 |

Um componente não vai direto para a máquina. Ele vira um **artefato**, e o artefato é que se instala. Dois componentes podem ir no mesmo arquivo.

## Exemplo completo: o que cai junto
| De | Para | Por onde |
|---|---|---|
| celular | servidor | HTTPS |
| balcão | servidor | HTTPS |
| servidor | banco | rede interna |
| servidor | mensagens | HTTPS |

A [demonstração](/laboratorio/onde-isso-roda) mostra o desenho e derruba uma parte por vez.

| Nó | Artefato | De quem é |
|---|---|---|
| celular | a página, no navegador | do sócio |
| balcão | a mesma página | da horta |
| servidor | `casa-servidor.js` | alugado |
| banco | `casa.db` | alugado |
| mensagens | (nenhum nosso) | de outra empresa |

**1. Diga o que cada tarefa atravessa.** Emprestar no balcão: balcão, servidor e banco. Avisar: servidor, banco e mensagens.

**2. Derrube um de cada vez.**

| Caiu | ver o catálogo pelo celular | emprestar no balcão | avisar da devolução |
|---|---|---|---|
| celular | não | sim | sim |
| balcão | sim | não | sim |
| servidor | não | não | não |
| banco | não | não | não |
| mensagens | sim | sim | não |

O servidor e o banco derrubam tudo. E falta uma linha: "a internet da sede" não é nó, é **caminho**. Sem ele, o balcão fica como se o servidor tivesse caído.

**3. A decisão.** O que não pode parar no sábado? Emprestar. Então o balcão ganha dois artefatos novos: o programa que empresta e a `copia-do-dia.db`, com o catálogo, os sócios e os empréstimos abertos da manhã. Sem internet, ele empresta pela cópia, anota e manda depois. O catálogo do celular pode esperar.

**4. O preço.** Durante a queda, o balcão não vê o que foi emprestado fora dele. Se só o balcão empresta, tudo bem. Se houver dois balcões, o mesmo pacote pode sair duas vezes. Essa escolha é de [Sistemas Distribuídos](/disciplinas/sistemas-distribuidos), e quem decide é a horta. As tabelas foram conferidas por um programa.

## Ler a segurança no desenho
O desenho mostra também quem **não** fala com quem. Não há linha entre o celular e o banco. Se alguém puser uma, a senha do banco terá de ir para o celular de cada sócio. A linha que falta é uma regra. Escreva-a ao lado.

## De tipo ou de verdade?
- **De tipo:** "um servidor, um banco". Serve para conversar.
- **De verdade:** "servidor `horta-1`, versão 3.2, 2 GB". Serve para o dia em que algo cai.

Faça um para cada ambiente: teste e uso. A maior surpresa costuma estar na diferença entre os dois. E nunca ponha senha no desenho.

## Passo a passo
1. Liste as máquinas, inclusive as dos outros.
2. Ponha em cada uma o arquivo que vai para lá.
3. Ligue as que conversam. Escreva como: protocolo e porta.
4. Escolha as três tarefas mais importantes e siga o caminho.
5. Derrube um nó e um caminho de cada vez.
6. Para o que não pode parar, decida: cópia, espera ou papel.
7. Guarde o desenho **fora** da máquina que pode cair.

## Para fazer hoje
Desenhe as máquinas de um sistema que você usa. Derrube uma. O que ainda funciona?

**Referência.** Conteúdo criado a partir do estudo da disciplina de Modelagem de Sistemas em UML do curso de Análise e Desenvolvimento de Sistemas do Tecnólogo da Estácio em 2023.
