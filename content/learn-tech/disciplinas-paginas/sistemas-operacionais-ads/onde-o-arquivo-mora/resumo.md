# Onde o arquivo mora

A secretaria salvou `ata.txt`. Para ela, é um papel numa pasta. Para o disco, não existe papel, nem pasta, nem nome: há milhões de caixas numeradas, todas iguais. Alguém precisa lembrar que a ata está nas caixas 12, 5 e 31, nessa ordem.

Caminhos, cópias e os dois nomes para um arquivo estão em [Onde eu estou?](/disciplinas/sistemas-operacionais-if/onde-eu-estou). Aqui, o que há por baixo.

**Para quem é.** Primeira leitura. Para ir mais fundo: [O nome não é o arquivo](/disciplinas/sistemas-operacionais/o-nome-nao-e-o-arquivo), com um disco de faz de conta que mostra cada operação por dentro.

## A ideia central: três anotações
| Anotação | Responde |
|---|---|
| A pasta | que **número** tem este nome? |
| A ficha do arquivo (*i-node*) | tamanho, dono, permissões e **em que blocos** está |
| O mapa de livres | que blocos posso usar? |

O nome não mora no arquivo; mora na pasta. Por isso renomear um arquivo de 10 GB é instantâneo, e um arquivo pode ter dois nomes.

## Exemplo completo: três jeitos de lembrar os blocos

```js
const tabela = { 12: 5, 5: 31, 31: 8, 8: 44, 44: 17, 17: -1 };
function seguir(primeiro, posicao) {
  let bloco = primeiro, passos = 0;
  while (passos < posicao && bloco !== -1) { bloco = tabela[bloco]; passos++; }
  return { bloco, passos };
}
const ficha = [12, 5, 31, 8, 44, 17];
console.log('corrente:', seguir(12, 4));
console.log('ficha:   ', { bloco: ficha[4], passos: 0 });
console.log('juntos, a partir do 60:', { bloco: 60 + 4, passos: 0 });
```
```tela
corrente: { bloco: 44, passos: 4 }
ficha:    { bloco: 44, passos: 0 }
juntos, a partir do 60: { bloco: 64, passos: 0 }
```

O −1 marca o fim do arquivo. Por isso o laço para nele: pedir uma posição depois do fim devolve −1, e não um bloco qualquer. Os `passos` contam só os saltos de um bloco a outro. Olhar a ficha também custa uma consulta, sempre uma.

| Jeito | Bom | Ruim | Onde |
|---|---|---|---|
| Blocos juntos | rápido e simples | o arquivo não tem para onde crescer; sobram buracos | CD, onde nada muda |
| Corrente, numa tabela (FAT) | qualquer bloco livre serve | para chegar ao meio, segue-se a corrente | cartões e pen drives |
| Ficha com os endereços | vai direto ao meio | arquivo grande precisa de blocos extras, só de endereços | ext2 e ext3, no Linux |

