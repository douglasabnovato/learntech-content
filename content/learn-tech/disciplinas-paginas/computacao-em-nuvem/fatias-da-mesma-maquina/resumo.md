# Fatias da mesma máquina

O site do circo rodava numa máquina que a Luzia montou à mão, numa tarde de domingo. Instalou uma coisa, mudou outra, não anotou nada.

Para a estreia, precisava de mais uma igual. Passou a noite tentando. A segunda quase funcionava.

— Por que não tira um molde? — perguntou o palhaço Biribinha, que faz os próprios sapatos.

**Para quem é.** Para quem sabe o que é máquina virtual e quer entender como a nuvem as usa às centenas.

## A ideia central: molde de um lado, cópias do outro

A nuvem corta máquinas grandes em **fatias** e aluga as fatias. Quem corta é o [hipervisor](https://en.wikipedia.org/wiki/Hypervisor). Para usar isso bem, separe duas coisas:

| \ | O molde | A cópia |
|---|---|---|
| Nome | **imagem** | **instância**, ou contêiner |
| O que é | sistema e programa, prontos e parados | a imagem funcionando |
| Muda? | nunca: faz-se outra versão | muda enquanto roda |
| Quantas? | uma por versão | quantas a hora pedir |
| Se quebrar | refaz-se da receita | joga-se fora e liga-se outra |

A receita do molde é um arquivo de texto, guardado junto do código. Quem lê sabe o que há dentro da máquina, sem perguntar à Luzia.

A consequência é uma regra dura: **nada importante mora na cópia**. Ingressos vendidos ficam no banco de dados; fotos, num armazenamento separado. Assim, qualquer cópia pode sumir.

## Exemplo completo: quantas fatias cabem?

O fornecedor tem máquinas de 16 processadores e 64 GB. Chegam pedidos de tamanhos diferentes. Ele quer usar poucas máquinas.

```js
const pedidos = [[8, 16], [4, 32], [2, 8], [8, 32], [4, 8], [2, 16], [4, 16]];   // [processadores, GB]
const TOTAL = [16, 64];

function encaixar(lista) {
  const maquinas = [];
  for (const [cpu, gb] of lista) {
    let m = maquinas.find((x) => x.cpu >= cpu && x.gb >= gb);       // a primeira em que cabe
    if (!m) maquinas.push(m = { cpu: TOTAL[0], gb: TOTAL[1] });
    m.cpu -= cpu; m.gb -= gb;
  }
  return maquinas;
}
const usadas = encaixar(pedidos);
console.log('pedido ao todo:', pedidos.reduce((s, [c]) => s + c, 0), 'processadores,', pedidos.reduce((s, [, g]) => s + g, 0), 'GB');
usadas.forEach((m, i) => console.log(`máquina ${i + 1}: sobram ${m.cpu} processadores e ${m.gb} GB`));
```
```tela
pedido ao todo: 32 processadores, 128 GB
máquina 1: sobram 2 processadores e 8 GB
máquina 2: sobram 2 processadores e 8 GB
máquina 3: sobram 12 processadores e 48 GB
```

Sete clientes, três máquinas. Cada um acha que tem a sua. É daí que vem o preço baixo.

Repare no pedido ao todo: 32 processadores e 128 GB são exatamente **duas** máquinas. Com outra arrumação, caberia tudo nelas: o primeiro, o segundo e o último numa; os outros quatro na outra. A terceira foi ligada porque cada pedido entrou no primeiro lugar em que cabia. Arrumar bem é difícil, e o fornecedor vive disso.

Repare também no que sobra. Aqui as sobras saíram equilibradas. Nem sempre é assim: se restam processadores e não resta memória, a sobra não serve a ninguém. Por isso se vendem **tamanhos prontos**, que se encaixam.

### O vizinho barulhento

Fatias dividem o disco, a rede e, às vezes, o processador. Se um vizinho usa demais, o seu programa fica lento sem ter mudado nada. O nome é esse mesmo: vizinho barulhento. Antes de procurar a falha no código, compare com outra cópia, ligada em outro lugar.

### A receita de um contêiner

O bloco abaixo **não foi executado aqui**: precisa do Docker instalado.

> É a receita da imagem do site. Cada linha que muda arquivos vira uma [camada](https://docs.docker.com/get-started/docker-concepts/building-images/understanding-image-layers/), e a que não mudou é reaproveitada.

```dockerfile
FROM node:22-slim
WORKDIR /site
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
USER node
CMD ["node", "servidor.js"]
```

Cuidado: `COPY . .` copia **tudo** o que está na pasta. Antes, crie um arquivo `.dockerignore` com `.env`, `.git` e `node_modules`. Sem ele, a senha guardada ali vai junto na imagem.

As dependências vêm antes do código de propósito. Mudou só o código? A parte demorada não se repete. E `USER node` evita que o site rode como administrador.

## Passo a passo: transformar uma máquina em molde

1. Liste o que foi instalado e o que foi mudado.
2. Escreva a receita, do mais estável ao que mais muda.
3. Tire de dentro os dados e as senhas. Eles vêm de fora, na hora de ligar.
4. Gere a imagem e dê a ela uma versão.
5. Ligue uma cópia, teste, **desligue e ligue outra**. Perdeu algo? Morava no lugar errado.
6. Guarde a receita com o código.

## Para fazer hoje

- [ ] Imagine que o computador do seu projeto sumiu agora. Escreva a receita para refazê-lo e marque o que você não lembra.
