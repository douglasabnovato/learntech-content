# Quem pode o quê: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. O contêiner que não precisa ser administrador
Um site roda num contêiner como administrador, porque assim "nunca dá permissão negada". Se alguém invade o site, já entra com todas as chaves lá dentro.

A documentação do Docker recomenda: se o serviço roda sem privilégios, use `USER` para trocar para uma pessoa comum, criada antes no próprio arquivo. O trabalho que sobra é o do capítulo: descobrir quais pastas essa pessoa precisa gravar e dar só essas.

**Fonte:** [Docker, boas práticas, a instrução USER, em inglês](https://docs.docker.com/build/building/best-practices/#user)

## 2. O programa que pede para ser administrador
Você instala uma ferramenta do Node para o computador todo e recebe `EACCES`, que é "permissão negada". Muita resposta na internet manda repetir como administrador.

O manual do npm sugere outra coisa: instalar o Node por um gerenciador de versões, que guarda tudo na sua pasta. Também dá para trocar a pasta onde o npm instala. Nos dois casos, você passa a gravar onde já pode, e não abre a pasta dos outros.

**Fonte:** [npm, resolver o erro EACCES, em inglês](https://docs.npmjs.com/resolving-eacces-permissions-errors-when-installing-packages-globally)

## 3. A pasta de envios
**Exemplo nosso.** Um clube recebe comprovantes pelo site. A pasta estava em 777, "para o envio funcionar".

A equipe escreveu em palavras quem faz o quê. O programa do site grava. A tesouraria lê. Mais ninguém entra. A pasta ficou com o programa como dono e a tesouraria como grupo: **750**, e os arquivos, **640**. Depois testaram o "não": outra conta do servidor tentou abrir um comprovante, e não conseguiu.
