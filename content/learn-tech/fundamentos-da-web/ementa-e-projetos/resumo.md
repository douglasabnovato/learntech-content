# Ementa e projetos

## A aula em cinco linhas
- Uma **ementa** é uma lista de assuntos. Troque cada assunto por algo que você saiba **fazer**.
- Há uma ordem: cada aula precisa de outras antes. O **mapa** mostra o caminho.
- Um **plano** usa as horas que você tem de verdade, com dias para rever.
- O **projeto** é a prova. Confira-o com uma lista e diga no README o que atendeu e como.
- Uma **vaga** se lê em partes: o que tenho, o que falta, o que pode esperar.

# O mapa

## O que cada módulo pede, e onde está
Esta é a trilha ao lado de duas ementas de curso:

| Módulo | Aulas | O que a trilha ainda não tem |
|---|---|---|
| Fundamentos e lógica | [Sistemas e aplicações](/fundamentos-da-web/sistemas-e-aplicacoes), [Linguagens e algoritmos](/fundamentos-da-web/linguagens-e-algoritmos) | |
| Terminal, Git e GitHub | [Git e GitHub](/fundamentos-da-web/git-e-github) | |
| HTML e CSS | [HTML e elementos](/fundamentos-da-web/html), [CSS](/fundamentos-da-web/css), [Elementos da página](/fundamentos-da-web/elementos-da-pagina), [HTML semântico e flexbox](/fundamentos-da-web/html-semantico-e-flexbox) | Figma |
| JavaScript e DOM | [JavaScript](/fundamentos-da-web/javascript), [Orientação a objetos](/fundamentos-da-web/orientacao-a-objetos) | TypeScript |
| React | [React e Redux](/fundamentos-da-web/react-e-redux), [React Hooks](/fundamentos-da-web/react-hooks) | testes de tela |
| Node.js e APIs | [Node.js e APIs](/fundamentos-da-web/nodejs-e-apis) | login completo, com senha guardada do jeito certo |
| SQL | [Banco de dados e SQL](/fundamentos-da-web/banco-de-dados-e-sql) | um projeto com PostgreSQL |
| Ciência da computação | [Computação](/fundamentos-da-web/computacao) | |
| Carreira | esta aula | |
| Certificações eletivas | | não há aula |

## A ordem
```text
Sistemas e aplicações
├─ HTML e elementos
│  ├─ HTML semântico e flexbox
│  └─ CSS ── Elementos da página
├─ Linguagens e algoritmos
│  ├─ Computação
│  ├─ Banco de dados e SQL
│  └─ JavaScript
│     ├─ Orientação a objetos
│     ├─ Node.js e APIs
│     └─ React e Redux ── React Hooks
└─ Git e GitHub
```
JavaScript também precisa de HTML e elementos. React e Redux também precisa de HTML semântico e flexbox.

Os links "Próxima", no fim de cada página, seguem uma ordem que respeita este mapa. Uma lista em que cada item vem depois dos que ele precisa se chama **ordem topológica**. Só é impossível se houver um círculo.

# Estudar

## Um plano que cabe na semana
Semanas = aulas × horas por aula ÷ horas por semana. Meça as horas da primeira aula: o seu número vale mais que o de qualquer curso.

## Fixar
- **Feche e lembre.** Responder sem olhar fixa mais que reler.
- **Espalhe.** Volte no dia seguinte, em uma semana e em um mês. As datas exatas importam menos que voltar.
- **Refaça sozinho.** Depois do vídeo, comece do arquivo vazio. Onde travar, está o que estudar.
- **Pergunte cedo**, com o erro completo e o que já tentou.

# Projetos

## Do pedido à tarefa
1. Quem usa, e para quê?
2. Escreva **histórias**: "quem estuda vê as tarefas de hoje".
3. Para cada uma, diga quando está **pronta**, numa frase que dá para testar.
4. Comece pela história sem a qual nada funciona, e publique cedo.

## A lista de conferência
| Confira | Como |
|---|---|
| Funciona do começo ao fim | peça a alguém que nunca viu |
| Um dado errado mostra uma mensagem clara | deixe campos vazios, desligue a internet |
| Cabe em 320 px | ferramentas do navegador |
| Funciona só com o teclado | Tab, Enter e Esc |
| O que importa tem teste | veja a [aula de JavaScript](/fundamentos-da-web/javascript) |
| Nenhuma senha ou chave no repositório | use variáveis de ambiente |
| O README diz o que é e como rodar | siga os comandos numa pasta nova |
| Há crédito ao design e ao código de outros | nome e link |
| O link no ar abre | janela anônima |

