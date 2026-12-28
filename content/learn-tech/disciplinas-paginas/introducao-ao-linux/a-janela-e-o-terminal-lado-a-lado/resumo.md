# A janela e o terminal, lado a lado

Trocar o nome de uma foto: a janela ganha. Trocar o de trezentas: o terminal ganha, e não é por pouco. Os dois mexem nos **mesmos** arquivos. Aprender Linux não é largar o mouse. É saber quando soltar.

**Antes de começar:** onde você está e os sinais de apagar, em [Onde eu estou?](/disciplinas/sistemas-operacionais-if/onde-eu-estou).

## A ideia central: a tela é um programa como outro
No Linux, o ambiente gráfico é uma **peça que se troca**. Por isso dois computadores com Linux podem parecer sistemas diferentes.

- **GNOME:** uma barra, uma busca, pouca coisa na tela. É o padrão do Ubuntu.
- **KDE Plasma:** menu embaixo, muito para ajustar.
- **Xfce** e parecidos: leves, para máquinas modestas.

O curso de 2012 ensinava o **Unity**, com a barra à esquerda. Em 2017, o Ubuntu anunciou a volta ao GNOME. O nome mudou, e as ideias ficaram: **lançador**, **busca**, **áreas de trabalho** e **configurações**.

Na maioria, a tecla do Windows abre a busca. Digite as primeiras letras do programa, e Enter.

## Dois modos: gráfico e texto
O **modo gráfico** tem janelas e mouse. O **modo texto** é a tela preta, só com letras: o **console**. Ele existe mesmo com a janela aberta, por trás dela.

- **Terminal:** uma janela, dentro do modo gráfico. É o que se usa no dia a dia.
- **Console:** a tela inteira, sem janela nenhuma. **Ctrl+Alt+F3** costuma abrir um, e pede nome e senha. Para voltar, Ctrl+Alt+F2 ou F1, conforme a distribuição.

Os comandos são os mesmos nos dois. O console salva o dia quando a parte gráfica trava: entre por ele, encerre o programa que travou ou reinicie com calma. Um servidor vive só nele. O modo texto gasta pouco e serve à distância; o gráfico mostra as opções a quem ainda não sabe o nome delas.

## Uma árvore só
Não há C: e D:. Tudo sai de uma **raiz**, a barra: `/`.

| Pasta | O que tem | Você mexe? |
|---|---|---|
| `/home` | as pastas pessoais, uma por conta | **sim**, na sua |
| `/etc` | configurações do sistema | com cuidado, e cópia antes |
| `/usr` | programas e bibliotecas | não: quem mexe é o instalador |
| `/var` | o que cresce: registros, filas | para ler |
| `/tmp` | temporários | some sozinho |
| `/media`, `/mnt` | pendrives e discos ligados | sim |
| `/dev` | os aparelhos, como se fossem arquivos | não |
| `/boot` | o que liga o sistema | não |
| `/root` | a pasta do administrador | não |

Em distribuições atuais, `/bin`, `/sbin` e `/lib` são só **atalhos** para dentro de `/usr`.

**Montar** é ligar um aparelho a uma pasta. O pendrive aparece dentro de `/media`. Tire com **ejetar**: o que falta gravar é gravado.

A sua pasta pessoal tem um apelido: `~`.

## Exemplo completo: o mesmo trabalho, dos dois jeitos
Organizar os arquivos de uma viagem.

```bash
mkdir -p viagem/fotos viagem/recibos
touch viagem/praia.jpg viagem/serra.jpg viagem/hotel.pdf viagem/notas.txt
ls viagem
```

```tela
fotos
hotel.pdf
notas.txt
praia.jpg
recibos
serra.jpg
```

```bash
mv viagem/*.jpg viagem/fotos/
mv viagem/hotel.pdf viagem/recibos/
cp -R viagem copia
find viagem -type f | sort
```

```tela
viagem/fotos/praia.jpg
viagem/fotos/serra.jpg
viagem/notas.txt
viagem/recibos/hotel.pdf
```

A [demonstração](/laboratorio/a-janela-e-o-terminal-lado-a-lado) mostra o que cada comando muda nas pastas.

O `*` quer dizer "qualquer coisa": `*.jpg` são todos os que terminam assim. Ele **não** pega os ocultos.

