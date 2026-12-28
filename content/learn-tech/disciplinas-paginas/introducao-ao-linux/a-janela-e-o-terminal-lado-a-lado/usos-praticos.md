# A janela e o terminal, lado a lado: usos práticos

A fonte foi lida em 27/12/2026.

## 1. A máquina que ninguém vê
Muitos projetos testam o próprio código a cada mudança. No GitHub, esse teste pode rodar numa máquina virtual com Ubuntu, criada só para aquele trabalho. Nela, o `sudo` não pede senha. Assim, o projeto instala sozinho o que precisa.

Ninguém abre uma janela nessa máquina. O que ela faz está escrito num arquivo de texto, comando por comando, como os deste capítulo.

**Fonte:** [GitHub, máquinas que rodam os testes](https://docs.github.com/en/actions/reference/runners/github-hosted-runners), em inglês

## 2. Suporte por mensagem
**Exemplo nosso.** "Cole esta linha e me mande o que apareceu" cabe numa mensagem. "Clique no terceiro ícone, depois na aba do meio" depende de a tela ser igual.

Quem recebe também tem um cuidado: ler cada pedaço da linha antes de rodar, ainda mais se ela tiver `sudo`.

## 3. O laboratório de máquinas velhas
**Exemplo nosso.** Os computadores da escola ficaram lentos. Antes de trocar de distribuição, a equipe instala um ambiente gráfico leve, como o Xfce, num deles, e compara.
