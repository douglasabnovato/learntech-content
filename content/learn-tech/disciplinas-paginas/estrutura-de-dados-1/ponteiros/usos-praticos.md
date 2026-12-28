# Ponteiros e alocação dinâmica: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. Segurança de navegadores
Os erros deste capítulo não são só de iniciante. O projeto Chromium, base do Chrome, analisou 912 falhas de segurança graves ou críticas da versão estável, desde 2015. Cerca de **70%** eram problemas de memória, e metade desses era **uso depois do `delete`**, o ponteiro solto da [demonstração](/laboratorio/ponteiros).

O motivo é o que torna o erro difícil de achar: o programa parece funcionar. Quem ataca procura fazer o bloco devolvido ser ocupado por dados escolhidos por ele.

**Fonte:** [Chromium, Memory safety](https://www.chromium.org/Home/chromium-security/memory-safety/)

## 2. As listas do Python
Uma lista do Python parece crescer sem limite, sem nenhum `new`. Por baixo, no interpretador CPython, ela é um **vetor contínuo de referências**, com o endereço do vetor e o tamanho guardados à parte. É o vetor dinâmico deste capítulo.

Dois detalhes da documentação ligam os pontos:
- o custo de `lista[i]` não depende do tamanho da lista. É a conta do endereço: começo mais i passos;
- quando falta espaço, a lista reserva **mais do que precisa**. Assim, as próximas inclusões não pedem memória de novo.

É a mesma ideia da folga da matriz esparsa, no [capítulo 5](/disciplinas/estrutura-de-dados-1/matriz-esparsa), mas com um limite que cresce.

**Fonte:** [Python, perguntas sobre o projeto da linguagem](https://docs.python.org/3/faq/design.html)

## 3. Ferramentas que acham o erro
A [demonstração](/laboratorio/ponteiros) avisa quando uma linha sai do bloco. Para programas de verdade, existe o **AddressSanitizer**. Basta compilar com `-fsanitize=address`, e o programa passa a acusar:
- acesso fora do bloco;
- uso depois do `delete`;
- `delete` repetido ou inválido;
- vazamentos, recurso que a documentação do Clang ainda marca como experimental.

O programa fica cerca de duas vezes mais lento, segundo a documentação. Por isso, a ferramenta serve para testes, e não para a versão entregue. É com ela que vale rodar os testes deste capítulo.

**Fonte:** [Clang, AddressSanitizer](https://clang.llvm.org/docs/AddressSanitizer.html)