## Como uma ficha pequena guarda um arquivo enorme
A ficha do ext2 e do ext3 tem 15 espaços. Os 12 primeiros apontam para blocos de dados. O 13º aponta para um bloco **cheio de endereços**; o 14º, para um bloco de blocos de endereços; o 15º, mais um nível ([documento do núcleo](https://docs.kernel.org/filesystems/ext4/ifork.html)).

```js
const bloco = 4096, porBloco = bloco / 4;
let total = 12;
const texto = (n) => { const b = n * bloco; return b >= 2 ** 40 ? (b / 2 ** 40).toFixed(1) + ' TB' : b >= 2 ** 30 ? (b / 2 ** 30).toFixed(1) + ' GB' : b >= 2 ** 20 ? (b / 2 ** 20).toFixed(1) + ' MB' : b / 1024 + ' KB'; };
console.log('só a ficha:', texto(total));
[1, 2, 3].forEach((nivel) => { total += porBloco ** nivel; console.log(`com ${nivel} nível:`, texto(total)); });
```
```tela
só a ficha: 48 KB
com 1 nível: 4.0 MB
com 2 nível: 4.0 GB
com 3 nível: 4.0 TB
```

Arquivo pequeno, que é a maioria, não paga nada. Só o grande faz leituras a mais. (O tamanho máximo real tem outros limites.) O ext4 trocou a lista por **trechos**: "do bloco 40, 500 seguidos".

## Espalhado custa caro, no disco de prato
Num disco que gira, ler um bloco é: levar o braço até a trilha, esperar o prato girar e ler.

```js
const busca = 8, espera = 60_000 / 7200 / 2, leitura = 0.1;
const tempo = (blocos, pedacos) => (pedacos * (busca + espera) + blocos * leitura).toFixed(0) + ' ms';
console.log('100 blocos juntos:    ', tempo(100, 1));
console.log('100 blocos espalhados:', tempo(100, 100));
```
```tela
100 blocos juntos:     22 ms
100 blocos espalhados: 1227 ms
```

É isso que a desfragmentação conserta. Num SSD não há braço nem prato: espalhado quase não pesa, e desfragmentar só o desgasta.

## A luz acabou no meio
Salvar um arquivo muda três anotações. Se a luz cai entre a primeira e a segunda, o disco se contradiz: um bloco marcado como ocupado, sem nenhuma ficha que aponte para ele. O **diário** (*journaling*) resolve: primeiro se escreve o que será feito; depois se faz.

```js
function religar(diario) {
  const feito = [];
  let lote = [];
  for (const linha of diario) {
    if (linha === 'FIM') { feito.push(...lote); lote = []; } else lote.push(linha);
  }
  return { refeito: feito, descartado: lote };
}
console.log(religar(['bloco 40 ocupado', 'ficha aponta o 40', 'pasta tem ata.txt', 'FIM', 'bloco 41 ocupado']));
```
```tela
{
  refeito: [ 'bloco 40 ocupado', 'ficha aponta o 40', 'pasta tem ata.txt' ],
  descartado: [ 'bloco 41 ocupado' ]
}
```

O lote com FIM é refeito; o sem FIM é como se nunca tivesse existido. O disco volta **coerente**. Isso não garante que o seu último parágrafo esteja lá: o conteúdo pode estar ainda na memória.

## A cópia chegou inteira?
A secretaria copiou a ata para o pen drive e o tirou antes da hora. O nome está lá. O conteúdo, talvez não.

Rode numa pasta nova e vazia: `mkdir treino && cd treino`. O bloco cria e troca arquivos.

```bash
mkdir pendrive
printf 'presentes: 12\ndecidido: comprar cadeiras\n' > ata.txt
head -c 20 ata.txt > pendrive/ata.txt
ls pendrive
cmp -s ata.txt pendrive/ata.txt && echo "igual" || echo "diferente: copie de novo"
cp ata.txt pendrive/ata.txt
cmp -s ata.txt pendrive/ata.txt && echo "igual" || echo "diferente: copie de novo"
```
```tela
ata.txt
diferente: copie de novo
igual
```

O `head -c 20` imita a cópia interrompida: só os 20 primeiros bytes chegaram. O `ls` não desconfia de nada. Quem descobre é o `cmp`, que compara o conteúdo.

O `cp` pode terminar com parte dos dados ainda na memória. Antes de puxar o pen drive, desmonte-o: o sistema grava o que falta. Para ter certeza, monte de novo e só então compare. Programas que não podem perder o arquivo nem numa queda de luz pedem ao sistema para gravar na hora, com o `fsync`.

## Do disco à pasta
| Passo | O que faz | No Linux |
|---|---|---|
| Dividir | corta o disco em partições | `fdisk` |
| Formatar | cria as anotações vazias; **o que havia deixa de ser encontrado** | `mkfs` |
| Montar | liga a partição a uma pasta | `mount` |
| Conferir | procura contradições, com a partição desmontada | `fsck` |

No Windows, cada partição costuma ganhar uma letra (`D:`). No Linux, ela aparece dentro da árvore, como `/media/pendrive`. Tirar o pen drive sem desmontar é tirar com anotações ainda na memória.

## Passo a passo: "disco cheio", mas há espaço
1. `df -h`: qual partição está cheia? Pode não ser a que você olhou.
2. `df -i`: acabaram as **fichas**? Milhões de arquivos minúsculos fazem isso com espaço sobrando.
3. `du -sh *`: que pasta pesa mais? (As que começam com ponto não aparecem.)
4. Apagou e o espaço não voltou? Algum programa ainda tem o arquivo aberto.
5. Antes de apagar, liste o que vai sair.

## Para fazer hoje
- [ ] Descobri que sistema de arquivos o meu disco e o meu pen drive usam.
