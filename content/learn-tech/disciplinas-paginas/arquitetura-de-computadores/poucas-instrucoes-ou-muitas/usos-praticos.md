# Poucas instruções ou muitas: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Trocar a língua sem parar os programas
Em 2020, a Apple começou a trocar os processadores Intel dos seus computadores pelos próprios, que falam outra língua. A maioria dos programas antigos continuou abrindo, porque o Rosetta os traduz para a língua nova.

É uma ponte, e ela tem prazo. A mesma página avisa que a partir do macOS 28 isso muda, e que os programas precisam de uma versão nova.

**O que fazer:** se um programa seu só roda por tradução, anote até quando a ponte vai durar e procure a versão feita para a máquina nova.

**Fonte:** [Apple, programas para Intel e o Rosetta](https://support.apple.com/en-us/102527)
## 2. Traduzir enquanto roda
O Windows em processadores Arm abre programas feitos para x86. Ele traduz um bloco de instruções por vez, com o programa já rodando, e guarda o que traduziu.

Por isso a segunda vez pode ser mais rápida que a primeira: parte do trabalho já está pronta.

**O que fazer:** ao medir um programa traduzido, abra-o duas ou três vezes e anote cada tempo. A primeira medida, sozinha, engana.

**Fonte:** [Microsoft, como a emulação funciona no Arm](https://learn.microsoft.com/en-us/windows/arm/apps-on-arm-x86-emulation)
## 3. O contêiner que não sobe
Uma equipe monta a imagem de um contêiner num notebook e manda para o servidor. Lá, ela não abre. A imagem foi feita para `amd64`, e o servidor é `arm64`.

A documentação do Docker explica: sem emulação, um não roda no outro. A saída é publicar uma imagem com uma variante para cada família, e o Docker escolhe a certa.

**O que fazer:** confira a família dos dois lados **antes** de escolher o servidor mais barato. No Linux e no Mac, `uname -m` diz qual é: `x86_64` é o mesmo que `amd64`, e `aarch64` é o mesmo que `arm64`.

**Fonte:** [Docker, imagens para várias plataformas](https://docs.docker.com/build/building/multi-platform/)
