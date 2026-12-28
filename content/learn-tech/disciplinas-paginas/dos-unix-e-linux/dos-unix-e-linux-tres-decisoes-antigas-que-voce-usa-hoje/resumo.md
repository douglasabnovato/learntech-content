# DOS, UNIX e Linux: três decisões antigas que você usa hoje

A documentação do Windows pede, até hoje, que ninguém chame um arquivo de `con.txt`. O motivo vem do tempo do DOS. Decisões de sistema operacional duram mais que os computadores para os quais foram feitas. Este capítulo segue três famílias por essas marcas.

**Antes de começar:** no terminal, você escreve um comando e aperta Enter. Um caminho diz onde o arquivo está, pasta por pasta, como em `fotos/praia/mar.png`. Para treinar, veja [Onde eu estou?](/disciplinas/sistemas-operacionais-if/onde-eu-estou).

## A ideia central: cada sistema respondeu a uma pergunta
| \ | UNIX | DOS | Linux |
|---|---|---|---|
| Quando | 1969 | 1981 | anos 1990 |
| Para quem | um grupo dividindo a mesma máquina | uma pessoa, um computador pessoal | quem queria um UNIX que pudesse estudar e mudar |
| Pergunta | como trabalhar **juntos**? | como fazer funcionar numa máquina **pequena**? | como fazer isso **em aberto**? |
| Marca de hoje | `/`, permissões, programas pequenos ligados | `C:`, extensão de três letras, nomes reservados | servidores, celulares Android, nuvem |

Nenhuma resposta é a melhor. Cada uma é boa para a sua pergunta.

## UNIX: gente em volta da mesma máquina
Nasceu nos laboratórios Bell, em 1969, depois que o grupo saiu de um projeto maior. Dennis Ritchie conta que procuravam [mais que um lugar para programar](https://www.nokia.com/bell-labs/about/dennis-m-ritchie/hist.html): queriam um sistema que aproximasse as pessoas.

Duas consequências:

- **Permissões.** Se há várias pessoas, é preciso dizer quem pode o quê. Cada arquivo guarda três direitos, ler, escrever e executar, para três públicos: o dono, o grupo e os outros. A conta completa está em [Quem pode o quê](/disciplinas/sistemas-operacionais-if/quem-pode-o-que).
- **Troca de máquina.** Em 1973, o núcleo foi reescrito em C. Um sistema escrito numa linguagem que não é de uma máquina só pode ser levado para outra.

## DOS: caber no computador de casa
Quando assinou com a IBM, em 1980, a Microsoft [não tinha o sistema](https://computerhistory.org/blog/microsoft-ms-dos-early-source-code/). Licenciou e depois comprou um pronto, de outra empresa. O PC saiu em agosto de 1981, com disquete e uma pessoa na frente.

Não havia por que separar usuários. Isso deixou o sistema simples, e deixou um problema para depois: quando os computadores se ligaram em rede, a proteção precisou vir de fora.

Os nomes de arquivo tinham oito letras, um ponto e três letras. O Windows [ainda aceita essa forma](https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file), e nomes como `CON`, `PRN` e `NUL` seguem reservados: eram o teclado com a tela, a impressora e o "lugar nenhum".

## Linux: o mesmo desenho, em aberto
O Linux é [um clone do UNIX escrito do zero](https://www.kernel.org/linux.html), por Linus Torvalds e muita gente pela internet. "Do zero" importa: o desenho é parecido, e o código é outro.

A [licença](https://www.kernel.org/doc/html/latest/process/license-rules.html) permite usar, estudar e mudar. Quem distribui uma versão mudada precisa oferecer o código dela nas mesmas condições.

**Linux é o núcleo.** O que se instala é uma distribuição: o núcleo, mais os programas, a tela e o jeito de atualizar.

## Exemplo completo: a ideia dos programas pequenos
Qual erro mais se repete neste registro?

```text
ERRO disco
ok
ERRO rede
ERRO disco
```

Ninguém precisa escrever um programa. O `|` liga a saída de um à entrada do próximo:

```bash
grep ERRO registro.txt | sort | uniq -c | sort -rn
```

```tela
      2 ERRO disco
      1 ERRO rede
```

1. `grep` fica só com as linhas de erro.
2. `sort` põe as iguais juntas.
3. `uniq -c` junta as vizinhas iguais e conta.
4. `sort -rn` ordena pelo número, do maior para o menor.

Tire o primeiro `sort`, e a contagem erra: `uniq` só enxerga vizinhas. Cada peça faz pouco, e o que ela **não** faz também precisa ser conhecido.

## O mesmo trabalho nas duas famílias

| Fazer | DOS e Prompt do Windows | UNIX, Linux e Git Bash |
|---|---|---|
| ver a pasta | `dir` | `ls -l` |
| mudar de pasta | `cd pasta` | `cd pasta` |
| copiar | `copy a b` | `cp a b` |
| mudar o nome | `ren a b` | `mv a b` |
| mostrar um texto | `type a.txt` | `cat a.txt` |
| apagar | `del a.txt` | `rm a.txt` |
| separar pastas | `\` | `/` |
| `Foto` e `foto` | o mesmo arquivo, por padrão | dois arquivos no Linux; no Git Bash, segue o Windows: o mesmo |

## Passo a passo: levar um projeto de um para o outro
1. Escreva os nomes de arquivo em minúsculas, sem espaço e sem acento.
2. Confira se o código usa exatamente as mesmas letras do nome.
3. Use `/` nos caminhos dentro do código. As linguagens atuais aceitam nos dois.
4. Combine o fim de linha: o Windows usa dois sinais, e o Linux, um. O Git pode cuidar disso.
5. Teste no sistema de destino **antes** do dia da entrega.

## Para fazer hoje
Procure no seu projeto um nome de arquivo com letra maiúscula. Veja se o código o chama do mesmo jeito.
