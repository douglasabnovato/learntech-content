# Quem pode mexer na máquina

A associação do bairro tem um computador com Linux que todos usam: a secretaria, o curso de informática e o cadastro da feira. Se um programa pudesse apagar o disco inteiro por engano, um erro da aluna mais nova derrubaria a secretaria. Alguém precisa ficar no meio.

Este capítulo continua [Um processador e vinte programas](/disciplinas/sistemas-operacionais-if/um-processador-e-vinte-programas), que apresenta o núcleo e a fila do processador.

**Para quem é.** Primeira leitura: basta já ter usado um computador. Para ir mais fundo: [Pedir ao dono da casa](/disciplinas/sistemas-operacionais/pedir-ao-dono-da-casa), que mede quanto custa cada pedido ao núcleo.

## A ideia central: dois modos e um balcão
O processador trabalha em dois modos. O programa não escolhe em qual está: é o próprio hardware que faz valer a separação.

| | Modo usuário | Modo núcleo |
|---|---|---|
| Quem roda nele | navegador, editor, seu código | o núcleo do sistema |
| Fala com o disco e a rede | não | sim |
| Vê a memória dos outros | não | sim |
| Se der erro | aquele programa cai | a máquina inteira pode cair |

Para **pedir** algo ao núcleo, só há um balcão: a **chamada de sistema** (*system call*). O programa diz o que quer; o núcleo confere e faz, ou recusa. O núcleo também assume sem ser chamado, quando o relógio toca ou um aparelho avisa.

## Exemplo completo: um pedido no balcão
Um núcleo de brinquedo, com um disco, uma lista de quem pode ler cada arquivo e três pedidos.

```js
const disco = { 'aviso.txt': 'Reunião às 19h', 'caixa.txt': 'R$ 840' };
const podeLer = { 'aviso.txt': ['ana', 'beto'], 'caixa.txt': ['ana'] };
let modo = 'usuário';

function chamada(quem, pedido, arquivo) {
  modo = 'núcleo';
  let resposta;
  if (pedido !== 'ler') resposta = 'erro: pedido desconhecido';
  else if (!(arquivo in disco)) resposta = 'erro: não existe';
  else if (!podeLer[arquivo].includes(quem)) resposta = 'erro: permissão negada';
  else resposta = disco[arquivo];
  modo = 'usuário';
  return resposta;
}

console.log(chamada('beto', 'ler', 'aviso.txt'));
console.log(chamada('beto', 'ler', 'caixa.txt'));
console.log(chamada('ana', 'ler', 'ata.txt'));
console.log('modo depois de tudo:', modo);
```
```tela
Reunião às 19h
erro: permissão negada
erro: não existe
modo depois de tudo: usuário
```

Repare em três coisas:
1. Beto não toca no disco. Ele recebe uma resposta.
2. A conferência acontece **dentro** do núcleo. Se ficasse no programa do Beto, bastaria ele trocar o programa.
3. O modo volta para usuário em todos os caminhos, inclusive no erro.

No Linux, quem confere usa as [permissões do arquivo](/disciplinas/sistemas-operacionais-if/quem-pode-o-que).

## Cada ida ao balcão custa
Trocar de modo, conferir e voltar leva tempo. Por isso, ler um arquivo de 1 em 1 byte é muito pior do que ler em blocos.

```js
const idas = (tamanho, bloco) => Math.ceil(tamanho / bloco);
for (const bloco of [1, 512, 4096]) console.log(`de ${bloco} em ${bloco}:`, idas(1_000_000, bloco), 'chamadas');
```
```tela
de 1 em 1: 1000000 chamadas
de 512 em 512: 1954 chamadas
de 4096 em 4096: 245 chamadas
```

As bibliotecas das linguagens já juntam pedidos pequenos numa área de espera, o *buffer*. É por isso que uma mensagem escrita logo antes de o programa cair às vezes não aparece: ela ainda estava na espera.

## O que fica dentro do núcleo?
Quanto mais coisa dentro, mais rápido se conversa e maior o estrago de um erro.

| Desenho | Como é | Ganha | Perde |
|---|---|---|---|
| Monolítico | tudo num bloco só, em modo núcleo | velocidade | um erro num pedaço alcança todos |
| Em camadas | cada camada só usa a de baixo | ordem, teste por partes | pedidos atravessam várias camadas |
| Micronúcleo | só o mínimo dentro; arquivos e rede são programas comuns | um serviço cai e pode ser religado | mais mensagens de um lado para outro |

O Linux é monolítico, mas carrega **módulos** enquanto roda: o programa que controla uma placa nova entra sem reiniciar. Entra, porém, no modo núcleo, com todos os poderes.

## Passo a passo: "devo instalar isto como administrador?"
1. O que o programa precisa fazer que um comum não pode?
2. Ele instala um controlador ou módulo? Então vai rodar com o poder do núcleo.
3. Quem fez, e de onde veio o arquivo?
4. Dá para testar numa máquina que pode parar?
5. Como voltar atrás se a máquina não ligar?

## Para fazer hoje
- [ ] Olhei um programa que pede administrador e escrevi o que ele faz que um comum não pode.
