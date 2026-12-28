# Um programa, muitos processos

O programa de cadastro está gravado uma vez no disco. Na segunda-feira de manhã, três pessoas o abriram. São três cadastros em andamento, com três nomes diferentes na tela. O programa é um; os **processos** são três.

**Para quem é.** Primeira leitura, depois do [capítulo 1](/disciplinas/sistemas-operacionais-ads/quem-pode-mexer-na-maquina). Para ir mais fundo: [Pedir ao dono da casa](/disciplinas/sistemas-operacionais/pedir-ao-dono-da-casa), que mostra o que a cópia de um processo não vê.

## A ideia central: a receita e o prato no fogo
O programa é a receita. O processo é o prato sendo feito: tem ingredientes próprios, um ponto em que está e alguém esperando.

| Cada processo tem | Para quê |
|---|---|
| um número, o PID | ser encontrado e encerrado |
| um pai | saber quem o criou e a quem dar a resposta final |
| a sua memória | não misturar os nomes digitados |
| a sua posição no código | continuar de onde parou |
| arquivos abertos | o núcleo saber o que fechar no fim |

## Exemplo completo: os estados de um cadastro
Um processo não está só "rodando" ou "parado". Há três situações no meio da vida, e nem toda passagem é permitida.

```js
const passagens = {
  novo: ['pronto'],
  pronto: ['executando'],
  executando: ['pronto', 'bloqueado', 'terminado'],
  bloqueado: ['pronto'],
  terminado: [],
};
function vida(caminho) {
  for (let i = 1; i < caminho.length; i++) {
    if (!passagens[caminho[i - 1]].includes(caminho[i])) return `não pode: ${caminho[i - 1]} → ${caminho[i]}`;
  }
  return 'vida possível';
}
console.log(vida(['novo', 'pronto', 'executando', 'bloqueado', 'pronto', 'executando', 'terminado']));
console.log(vida(['novo', 'pronto', 'executando', 'bloqueado', 'executando']));
```
```tela
vida possível
não pode: bloqueado → executando
```

| Situação | O que falta para andar | Exemplo |
|---|---|---|
| Pronto | só a vez no processador | três cadastros querendo calcular |
| Executando | nada | o que está com o processador |
| Bloqueado | algo de fora | esperando a pessoa digitar, ou o disco |

Um bloqueado não volta direto a executar: quando a resposta chega, ele entra na fila dos prontos. Outro pode estar usando o processador.

## O filho é uma cópia
No Linux, um processo nasce de outro. O pai se duplica (`fork`), e o filho segue o caminho dele, muitas vezes trocando de programa (`execve`). O que o filho muda, o pai não vê:

```bash
fila=10
( fila=99; echo "filho: $fila" )
echo "pai: $fila"
```
```tela
filho: 99
pai: 10
```

Copiar toda a memória seria lento. Por isso o Linux deixa os dois olhando para as mesmas páginas e só copia a que alguém for alterar. O nome é **cópia na escrita** (*copy-on-write*).

## A resposta final
Todo processo termina com um número: 0 quer dizer "deu certo"; os outros, por costume, "deu errado" ou "preste atenção". O pai espera (`wait`) e lê.

```bash
baixar() { sleep "$1"; exit "$2"; }
baixar 0.3 0 & um=$!
baixar 0.1 3 & dois=$!
wait "$um";   echo "o primeiro terminou com $?"
wait "$dois"; echo "o segundo terminou com $?"
```
```tela
o primeiro terminou com 0
o segundo terminou com 3
```

O segundo acabou antes, mas a resposta dele ficou guardada até o pai perguntar. Enquanto ninguém pergunta, sobra uma linha na lista de processos: o **zumbi**. Ele não gasta processador, mas ocupa um número.

## Processos que conversam
A barra `|` liga a saída de um à entrada do outro. Os comandos abaixo são processos separados, rodando juntos:

```bash
printf 'Beto\nAna\nBeto\nCaio\nAna\nBeto\n' | sort | uniq -c | sort -rn | awk '{print $2, $1}'
```
```tela
Beto 3
Ana 2
Caio 1
```

O `uniq` só junta linhas **vizinhas**: sem o `sort` antes, a contagem sai errada. Quem lê espera quando não há nada; quem escreve espera quando o canal enche.

Para avisos, e não dados, há os **sinais**:

| Sinal | Como chega | O programa pode tratar? |
|---|---|---|
| SIGINT | Ctrl+C | sim |
| SIGTERM | `kill` | sim: salva e sai |
| SIGKILL | `kill -9` | **não** |
| SIGSTOP | `kill -STOP` | não: congela até um SIGCONT |

## Quantos programas ocupam um processador?
Um programa que passa 75% do tempo esperando usa 25% do processador. Com vários na memória, a chance de **todos** esperarem ao mesmo tempo cai, e o processador fica menos parado. A conta é 1 − pⁿ, com p = parte do tempo em espera e n = programas.

```js
for (const n of [1, 2, 4, 10]) console.log(n, 'programas:', (100 * (1 - 0.75 ** n)).toFixed(0) + '% de uso');
```
```tela
1 programas: 25% de uso
2 programas: 44% de uso
4 programas: 68% de uso
10 programas: 94% de uso
```

É uma estimativa: supõe que cada um espera sem depender dos outros. Se os dez esperam o mesmo disco, o resultado é pior.

## Processo ou linha de execução?
Dentro de um processo podem correr várias **linhas de execução** (*threads*).

| | Processos | Linhas |
|---|---|---|
| Memória | separada | compartilhada |
| Criar e trocar | mais caro | mais barato |
| Conversar | por canal, arquivo ou rede | é só ler a mesma variável |
| Uma tem erro grave | as outras seguem | o processo todo cai |
| Risco típico | gastar memória | duas mexerem no mesmo dado ([capítulo 3](/disciplinas/sistemas-operacionais-ads/dois-ao-mesmo-tempo)) |

Linhas ajudam muito quando há **espera**: uma aguarda a rede, outra responde ao clique. Para **conta pesada**, a linha extra não deixa a tela congelar, mas a conta só termina antes se houver mais de um núcleo de processador livre.

## Passo a passo: "este programa não responde"
1. Ache o processo pelo nome e anote o número.
2. Veja se ele gasta processador. Muito gasto: laço. Nenhum: está esperando algo.
3. Se espera, o quê? Rede, disco, outra pessoa?
4. Peça para encerrar (`kill`, que envia SIGTERM). Ele ainda pode salvar.
5. Só se não obedecer, force (`kill -9`). Aí não há despedida: o que não foi salvo se perde.

## Para fazer hoje
- [ ] Abri a lista de processos e achei um que tem mais de uma cópia aberta.
