# Onde eu estou?

Num exercício de 2016, os comandos eram estes: criar a pasta `iso`, criar a pasta `curso`, entrar em `curso`. A resposta anotada era `/home/aluno/iso/curso`. A resposta certa é outra. O terminal fez exatamente o que foi pedido, e não o que se queria.

**Antes de começar:** você precisa do Git Bash, no Windows, ou de um terminal no Linux ou no Mac. Trabalhe numa pasta de teste.

## A ideia central: tudo depende de onde você está
O terminal está sempre **dentro** de uma pasta. Um nome sem barra na frente é procurado ali.

| Escrito | Quer dizer |
|---|---|
| `/home/aluno/iso` | o caminho inteiro, a partir da raiz: vale de qualquer lugar |
| `iso` | a partir de onde estou |
| `.` | aqui |
| `..` | a pasta de cima |
| `~` | a minha pasta |

## Exemplo completo: a pasta que foi parar no lugar errado
**1. O que foi digitado:**

```bash
mkdir iso
mkdir curso
cd curso
pwd
```
```tela
/home/aluno/curso
```

**2. Por quê?** Criar a pasta não é entrar nela. Quando `curso` foi criada, o terminal ainda estava em `/home/aluno`. As duas ficaram lado a lado.

**3. O conserto:** entrar antes de criar.

```bash
mkdir iso
cd iso
mkdir curso
cd curso
pwd
```
```tela
/home/aluno/iso/curso
```

**4. Ou de uma vez.** O `-p` cria o caminho todo, e não reclama se já existe:

```bash
mkdir -p iso/curso
cd iso/curso
pwd
```
```tela
/home/aluno/iso/curso
```

**O hábito:** `pwd` antes de criar, mover ou apagar. Custa um segundo.

## Um sinal a mais apaga o arquivo
`>` grava **por cima**. `>>` acrescenta.

```bash
echo linha1 > notas.txt
echo linha2 > notas.txt
cat notas.txt
echo linha3 >> notas.txt
cat notas.txt
```
```tela
linha2
linha2
linha3
```

A `linha1` se perdeu, sem aviso e sem lixeira.

## Um nome para muitos
| Sinal | Vale por | Exemplo |
|---|---|---|
| `*` | qualquer coisa, até nada | `*.txt` |
| `?` | um caractere | `foto?.jpg` |
| `[ab]` | um destes | `turma[ab]` |

```bash
touch foto1.jpg foto2.jpg foto10.jpg nota.txt
echo foto?.jpg
echo foto*.jpg
```
```tela
foto1.jpg foto2.jpg
foto1.jpg foto10.jpg foto2.jpg
```

O `?` deixou a `foto10` de fora. Quem troca os sinais por nomes é o **terminal**, antes de chamar o comando. Por isso, teste com `echo` antes de usar com `rm`.

## Dois nomes para o mesmo arquivo
Um **atalho** (`ln -s`) guarda o caminho até o outro. Se o arquivo some, o atalho aponta para o nada. Um **nome a mais** (`ln`) é o mesmo arquivo, com outra porta:

```bash
echo oi > praticas.txt
ln praticas.txt outra-porta
echo nova >> outra-porta
cat praticas.txt
rm praticas.txt
cat outra-porta
```
```tela
oi
nova
oi
nova
```

Apagar um nome não apaga o conteúdo enquanto houver outro nome.

## Passo a passo: antes de apagar
1. `pwd`: estou onde penso?
2. `echo` com o mesmo padrão: são esses os nomes?
3. Nome com espaço? Ponha aspas: `rm "meu arquivo.txt"`.
4. Prefira mover para uma pasta de saída e apagar depois.
5. Nunca cole `rm -rf` de um site sem entender cada pedaço.

## Para fazer hoje
Crie uma pasta de teste e refaça o exemplo das duas pastas. Rode `pwd` depois de cada linha.
