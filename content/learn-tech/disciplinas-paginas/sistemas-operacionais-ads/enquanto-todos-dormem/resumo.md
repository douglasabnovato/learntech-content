# Enquanto todos dormem

Toda noite alguém da associação deveria copiar os documentos. Funcionou duas semanas. Tarefa repetida, com hora marcada e sem decisão, é do computador. Mas atenção: uma cópia automática que falha **em silêncio** é pior do que nenhuma, porque você conta com ela.

**Para quem é.** Quem já abriu um terminal e quer deixar uma tarefa por conta do computador.

## A ideia central: quando, o quê e como saber
| Parte | Quem cuida |
|---|---|
| Quando | o `cron`, que olha o relógio a cada minuto |
| O quê | um *script*: comandos num arquivo de texto |
| Como saber que deu certo | o número de saída, o registro e **alguém que confere** |

A terceira é a que todos esquecem.

## Quando: cinco campos
```text
40 22 * * 2-6   /home/ana/copiar.sh
```
Minuto, hora, dia do mês, mês e dia da semana (0 é domingo). Acima: 22h40, de terça a sábado. A linha completa, com as pastas, está no fim do capítulo.

| Escrita | Quer dizer |
|---|---|
| `*` | qualquer valor |
| `5,35` | no 5 e no 35 |
| `7-19` | de 7 a 19 |
| `*/10` | de 10 em 10 |

Um leitor pequeno dessas regras mostra a armadilha mais famosa:

```js
function bate(campo, valor, minimo) {
  return campo.split(',').some((parte) => {
    const [faixa, passo = '1'] = parte.split('/');
    const [de, ate] = faixa === '*' ? [minimo, Infinity] : faixa.includes('-') ? faixa.split('-').map(Number) : [Number(faixa), Number(faixa)];
    return valor >= de && valor <= ate && (valor - de) % Number(passo) === 0;
  });
}
function diasDoMes(regra, ano, mes) {
  const [, , dia, , semana] = regra.split(' ');
  const dias = [];
  for (let d = 1; new Date(Date.UTC(ano, mes - 1, d)).getUTCMonth() === mes - 1; d++) {
    const noDia = bate(dia, d, 1), naSemana = bate(semana, new Date(Date.UTC(ano, mes - 1, d)).getUTCDay(), 0);
    if (dia !== '*' && semana !== '*' ? noDia || naSemana : noDia && naSemana) dias.push(d);
  }
  return dias;
}
console.log(diasDoMes('15 8 22 * *', 2027, 1));
console.log(diasDoMes('15 8 * * 2', 2027, 1));
console.log(diasDoMes('15 8 22 * 2', 2027, 1));
```
```tela
[ 22 ]
[ 5, 12, 19, 26 ]
[ 5, 12, 19, 22, 26 ]
```