| Na janela | No terminal |
|---|---|
| abrir a pasta | `cd viagem` |
| ver onde estou, na barra de cima | `pwd` |
| ver os ocultos: Ctrl+H | `ls -a` |
| nova pasta | `mkdir nome` |
| Ctrl+C, Ctrl+V | `cp`, e `cp -R` para pastas |
| arrastar, ou F2 para o nome | `mv` |
| Delete: vai para a **lixeira** | `rm`: **não há lixeira** |
| ajuda | `man ls`; saia com `q` |
| | `clear` limpa a tela |

**A linha que mais importa é a do Delete.** O `rm` **não pergunta nada**, com ou sem o `-r`, que leva a pasta inteira. Quem pergunta, um por um, é o `rm -i`. O `-f` cala até os avisos. Antes de apagar, ensaie com `echo` na frente:

```bash
touch copia/a.tmp copia/b.tmp copia/tese.odt
echo rm copia/*.tmp
```

```tela
rm copia/a.tmp copia/b.tmp
```

Nada foi apagado. É a lista exata do que iria embora. A tese não está nela? Então tire o `echo`.

Arquivo **oculto** é só o que começa com ponto. As configurações dos programas moram neles.

## Quando o terminal ganha: renomear em lote

```bash
cd viagem/fotos
for f in *.jpg; do mv "$f" "2026-12-$f"; done
ls
cd ../..
```

```tela
2026-12-praia.jpg
2026-12-serra.jpg
```

Com duas fotos ou trezentas, a linha é a mesma. **As aspas** protegem nomes com espaço. Ensaie primeiro com `echo mv` no lugar de `mv`: mostra o que faria, e não faz.

Lista comprida? `ls | less` mostra em páginas, e `q` sai. Tecla **Tab** completa nomes. Seta para cima repete o último comando.

## Instalar programas
No Linux, a regra é não sair procurando instalador em site. Há um **repositório**: um depósito da distribuição, com milhares de programas, verificados pela assinatura dela.

| Jeito | Como |
|---|---|
| **a loja,** com janela | busque, leia quem publica, instale |
| **o terminal** | `sudo apt update`, depois `sudo apt install nome` |

- `apt update` atualiza a **lista**. Não instala nada.
- `apt upgrade` instala as versões novas do que você já tem.
- `apt remove nome` tira o programa.

É o `apt` no Ubuntu, no Debian e no Mint. No Fedora, é o `dnf`. Há ainda formatos que servem em várias distribuições, como o Flatpak e o Snap. No Ubuntu, alguns programas da loja, como o Firefox, vêm em Snap, e não no pacote comum do `apt`.

**Chrome e Chromium não são o mesmo.** O Chromium é o projeto aberto. O Chrome é o produto do Google, feito a partir dele.

**Cuidado com a receita da internet.** Uma linha com `sudo` roda com todos os poderes. Leia cada pedaço. Não entendeu? Não rode.

### O mesmo pedido, nas outras famílias

Os comandos abaixo vêm da documentação de cada sistema. **Não foram executados aqui.**

| Família | Instalar um programa | Atualizar o sistema |
|---|---|---|
| Fedora | `sudo dnf install nome` | `sudo dnf upgrade` |
| openSUSE Leap | `sudo zypper install nome` | `sudo zypper patch` (correções) |
| openSUSE Tumbleweed | `sudo zypper install nome` | [`sudo zypper dup`](https://doc.opensuse.org/documentation/tumbleweed/zypper/) |
| Arch Linux | `sudo pacman -S nome` | `sudo pacman -Syu` |

No Arch, a [documentação](https://wiki.archlinux.org/title/Pacman) pede para atualizar o sistema **inteiro** (`-Syu`), e não só um pedaço: atualização parcial não tem suporte.

O mesmo programa pode ter outro nome em cada família. Por isso, a receita de um site para Ubuntu nem sempre serve no Fedora.

## Passo a passo: janela ou terminal?
1. É uma vez só, e quero ver? **Janela.**
2. É muita coisa igual, ou vou repetir? **Terminal.**
3. É em outra máquina, sem tela? **Terminal.**
4. Vai apagar? Liste antes.
5. Vai repetir? Guarde a linha num arquivo, com um comentário.

## Para fazer hoje
Escolha uma tarefa que você repete com o mouse. Qual comando faria a parte chata?
