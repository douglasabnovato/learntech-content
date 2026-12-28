# Falar um de cada vez, e perceber o ruído: usos práticos

A fonte foi lida em 27/12/2026.

## 1. O programa baixado chegou inteiro?
O Ubuntu publica, junto da imagem de instalação, uma lista com o resumo SHA-256 de cada arquivo. Depois de baixar, você calcula o resumo e compara. Se não bater, o arquivo se estragou: baixe de novo.

O tutorial vai além. Ele manda conferir também a **assinatura** da lista. O resumo sozinho pega o acidente. Contra quem trocou o arquivo e a lista, só a assinatura serve. É a diferença entre este capítulo e o de segredo.

**Fonte:** [Ubuntu, como conferir o que você baixou](https://ubuntu.com/tutorials/how-to-verify-ubuntu), em inglês

## 2. O cabo nas duas pontas
**Exemplo nosso.** A rede inteira da escola caiu às dez da manhã. Alguém viu um cabo solto e ligou a outra ponta no mesmo comutador. Um aviso a todos passou a rodar em círculo, sem parar. Tirar o cabo resolveu na hora.

## 3. O último dígito
**Exemplo nosso.** No cadastro de clientes, um CPF digitado com um número errado é recusado antes de ir ao banco. Os dois últimos dígitos são uma conta sobre os outros nove. É o mesmo resumo do quadro, contra erro de dedo.