"Dia 22" **e** "terça" juntos parecem querer dizer "terça-feira dia 22". Não: quando os dois campos estão preenchidos, basta **um** bater ([manual](https://man7.org/linux/man-pages/man5/crontab.5.html)).

## Exemplo completo: a cópia que mente
Rode os blocos numa pasta nova e vazia: `mkdir treino && cd treino`. Eles criam, trocam e apagam arquivos.

Este comando aparece em material de aula. Parece certo:

```bash
mkdir documentos copias
echo "ata de maio" > documentos/ata.txt
echo "cópia antiga" > copias/docs.tar.gz
tar -cfz copias/docs.tar.gz documentos
echo "saiu com $?"
ls
cat copias/docs.tar.gz
```
```tela
saiu com 0
copias
documentos
z
cópia antiga
```

Saiu com 0, "deu certo". Só que a cópia antiga **não mudou**, e surgiu um arquivo chamado `z`. A letra `f` quer dizer "o nome do arquivo vem agora". Logo depois dela vem `z`. O certo é `-czf`, com o `f` por último.

É por isso que o número de saída não basta. O script abaixo confere:

```bash
rm z
cat > copiar.sh <<'FIM'
#!/bin/bash
set -eu
origem=${1:?falta a pasta de origem}
destino=${2:?falta a pasta de destino}
novo="$destino/docs.novo"
trap 'rm -f "$novo"' EXIT
tar -czf "$novo" "$origem"
lista=$(tar -tzf "$novo")
quantos=$(printf '%s\n' "$lista" | grep -vc '/$' || true)
if [ "$quantos" -eq 0 ]; then echo "ERRO: cópia vazia"; exit 1; fi
mv "$novo" "$destino/docs.tar.gz"
echo "cópia pronta, $quantos arquivo(s)"
FIM
bash copiar.sh documentos copias; echo "saiu com $?"
bash copiar.sh pasta-que-nao-existe copias 2>/dev/null; echo "saiu com $?"
mkdir vazia; bash copiar.sh vazia copias; echo "saiu com $?"
tar -xzOf copias/docs.tar.gz documentos/ata.txt
```
```tela
cópia pronta, 1 arquivo(s)
saiu com 0
saiu com 2
ERRO: cópia vazia
saiu com 1
ata de maio
```

| Linha | Por quê |
|---|---|
| `#!/bin/bash` | diz quem interpreta o arquivo |
| `set -eu` | para no primeiro erro, e em variável que não existe |
| `${1:?mensagem}` | recusa rodar sem o dado |
| aspas em `"$novo"` | nome com espaço continua um nome só |
| `docs.novo` e depois `mv` | se falhar no meio, a cópia boa de ontem fica |
| `trap '…' EXIT` | ao sair, por bem ou por mal, apaga o `docs.novo` que tiver sobrado |
| `lista=$(tar -t…)` | **abre** a cópia; se ela estiver danificada, o script para aqui |

Quando a origem não existia, e quando estava vazia, o script parou, e a cópia boa ficou intacta.

Falta uma coisa: este exemplo guarda só a **última** cópia. Se alguém estraga um arquivo e só percebe dois dias depois, a boa já foi trocada. Para voltar mais dias, ponha a data no nome, como `docs-$(date +%F).tar.gz`, e guarde pelo menos sete.

## Escolher e repetir
```bash
for nome in ata.txt "lista de maio.txt" foto.png; do
  case "$nome" in
    *.txt) echo "copiar: $nome" ;;
    *)     echo "pular:  $nome" ;;
  esac
done
total=0
for n in 3 4 5; do total=$((total + n)); done
echo "total: $total"
```
```tela
copiar: ata.txt
copiar: lista de maio.txt
pular:  foto.png
total: 12
```

| Comparar | Números | Textos |
|---|---|---|
| igual | `-eq` | `=` |
| diferente | `-ne` | `!=` |
| menor, maior | `-lt`, `-gt` | — |
| vazio | — | `-z` |

O *shell* só faz conta com inteiros: `$((47 / 6))` dá 7.

Para conferir o **formato** de um texto, o `[[ … =~ … ]]` aceita uma expressão regular:

```bash
for nome in ata-2027-05.txt ata-maio.txt ata-2027-5.txt antiga-ata-2027-05.txt; do
  if [[ $nome =~ ^ata-[0-9]{4}-[0-9]{2}\.txt$ ]]; then echo "guardar: $nome"; else echo "renomear: $nome"; fi
done
```
```tela
guardar: ata-2027-05.txt
renomear: ata-maio.txt
renomear: ata-2027-5.txt
renomear: antiga-ata-2027-05.txt
```

O padrão pede “ata”, o ano com quatro algarismos e o mês com dois. O `^` é o começo e o `$` é o fim. Sem o `^`, `antiga-ata-2027-05.txt` passaria, porque o nome certo está dentro dele. O `\.` é um ponto de verdade: sem a barra, o ponto aceita qualquer caractere.

## Editar no servidor, sem mouse
| Quero | nano | vim |
|---|---|---|
| Escrever | é só digitar | `i`; para parar, Esc |
| Salvar | Ctrl+O | `:w` |
| Sair | Ctrl+X | `:q` |
| Sair **sem** salvar | Ctrl+X e N | `:q!` |
| Procurar | Ctrl+W | `/palavra` |
| Desfazer | Alt+U | `u` |

Se cair no vim sem querer: Esc, `:q!`, Enter.

## O erro das 8 horas
Número que começa com zero, para o *bash*, está em base 8. E na base 8 não existe 8 nem 9.

```bash
hora=08
( echo "errado: $((hora + 1))" ) 2>/dev/null || echo "quebrou"
echo "certo: $((10#$hora + 1))"
```
```tela
quebrou
certo: 9
```

Um script que usa `date +%H` em contas funciona a madrugada toda e quebra às 08h e às 09h. O `10#` avisa que é base dez.

## Cuidado com o que se lê por aí
- **`tar -cfz`** está errado, como você viu.
- **`0/10` não é o jeito seguro** de escrever "de 10 em 10 minutos". O manual do Linux descreve o passo depois de uma faixa ou de `*`: use `*/10`.
- **`%` no `crontab` vira quebra de linha.** Para usar `date +%F` ali, escreva `\%`, ou ponha o comando num script.
- **O `cron` não é o seu terminal:** outra pasta, menos variáveis e ninguém para digitar. Use caminhos inteiros.

## Passo a passo: automatizar sem se enganar
1. Faça à mão três vezes e anote os comandos.
2. Ponha num script, com `set -eu` e os dados entrando por parâmetro.
3. Rode com a origem errada, com o destino cheio e com a pasta vazia.
4. Agende, com caminhos inteiros, e guarde a saída: `40 22 * * 2-6 /bin/bash /home/ana/copiar.sh /home/ana/documentos /home/ana/copias >> /home/ana/copiar.log 2>&1`.
5. Faça o silêncio gritar: um aviso quando **não** houver cópia nova.
6. Uma vez por mês, **restaure** um arquivo. Cópia nunca aberta é esperança.

## Para fazer hoje
- [ ] Abri a minha última cópia de segurança e recuperei um arquivo dela.
