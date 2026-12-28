# Do pedido ao protótipo

O programa funciona. Agora, a parte que decide se ele vai ser usado: três voltas com quem vai usar. Este capítulo serve também de roteiro para um trabalho de extensão, em que o programa é feito com alguém da comunidade.

## A ideia central: do rabisco ao programa

| Nível | O que é | Responde | Custa mudar |
|---|---|---|---|
| rabisco | papel e lápis | é esta a tarefa? | um minuto |
| esqueleto (*wireframe*) | caixas e textos, sem cor | está na ordem certa? | alguns minutos |
| protótipo | dá para clicar | a pessoa consegue sozinha? | horas |
| programa | guarda dados de verdade | aguenta o dia a dia? | dias |

Comece no nível mais barato que responde à pergunta. Ninguém critica à vontade uma tela que parece pronta; um rabisco, todo mundo risca.

## Antes de desenhar: descobrir o que é preciso

| Jeito | Bom para | Cuidado |
|---|---|---|
| conversa | entender a dor | a pessoa conta o ideal, e não o real |
| observar | ver o que ela faz sem notar | peça licença e explique para quê |
| oficina com todos (*JAD*) | acertar regras entre quem discorda | uma pessoa falante não é o grupo |
| olhar o papel atual | achar os dados | há campo que ninguém usa |

Escreva cada pedido de um jeito que dê para conferir:

> **Procurar um livro.** Digitando parte do nome, a voluntária vê com quem ele está, em menos de 10 segundos.

"O sistema deve ser fácil" não se confere.

## O desenho antes da tela
Duas perguntas, em papel, evitam refazer o banco na volta 2:

| Pergunta | No caderno | Desenho |
|---|---|---|
| quem faz o quê? | a voluntária empresta, devolve e procura | casos de uso |
| de que coisas se fala? | livro, pessoa, empréstimo | entidades e relações |

Se há uma tarefa que ninguém pede, ela sai do desenho. O segundo desenho está no capítulo 2 de Banco de Dados.

## Exemplo completo: as três voltas do caderno
*As pessoas e os tempos são inventados.*

**Volta 1 · procurar.** Rabisco na segunda; janela com um campo na quinta. Dona Célia digita "iracema", sem maiúscula, e a tela diz que não achou.
- *Aprendemos:* ninguém digita como está no cadastro.
- *Mudou:* a busca ignora maiúsculas e aceita um pedaço do nome.

**Volta 2 · emprestar e devolver.** Ela preenche o livro e procura o campo da data.
- *Aprendemos:* no caderno de papel, a data vem primeiro. E é sempre hoje.
- *Mudou:* o programa põe a data e **mostra** o dia da volta.

**Volta 3 · um sábado de verdade.** O papel e o programa rodam juntos. Oito empréstimos, um esquecido no programa, porque a fila cresceu.
- *Aprendemos:* na hora da fila, o papel é mais rápido.
- *Mudou:* nada no código. Combinamos anotar no papel durante a fila e passar no fim.

A solução da volta 3 não foi programar. **Perceber isso também é o trabalho.**

## A mudança do antigo para o novo
1. Copie os empréstimos abertos. Só eles.
2. Conte: quantos no papel, quantos no programa?
3. Rode os dois por uma semana e compare todo dia.
4. Combine o dia em que o papel para, e guarde-o.
5. Ensine **duas** pessoas, e deixe uma folha com as três tarefas.
6. Mostre onde está a cópia de segurança e **restaure uma** na frente delas.

## Passo a passo: o relato do projeto
1. Quem foi atendido, sem nome, e qual era a dor.
2. Como era antes, com um número: "dez minutos para achar um livro".
3. O que foi feito em cada volta, e o que se aprendeu.
4. Como ficou, com o mesmo número medido de novo.
5. O que não deu certo.
6. O que a pessoa consegue fazer sem você.

Peça autorização antes de publicar foto, nome ou dado de alguém.

## Para fazer hoje
- [ ] Mostrei um rabisco a alguém, pedi uma tarefa e fiquei calado enquanto a pessoa tentava.
