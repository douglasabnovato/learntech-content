# A janela e o terminal, lado a lado: exercícios resolvidos

Nos de comando, diga em voz alta o que a linha faz antes de abrir a resposta.

## Programas e aparelhos

### 1. A receita é de outra família
**Enunciado.** O site manda rodar `sudo apt install`, e a máquina tem Fedora. O que fazer?

**Resolução.** Trocar o `apt` pelo **`dnf`** e conferir o nome do programa no repositório do Fedora.

### 2. A letra do pendrive
**Enunciado.** No Windows, o pendrive ganha uma letra. Espetei o pendrive no Linux. Que letra ele tem?

**Resolução.** **Nenhuma.** Aparece numa pasta, em geral dentro de `/media`.

### 3. O cp reclamou
**Enunciado.** Rodei `cp fotos copia`, e o comando reclamou. O que faltou?

**Resolução.** O `-R`: é uma **pasta**.

### 4. O programa continua velho
**Enunciado.** Rodei `sudo apt update`, sem erro nenhum, e o programa continua velho. Por quê?

**Resolução.** Só a lista foi atualizada. Falta `apt upgrade`.

## Conferir a viagem

### 5. Quantos arquivos na cópia
**Enunciado.** Quantos arquivos há na cópia da viagem, feita no exemplo do texto?

**Resolução.** Conte as linhas, sem os três arquivos do ensaio:

```bash
find copia -type f ! -name "*.tmp" ! -name tese.odt | wc -l | tr -d ' '
```

```tela
4
```

### 6. A cópia muda junto?
**Enunciado.** Os nomes na cópia mudaram quando renomeei as fotos?

**Resolução.** Não: cópia é **outra coisa**.

```bash
ls copia/fotos
```

```tela
praia.jpg
serra.jpg
```

## Escolher o programa

### 7. Não gostei do visual
**Enunciado.** Não gostei do visual do meu Linux. Preciso trocar de distribuição?

**Resolução.** Não. Dá para instalar **outro ambiente gráfico** e escolher na entrada.

### 8. Fora da loja
**Enunciado.** O programa não está na loja nem no repositório. E agora?

**Resolução.** Vá ao site de **quem fez**, veja se há instruções para a sua distribuição, e lembre que as correções dele podem não vir sozinhas.
