# O programa de ontem: usos práticos

A fonte foi lida em 26/12/2026.

## 1. Achar a mudança que trouxe o erro
O `git bisect` procura, na história de um projeto, a mudança que trouxe um defeito. Você aponta uma versão com o erro e uma antiga, sem ele. O Git escolhe uma no meio, você testa e responde se ela é boa ou ruim, e ele continua pela metade que sobrou, até achar a primeira versão ruim.

Só funciona com os dois primeiros passos do capítulo feitos: um caso que **sempre** erra, e pequeno. Se esse caso virar um programa que responde 0 quando está certo e 1 quando está errado, o `git bisect run` faz os testes sozinho.

**Fonte:** [documentação do git bisect](https://git-scm.com/docs/git-bisect), em inglês

## 2. A primeira semana com código herdado
**Exemplo nosso.** Na primeira semana, a pessoa nova não muda nada. Ela roda, anota três entradas e três saídas, e só depois corrige. Na revisão, a pergunta é "com que entrada isso falharia?", em vez de "está bonito?".

## 3. O teste que nasce do chamado
**Exemplo nosso.** Cada defeito que um cliente encontra vira um caso guardado. Assim, o mesmo erro não volta calado.
