# Fatias da mesma máquina: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. A camada que se guarda uma vez só
O Docker identifica cada camada pelo conteúdo. Duas camadas iguais são a mesma, guardada uma vez só. Várias imagens feitas sobre a mesma base usam as mesmas camadas dela.

**O que fazer:** combine uma base só para os projetos da equipe. Baixa menos, ocupa menos, e a correção da base serve a todos, depois de montar de novo cada imagem e trocar as cópias.

**Fonte:** [Docker, camadas da imagem](https://docs.docker.com/learn/content/how-image-layers-and-the-build-cache-work/)
## 2. O arquivo que não vai junto
O `.dockerignore` lista o que deve ficar de fora quando a imagem é montada. O que está na lista nem chega a ser enviado para a montagem.

**O que fazer:** crie esse arquivo antes da primeira imagem. Ponha nele a pasta do Git, as dependências e todo arquivo que guarde senha.

**Fonte:** [Docker, contexto da montagem](https://docs.docker.com/build/concepts/context/)
## 3. A apostila com erro
**Exemplo nosso:** a escola imprimiu cem apostilas, e a página 12 tinha um erro. Alguém corrigiu à caneta as que achou. No semestre seguinte, imprimiram do mesmo arquivo, e o erro voltou nas cem.

**O que fazer:** achou um erro numa cópia? Corrija primeiro o original e depois troque as cópias.
