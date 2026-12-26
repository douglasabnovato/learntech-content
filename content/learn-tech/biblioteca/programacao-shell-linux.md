# Programação Shell Linux, de Julio Cezar Neves: o terminal que trabalha por você

**O que é.** Um livro brasileiro, na 8ª edição, de 2010, pela Brasport: comandos na primeira parte e programação na segunda, com muito bom humor.

**Para quem.** Quem repete a mesma tarefa no computador toda semana.

**O que foi lido para esta página.** Os trechos sobre aspas e crase, `uniq`, código de retorno, `while`, a agenda de telefones e o `trap`. O resto não é avaliado aqui. Os roteiros são nossos e foram executados.

## A ideia central: peças pequenas, ligadas por um cano
Cada comando faz uma coisa só. O `|` leva a saída de um para a entrada do outro. Você não procura "o programa que faz tudo": monta uma linha.

```bash
printf '%s\n' "erro rede" "ok" "erro disco" "erro rede" "erro rede" "erro disco" "erro tela" |
  grep '^erro' | sort | uniq -c | sort -rn | head -n 3
```

Lê-se da esquerda para a direita: só os erros; em ordem; conte os iguais; do maior para o menor; os três primeiros. **Resultado: 3 de rede, 2 de disco, 1 de tela.**

Monte assim também: rode a primeira peça, olhe, acrescente a segunda, olhe.

## Aspas: a maior fonte de defeitos

| Escrevo | O Shell faz |
|---|---|
| `"$nome"` | troca pelo valor e mantém como **uma** coisa |
| `$nome` | troca pelo valor e **corta** nos espaços |
| `'$nome'` | não troca nada: é o texto literal |
| `$(date)` | executa e põe o resultado no lugar |

```bash
arquivo="minhas notas.txt"
touch "$arquivo"
ls $arquivo      # procura dois: "minhas" e "notas.txt"
ls "$arquivo"    # certo
```

O livro conta esse erro numa agenda de telefones: procurar um nome composto, sem aspas dentro do roteiro, faz o `grep` tomar o sobrenome por um arquivo. **Ponha aspas em toda variável.**

## Deu certo ou não? O código de retorno
Todo comando termina com um número: **0 é sucesso**, e qualquer outro é problema. Ele fica em `$?`. O `if` do Shell não testa uma conta: ele **roda um comando** e olha esse número.

```bash
if printf 'ana\nbeto\n' | grep -q '^ana$'; then
  echo "achou"
else
  echo "nao achou"
fi
```

## Exemplo completo: uma cópia de segurança que se confere

```bash
set -euo pipefail
origem="${1:?Diga a pasta de origem}"
destino="${2:?Diga a pasta de destino}"
[ -d "$origem" ] || { echo "Nao achei: $origem" >&2; exit 1; }
mkdir -p -- "$destino"
nome="copia-$(date +%Y%m%d-%H%M%S).tar.gz"
parcial="$destino/.$nome.parcial"
trap 'rm -f -- "$parcial"' EXIT
tar -czf "$parcial" -C "$origem" .
tar -tzf "$parcial" > /dev/null
mv -- "$parcial" "$destino/$nome"
echo "Copia conferida: $nome"
```

O que cada cuidado evita:

- `set -euo pipefail`: seguir em frente depois de um erro, na maioria dos casos.
- `${1:?...}`: rodar sem dizer a pasta.
- `parcial` e `mv`: uma cópia pela metade com cara de cópia pronta.
- `trap ... EXIT`: lixo no disco se algo parar no meio.
- `tar -tzf`: uma cópia que não abre.

**O que falta:** guardar em **outro** disco, fora da pasta de origem, e testar a volta. Cópia nunca restaurada é só esperança.

## Passo a passo para o seu roteiro
1. Faça a tarefa à mão e guarde os comandos que funcionaram.
2. Troque o que muda por variáveis, entre aspas.
3. Teste numa pasta de mentira, com um nome que tenha **espaço**.
4. Troque o que apaga por `echo`, e leia o que seria feito.
5. Rode `bash -n roteiro.sh`, que confere a escrita sem executar.
6. Só então use no lugar certo.

## Exercícios resolvidos
### 1. O `uniq` que não junta
Por que `printf 'b\na\nb\n' | uniq` mostra três linhas?

<details>
<summary>Resposta do exercício 1</summary>

Porque ele só compara linhas **vizinhas**. Com `sort` antes, são duas.

</details>

### 2. Quem aparece mais de uma vez?

<details>
<summary>Resposta do exercício 2</summary>

`printf 'b\na\nb\n' | sort | uniq -d` mostra só **b**.

</details>

### 3. O que sai?
`n=5; echo '$n' "$n"`

<details>
<summary>Resposta do exercício 3</summary>

`$n 5`. O apóstrofo não troca; as aspas trocam.

</details>

### 4. Some os valores de um arquivo `nome;valor`.

<details>
<summary>Resposta do exercício 4</summary>

```bash
printf 'cafe;12\npao;8\nleite;15\n' | awk -F';' '{ total += $2 } END { print total }'
```

**35.** O `-F` diz o separador, e `$2` é a segunda coluna.

</details>

### 5. Troque os espaços dos nomes
Todo `foto da praia.jpg` deve virar `foto-da-praia.jpg`.

<details>
<summary>Resposta do exercício 5</summary>

```bash
for f in *" "*; do
  [ -e "$f" ] || continue
  novo="${f// /-}"
  if [ -e "$novo" ]; then echo "ja existe: $novo"; else mv -- "$f" "$novo"; fi
done
```

A segunda linha cuida da pasta sem nenhum caso, e o `if` evita **apagar** um arquivo que já tinha o nome novo.

</details>

### 6. Leia linha por linha, sem perder espaços nem barras.

<details>
<summary>Resposta do exercício 6</summary>

```bash
printf '  dois espacos\nc:\\temp\n' | while IFS= read -r linha; do echo "[$linha]"; done
```

Sai `[  dois espacos]` e `[c:\temp]`. Sem `IFS=`, os espaços do começo somem. Sem `-r`, a barra some.

</details>

### 7. A conta que some
Por que este `total` termina em 0?

```bash
total=0
printf '1\n2\n3\n' | while read -r n; do total=$((total + n)); done
echo "$total"
```

<details>
<summary>Resposta do exercício 7</summary>

No Bash, no modo comum, o laço depois do cano roda em outro processo, e a soma fica lá. Traga os dados pelo outro lado: `while ...; done < <(printf '1\n2\n3\n')`. Dá **6**.

</details>

### 8. O comando perigoso
O que há de errado em `rm -rf "$pasta"/*`?

<details>
<summary>Resposta do exercício 8</summary>

Se `pasta` estiver vazia, vira `rm -rf /*`. Escreva `"${pasta:?}"/*`, que para com erro. E, antes de qualquer `rm`, rode `ls` com o mesmo padrão.

</details>

### 9. O último falhou, ou o primeiro?
`false | true; echo $?`

<details>
<summary>Resposta do exercício 9</summary>

**0:** vale o último do cano. Com `set -o pipefail`, dá **1**. Por isso a opção está no roteiro da cópia.

</details>

## O que envelheceu
O livro é de 2010, e alguns comandos, como `compress` e `finger`, quase não se usam. As crases ainda funcionam, mas `$(...)` é mais fácil de ler e de pôr um dentro do outro.

## Onde encontrar
Julio Cezar Neves, editora Brasport. Lemos a 8ª edição, de 2010, ISBN 978-85-7452-440-5.

## Para fazer hoje
- [ ] Transformei uma tarefa repetida em roteiro e testei numa pasta de mentira.
