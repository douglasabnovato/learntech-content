# Pedir ao dono da casa

O seu programa não sabe ler um arquivo. Nem mostrar uma letra, nem abrir uma conexão. Ele **pede**. Todo programa que faz algo útil passa a vida pedindo ao núcleo do sistema. Este capítulo mostra o pedido, e como nasce e termina um programa.

**Primeira leitura:** [Quem pode mexer na máquina](/disciplinas/sistemas-operacionais-ads/quem-pode-mexer-na-maquina) e [Um programa, muitos processos](/disciplinas/sistemas-operacionais-ads/um-programa-muitos-processos). Aqui medimos o preço da porta e o que a cópia não vê.

**Antes de começar:** o que o sistema faz e o revezamento, em [Um processador e vinte programas](/disciplinas/sistemas-operacionais-if/um-processador-e-vinte-programas).

## A ideia central: dois modos, uma porta
O processador tem dois modos. No **modo usuário**, ficam os programas: fazem contas e mexem na própria memória. No **modo núcleo**, fica o sistema: pode tudo.

A porta entre os dois é a **chamada de sistema**. O programa diz o que quer, o processador troca de modo, o núcleo confere se pode, faz e devolve. É a [interface básica](https://man7.org/linux/man-pages/man2/syscalls.2.html) entre um programa e o Linux.

A conferência é o ponto. Se o programa pudesse mexer no disco direto, nenhuma permissão valeria.

## A porta tem preço
Gravar 1 MB, um byte por pedido: **1.048.576** passagens pela porta. Em pedaços de 64 KB: **16**. O dado é o mesmo.

Por isso as linguagens juntam o que você escreve e pedem de uma vez. Isso se chama **buffer**. Efeito colateral: se o programa morrer antes, o que estava juntado se perde.

## O que é um processo
É um programa rodando, com tudo o que é dele:

| Tem | Para quê |
|---|---|
| memória própria | ninguém mais lê nem estraga |
| número (PID) | ser citado |
| arquivos abertos | o núcleo lembra onde parou |
| dono | conferir permissão |
| um pai | alguém para avisar quando acabar |

No UNIX, um processo nasce de uma **cópia** de outro, com [`fork`](https://man7.org/linux/man-pages/man2/fork.2.html). Parece caro. Não é: as páginas de memória ficam divididas, e só se copia a que alguém mudar.

## Exemplo completo: a cópia não fala com o original

```bash
x=1; ( x=2; echo "dentro: $x" ); echo "fora: $x"
```

```tela
dentro: 2
fora: 1
```

1. Os parênteses criam outro processo, com uma cópia da memória.
2. Lá dentro, `x` vira 2. É o `x` da cópia.
3. A cópia termina. O original continua com 1.

Se a cópia não pode mudar o original, como ela responde? Com o que imprime, com um arquivo ou com o **número de saída**:

```bash
( exit 3 ); echo "saiu com: $?"
```

```tela
saiu com: 3
```

Zero quer dizer "deu certo". Qualquer outro número é um erro, e cada programa explica os seus. É esse número que faz a integração contínua ficar verde ou vermelha.

A [demonstração](/laboratorio/pedir-ao-dono-da-casa) conta as passagens pela porta, mostra a cópia mudando só o que é dela e compara os dois jeitos de encerrar.

## Processo ou linha de execução?

| \ | Processo | Linha de execução (*thread*) |
|---|---|---|
| memória | separada | **dividida** com as outras do mesmo processo |
| conversar | precisa de um canal | basta escrever na memória |
| se uma quebra | as outras seguem | em geral, caem todas |
| risco | gastar mais | uma estragar o dado da outra |

Navegadores separam sites em processos por segurança: se um falha, o resto continua. O risco da memória dividida é o [capítulo 3](/disciplinas/sistemas-operacionais/um-mais-um-deu-um).

## Passo a passo: o programa que não fecha
1. Ache o número dele: `ps` ou o gerenciador de tarefas.
2. Peça para terminar: `kill 1234`. Ele pode salvar e fechar os arquivos.
3. Espere alguns segundos.
4. Só então force: `kill -9 1234`. Ele não fica sabendo, e nada é salvo.
5. Veja se deixou filhos rodando.

## Para fazer hoje
Rode um comando que falhe e, em seguida, `echo $?`. Procure na ajuda do comando o que o número quer dizer.
