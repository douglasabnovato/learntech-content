# Um mapa para aprender desenvolvimento web

Um roadmap mostra tudo o que existe, e por isso assusta. Ninguém aprende tudo antes de trabalhar. Use o mapa para decidir **o próximo passo**, e não para medir o que falta.

## Como usar
1. **Uma etapa por vez.** Só avance quando a entrega estiver no ar.
2. **Metade lendo, metade fazendo**, no máximo. Se passou uma semana sem escrever código, inverta.
3. **Uma ferramenta de cada tipo.** React **ou** Vue. PostgreSQL **ou** MySQL. A segunda é bem mais rápida de aprender que a primeira.
4. **Compare com as vagas.** Leia 10 anúncios que você aceitaria e conte o que se repete. O que aparece em 7 vem antes do que aparece em 1.

## As 8 etapas
Vamos usar um só projeto, que cresce: um **controle de empréstimos**, para saber com quem estão os seus livros e ferramentas.

| Etapa | Aprender | Entrega |
|---|---|---|
| 1. Página | HTML semântico, formulários, CSS, celular | a página com a lista escrita à mão |
| 2. Comportamento | JavaScript, eventos, listas e objetos | incluir e devolver sem recarregar a página |
| 3. Versões | Git, branch, pull request, issue | o projeto no GitHub, com README |
| 4. Internet | HTTP, JSON, navegador, publicação | o projeto no ar, com um endereço |
| 5. Componentes | React, estado, rotas, TypeScript | a mesma tela, dividida em componentes |
| 6. Servidor | Node, Express, REST | uma API com criar, ler, alterar e apagar |
| 7. Dados e acesso | SQL, relacionamentos, login | cada pessoa vê só os seus empréstimos |
| 8. Qualidade | testes, CI, acessibilidade, desempenho | testes rodando sozinhos a cada mudança |

**Quer só front-end?** Etapas 1 a 5 e 8. **Só back-end?** Um pouco da 1 e da 2, e depois 3, 4, 6, 7 e 8. **As duas pontas?** Todas, mas com uma mais forte.

## Etapa por etapa
### 1. Página
A página tem três camadas: **HTML** diz o que é, **CSS** diz como aparece, **JavaScript** diz o que faz. Se o HTML está certo, a página funciona até sem as outras duas.

**Pronto quando:** dá para usar só com o teclado e numa tela de 360 pixels.

### 2. Comportamento
Funções, condições, repetição, `map`, `filter` e `find`. Guarde a lista no `localStorage` para ela sobreviver ao recarregar.

**Pronto quando:** você explica cada linha sem dizer "copiei e funcionou".

### 3. Versões
Um commit conta **uma** mudança. Trabalhe em branch e abra pull request até para você mesmo: é um treino de explicar.

**Pronto quando:** outra pessoa consegue rodar o projeto só com o README.

### 4. Internet
Saiba o que acontece entre digitar o endereço e ver a página: nome, servidor, pedido, resposta. Aprenda os verbos `GET`, `POST`, `PUT`, `PATCH` e `DELETE`, e as famílias de resposta 200, 400 e 500.

**Pronto quando:** você acha um pedido que falhou nas ferramentas do navegador.

### 5. Componentes
Comece pelo estado e pelas propriedades. Só procure uma biblioteca de estado global quando sentir o problema que ela resolve.

**Pronto quando:** você sabe dizer onde cada informação mora, e por quê.

### 6. Servidor
Uma rota faz uma coisa. O servidor **confere tudo** o que recebe, mesmo que a tela já tenha conferido.

**Pronto quando:** um pedido errado recebe uma mensagem clara, e não um erro 500.

### 7. Dados e acesso
Desenhe as tabelas no papel antes. Nunca guarde a senha: guarde um resumo dela, feito por uma função própria para senhas.

**Pronto quando:** trocar o número no endereço não mostra os dados de outra pessoa.

### 8. Qualidade
Teste primeiro o que mais doeria se quebrasse. Depois, faça os testes rodarem sozinhos.

**Pronto quando:** você muda o código sem medo.

## Os níveis
Os nomes mudam de empresa para empresa. A diferença está menos nas ferramentas e mais em **quanta incerteza** você resolve sozinho.

| Nível | Costuma receber | Costuma entregar |
|---|---|---|
| Júnior | uma tarefa bem descrita | a tarefa pronta, com perguntas pelo caminho |
| Pleno | um problema | uma solução, com as escolhas explicadas |
| Sênior | uma situação confusa | o problema definido, e o time andando melhor |

Depois do sênior, há dois caminhos: **código** (referência técnica, arquitetura, especialista) e **pessoas e produto** (liderança de time, produto, direção). Dá para trocar.

## Convivência também se treina
| Habilidade | Um treino para esta semana |
|---|---|
| Comunicação | explicar uma tarefa em 3 frases a quem não programa |
| Pedir ajuda | dizer o que tentou, o que esperava e o que aconteceu |
| Trabalho em equipe | comentar um pull request com uma pergunta, e não com uma ordem |
| Organização | começar o dia escolhendo **uma** entrega |
| Inglês técnico | ler uma página de documentação por dia, sem tradutor |

## Um plano de 12 semanas
Com cerca de 8 horas por semana, para as etapas 1 a 4:

| Semanas | Foco |
|---|---|
| 1 a 3 | página, celular e teclado |
| 4 a 7 | JavaScript e a lista funcionando |
| 8 e 9 | Git, README e pull request |
| 10 e 11 | HTTP, publicação e correções |
| 12 | mostrar a três pessoas e consertar o que travou |

É uma sugestão para ajustar, e não uma promessa. Quem tem 4 horas leva cerca do dobro.

## Comece hoje, em 30 minutos
- [ ] Marquei [no mapa](#o-mapa-para-marcar) o que já sei **mostrar**.
- [ ] Escolhi a etapa e escrevi a entrega em uma frase.
- [ ] Li três anúncios e anotei o que se repete.
