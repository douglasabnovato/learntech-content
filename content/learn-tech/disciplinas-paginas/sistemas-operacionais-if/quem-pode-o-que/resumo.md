# Quem pode o quê

"Permissão negada." Muita gente responde com `chmod 777`, e funciona. Também funciona deixar a porta de casa aberta para não perder mais a chave. Este capítulo mostra como dar **só** a permissão que falta.

**Antes de começar:** binário está em [O mesmo número com outra roupa](/disciplinas/logica-computacional/o-mesmo-numero-com-outra-roupa). Permissões são uma conta em binário.

## A ideia central: três grupos, três perguntas
`rwxr-x---` parece código. São três trincas:

| Dono | Grupo | Outros |
|---|---|---|
| `rwx` | `r-x` | `---` |

Cada trinca responde: pode **ler** (`r`)? Pode **gravar** (`w`)? Pode **executar** (`x`)? Como cada resposta é sim ou não, a trinca é um número: `r` vale 4, `w` vale 2 e `x` vale 1.

`rwx` = 4 + 2 + 1 = 7. `r-x` = 5. `---` = 0. O conjunto é **750**.

### Numa pasta, as letras mudam de sentido
| Letra | Num arquivo | Numa pasta |
|---|---|---|
| `r` | ler o conteúdo | ver os nomes que há dentro |
| `w` | mudar o conteúdo | criar, apagar e trocar nomes dentro |
| `x` | rodar como programa | **entrar** e chegar ao que há dentro |

Daí duas surpresas:
- **Apagar** um arquivo depende da permissão da **pasta**, e não da do arquivo.
- Uma pasta sem `x` mostra os nomes e não deixa abrir nada.

## Exemplo completo: o trabalho em equipe
Uma pasta `notas`. A dona lê e grava. A turma do grupo `turma` só lê. O resto não entra.

**1. Escreva em palavras,** antes dos números: dona, tudo; grupo, ver e entrar; outros, nada.

**2. A pasta:** `rwx` `r-x` `---` = **750**.

**3. Os arquivos dentro:** `rw-` `r--` `---` = **640**. Notas não são programa: nada de `x`.

**4. Diga qual é o grupo.** A pasta nasce, em geral, com o grupo de quem a criou. Sem esta linha, os números valem para o grupo errado:

`chgrp -R turma notas`

O `-R` leva a troca para tudo o que há dentro. Você precisa fazer parte do grupo `turma`.

**5. As permissões:**

`chmod 750 notas` e `chmod 640 notas/*.txt`

**6. Confira** com `ls -ld notas` e `ls -l notas`: `drwxr-x---` e `-rw-r-----`. A primeira letra só diz o que é: `d` para pasta, `-` para arquivo. Olhe também a coluna do grupo, depois do nome da dona: ela tem de dizer `turma`.

**7. Teste o não.** Entre com alguém de fora do grupo e tente abrir. Permissão só está certa quando o "não" também funciona.

## Com letras ou com números
| Quero | Com letras | De → para |
|---|---|---|
| tirar a gravação dos outros | `chmod o-w` | 646 → 644 |
| tirar a gravação do grupo, e deixar todos rodarem | `chmod g-w,a+x` | 664 → 755 |
| só o dono, para ler e gravar | `chmod go-r` | 644 → 600 |

As letras **mudam** o que existe. Os números **trocam** tudo. Sem espaços: `chmod a = rw` dá erro; o certo é `chmod a=rw`.

## Com que permissão nasce?
Arquivo novo parte de 666, e pasta nova, de 777. A **umask** diz o que **tirar**:

| umask | Arquivo | Pasta |
|---|---|---|
| 022 | 644 | 755 |
| 077 | 600 | 700 |
| 113 | 664 | 664 |
| 377 | 400 | 400 |

Olhe a terceira linha. Num exercício da época, a umask 113 foi escolhida para o arquivo nascer com 664, e deu certo. Mas a **pasta** também nasceu com 664, sem `x`. Ninguém comum entra nela, nem quem a criou.

> A umask **tira** bits, e não subtrai números. Com 133, o arquivo nasce 644: 666 − 133 daria 533, que não tem sentido.

## Passo a passo: "permissão negada"
1. **Quem sou eu?** `whoami` e `groups`.
2. **O que o arquivo permite?** `ls -l arquivo`.
3. **E as pastas do caminho?** Falta `x` em alguma? `ls -ld pasta`.
4. Dê **só** o que falta, a **quem** falta.
5. Muita gente precisa? Crie um grupo. Não abra para "outros".

## Para fazer hoje
Rode `ls -l` na sua pasta e traduza três linhas para números, sem consultar a tabela.
