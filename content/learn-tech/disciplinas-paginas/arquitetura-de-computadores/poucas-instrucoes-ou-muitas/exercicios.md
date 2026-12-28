# Poucas instruções ou muitas: exercícios resolvidos

Na comparação das cestas, ir à memória custa 5 batidas do relógio, e somar custa 1.

## Reconhecer o estilo

### 1. Duas pistas
**Enunciado.** Numa máquina, todas as instruções têm 4 bytes. Em outra, uma instrução soma dois valores que estão na memória. Qual parece RISC, e qual parece CISC?

**Resolução.** No RISC, o tamanho costuma ser igual, e só trazer e levar mexem na memória. Fazer tudo numa instrução só é do outro estilo.

**Resposta:** a primeira parece **RISC**, e a segunda, **CISC**.

### 2. O que está errado na frase
**Enunciado.** "RISC é mais rápido porque o programa tem menos instruções." O que está errado nessa frase?

**Resolução.** Para somar 3 pontos, o estilo RISC usou três instruções, e o outro, uma. O "reduzido" é o trabalho de cada instrução.

**Resposta:** o programa costuma ter **mais instruções**, e não menos. O que se busca é que cada uma seja simples e previsível.

### 3. Muitos registradores
**Enunciado.** Por que ter muitos registradores, aqueles lugares dentro do processador, ajuda um programa a andar?

**Resolução.** Buscar na memória custa 5 batidas na nossa comparação, e somar custa 1. O que já está no registrador não paga a viagem.

**Resposta:** porque o que fica neles **não precisa ser buscado de novo** na memória.

## Contar as idas à memória

### 4. Duas somas seguidas
**Enunciado.** O programa faz `a = a + 1` e depois `a = a + 2`. Quantas idas à memória há com `a` guardado no registrador? E sem guardar?

**Resolução.** Guardando, traz uma vez, soma duas e leva uma vez. Sem guardar, cada soma traz e leva: 2 × 2.

**Resposta:** são **2 idas** com o registrador e **4 sem** ele.

### 5. A partir de quantas cestas
**Enunciado.** Nas cestas, tudo junto custa 11 batidas por cesta. Separado custa 10, mais 1 por cesta. A partir de quantas cestas o separado ganha?

**Resolução.** Com 1 cesta: 11 e 11, empate. Com 2: 22 contra 12. Daí em diante, a distância só aumenta.

**Resposta:** a partir de **2 cestas seguidas**, com 12 batidas contra 22.

### 6. Uma por batida
**Enunciado.** Uma linha de 5 etapas trabalha sem parar. Quantas instruções ela termina por batida, depois de cheia?

**Resolução.** Cada instrução leva 5 batidas para atravessar. Mas há sempre cinco na linha, e sai uma atrás da outra.

**Resposta:** perto de **1 instrução por batida**, se nada fizer a linha esperar.

## No dia a dia

### 7. JavaScript no Arm
**Enunciado.** Um programa escrito só em JavaScript precisa de uma versão própria para rodar num processador Arm?

**Resolução.** O texto do programa não é língua de máquina. Quem o traduz é o Node ou o navegador, e esses, sim, são compilados para cada família.

**Resposta:** **o programa não precisa**; o Node ou o navegador, sim. Atenção aos pacotes que trazem pedaços já compilados.

### 8. Por que o x86 não some
**Enunciado.** Famílias como o Arm e o RISC-V partem de línguas mais simples. Por que o x86, tão antigo, não desaparece?

**Resolução.** Há décadas de programas prontos para ele. Trocar de língua pede compilar de novo ou traduzir tudo.

**Resposta:** por causa dos **programas que já existem**. Uma língua vale também pelo que já foi escrito nela.

### 9. Avisar antes de instalar
**Enunciado.** Um pacote do seu projeto só funciona em processadores `x64`. Como avisar quem tentar instalar em outro?

**Resolução.** O arquivo `package.json` tem o campo [`cpu`](https://docs.npmjs.com/cli/v11/configuring-npm/package-json), com a lista das famílias aceitas. Fora da lista, o npm recusa instalar.

**Resposta:** com **`"cpu": ["x64"]`** no `package.json`. É melhor parar na instalação do que falhar depois.