Nem todo projeto precisa de tudo. Veja a necessidade de cada item. O que não se aplica se escreve, com o motivo.

## Organizar o repositório
Um jeito comum usa `main` para o que está no ar, `developer` para as tarefas e uma branch para cada versão do design. Funciona. Duas alternativas:
- **uma branch por tarefa**, que nasce da `main`, vira pull request e some depois;
- **uma tag** para guardar uma versão pronta que não vai mais mudar.

## O README
Em ordem: o que é, em uma frase; o link e uma imagem; como rodar; o que foi atendido e como; o que aprendeu; quem fez; a licença. Sem licença, os outros podem ler o código, mas não têm permissão para reusá-lo.

## Uma lista de tarefas que cresce
Faça um projeto só, em etapas. Cada uma usa aulas da trilha:

| Etapa | O que acrescenta | Aulas |
|---|---|---|
| 1 | criar, ver, mudar e apagar, guardando em JSON | HTML e elementos, CSS, JavaScript |
| 2 | componentes e estado | React e Redux, React Hooks |
| 3 | uma API sua | Node.js e APIs |
| 4 | um banco de dados | Banco de dados e SQL |
| 5 | testes que rodam a cada push, e ambientes separados | fora da trilha |

**Ambientes** são cópias do sistema: a de quem desenvolve (DEV), a de testes (QA), a de quem vai aprovar (UAT ou HMG) e a que todos usam (PRD).

**SOLID** são cinco conselhos para classes: uma responsabilidade só; estender sem modificar; a filha serve onde a mãe serve; interfaces pequenas; depender de abstrações. **Padrões de projeto** são soluções com nome para problemas que se repetem. Aprenda-os quando tiver o problema.

# Carreira

## Ler uma vaga
Faça três listas: **tenho**, com um projeto que prove; **falta**; **pode esperar**. Conte o que se repete em dez vagas: esse é o próximo estudo.

Duas vagas de 2022 ensinam a ler:
- a primeira é de "web júnior" e pede Python como base. HTML, CSS e JavaScript são só um extra. O título não diz tudo;
- a segunda pede front-end **ou** back-end, e não os dois. Leia o texto antes de desistir;
- a segunda também pede mais de um ano de prática. Na CLT, a empresa não pode exigir **comprovação** de mais de seis meses de experiência na mesma atividade. Vale se candidatar.

## Mostrar o que sabe
- Dois ou três projetos completos valem mais que dez pela metade.
- No currículo, diga o que fez e o que mudou.
- Na entrevista, conte em quatro partes: **situação, tarefa, ação, resultado**.
- No desafio técnico, pergunte o que não estiver claro e explique o que deixou de fora.
- Não invente números nem experiência. Uma pergunta basta para aparecer.

## Desconfie
Nenhuma vaga séria cobra taxa, pede senha ou quer dados do banco antes da contratação.

# Enganos comuns
| Costuma-se ler | O certo |
|---|---|
| "Conhecimento avançado" de tudo, já na lista de tarefas | comece com o básico e cresça por etapas |
| CRUD com "json" | JSON é um formato. Falta dizer onde guardar: no navegador, num arquivo ou num servidor |
| Design Patterns e SOLID, e entre parênteses telas responsivas e pré-processadores de CSS | são assuntos separados |
| Ao concluir o curso, a pessoa estará pronta para o mercado | nenhum curso garante. O que mostra é o projeto |

As fontes estão em [Usos práticos e fontes](#usos-praticos-e-fontes).

## Para conferir se entendeu
1. Você tem 5 aulas de 6 horas e 10 horas por semana. Quantas semanas?
2. Uma chave foi para o GitHub, e você apagou a linha. Resolveu?
3. Uma vaga pede seis coisas e você tem quatro. E agora?

<details>
<summary>Respostas</summary>

1. Três semanas: 30 horas divididas por 10.
2. Não. Ela está no histórico. Troque a chave no serviço.
3. Veja se as que faltam são requisito ou diferencial, e quanto tempo levam. Em geral, vale se candidatar e dizer o que está estudando.

</details>
