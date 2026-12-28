# O código dos outros: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O ataque com endereço certo
No caso do `event-stream`, em 2018, o código escondido mirava uma empresa só. Em qualquer outro computador, rodava e não fazia efeito. Por isso, usar o pacote sem ver nada estranho não provava nada.

**O que fazer:** ao atualizar, olhe quais pacotes novos entraram junto. Dependência que apareceu numa versão pequena merece uma pergunta.

**Fonte:** [npm, os detalhes do caso event-stream](https://blog.npmjs.org/post/180565383195/details-about-the-event-stream-incident)
## 2. O pacote não era igual ao código
No caso do `xz`, uma das partes da porta escondida estava no arquivo pronto para baixar, e não no código que todos podiam ler no repositório. Quem lesse só o repositório não veria essa parte.

**O que fazer:** quando puder, prefira pacotes que mostram de que código e de que montagem saíram. E leve a sério uma lentidão sem explicação.

**Fonte:** [Openwall, o aviso de 29 de março de 2024](https://www.openwall.com/lists/oss-security/2024/03/29/4)
## 3. A receita da sogra
**Exemplo nosso:** a receita pede “um pacote do tempero de sempre”. O tempero leva amendoim, e ninguém escreveu. Um dia, um convidado alérgico pergunta o que tem no molho.

**O que fazer:** gere a lista completa de pacotes do seu projeto e guarde-a a cada publicação. Numa notícia ruim, procure nela primeiro.
