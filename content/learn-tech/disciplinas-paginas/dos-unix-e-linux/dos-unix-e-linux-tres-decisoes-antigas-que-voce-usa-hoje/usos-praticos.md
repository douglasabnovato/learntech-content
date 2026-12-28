# DOS, UNIX e Linux: três decisões antigas que você usa hoje: usos práticos

A fonte foi lida em 26/12/2026.

## 1. "Na minha máquina funciona"
A página pede `Logo.png`, e o arquivo se chama `logo.png`. No Windows, a imagem abre. No servidor Linux, não.

O Windows, por padrão, trata os dois nomes como o mesmo arquivo. Outros sistemas podem tratar como dois. A documentação da Microsoft pede que ninguém conte com a diferença entre maiúsculas e minúsculas.

O jeito mais barato de evitar o problema é uma regra para a equipe: nome de arquivo só com minúsculas, sem espaço e sem acento.

**Fonte:** [Microsoft, nomes de arquivos, em inglês](https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file)

## 2. O registro de um servidor
**Exemplo nosso.** Um site ficou lento de madrugada, e o registro tem 40 mil linhas. Ninguém vai ler tudo.

As quatro peças do exemplo respondem à primeira pergunta: qual erro mais se repete? Troque a palavra do `grep`, e a mesma fila responde a outra. Antes de confiar no número, confira se a primeira ordenação está lá.

## 3. O atendimento sem a tela
**Exemplo nosso.** Quem trabalha no suporte entra num computador distante e encontra só o terminal. Pode ser um Windows ou um Linux.

Saber os dois jeitos de ver a pasta, copiar e ler um texto evita depender da tela. A tabela do resumo cabe num papel ao lado do teclado. Só não treine o `del` e o `rm` com arquivos de verdade: no terminal, eles apagam sem passar pela lixeira.
