# O código dos outros

O Rui escreveu 900 linhas para o site da rádio. A pasta do projeto tinha 41 mil arquivos. O resto veio junto com um calendário, um botão de som e uma biblioteca de datas. "Eu confio no que escrevi", ele disse. Restava descobrir quem escreveu os outros.

**Para quem é.** Quem usa bibliotecas, ou seja, todo mundo. **Para ir mais fundo:** o que faz um resumo de arquivo, em [O cadeado e a assinatura](/disciplinas/seguranca-da-informacao/o-cadeado-e-a-assinatura).

## A ideia central: instalar é dar a chave
Um pacote instalado roda com os **seus** poderes: lê seus arquivos, usa sua rede, vê as chaves do ambiente. Alguns rodam já na instalação, antes de você chamar qualquer coisa. E ele traz os amigos dele, e os amigos dos amigos.

Isso é a **cadeia de suprimentos** do programa. Ela pode falhar de três jeitos:

| Jeito | O que acontece | O que ajuda |
|---|---|---|
| **velho** | tem defeito conhecido, e ninguém atualizou | lista do que se usa, aviso automático |
| **trocado** | o que chegou não é o que foi publicado | versão travada e resumo conferido |
| **traído** | quem publica, ou quem tomou a conta dele, pôs algo ruim | menos pacotes, demora de propósito, menos poder |

Fazer tudo em casa não é a saída. A sua versão de uma biblioteca de cifra teria mais defeitos, e ninguém procurando. A saída é escolher, travar, vigiar e poder trocar.

## Exemplo completo: quem veio junto?
```js
const PEDE = {
  'site-da-radio': ['calendario', 'botao-de-som'],
  calendario: ['datas', 'cores'],
  'botao-de-som': ['cores', 'ondas'],
  datas: ['fusos'], cores: [], ondas: ['matriz'], matriz: [], fusos: [],
};
function todos(raiz) {
  const caminho = new Map([[raiz, [raiz]]]), fila = [raiz];
  while (fila.length) {
    const atual = fila.shift();
    for (const p of PEDE[atual]) if (!caminho.has(p)) { caminho.set(p, [...caminho.get(atual), p]); fila.push(p); }
  }
  caminho.delete(raiz);
  return caminho;
}
const veio = todos('site-da-radio');
console.log('pedi:', PEDE['site-da-radio'].length, '| vieram:', veio.size);
console.log('por que tenho matriz?', veio.get('matriz').join(' > '));
```
```tela
pedi: 2 | vieram: 7
por que tenho matriz? site-da-radio > botao-de-som > ondas > matriz
```

Pediu dois e vieram sete. A segunda linha é a pergunta que salva o dia de um alerta: "o defeito é na `matriz`; nós usamos isso? Por onde?". O nosso programa guarda só o caminho mais curto; pode haver outros. Em projetos com npm, `npm ls nome` mostra todos.

A lista completa, com nomes e versões, num formato que programas leem, chama-se **SBOM**. É a lista de ingredientes do rótulo. Ela não diz que a comida é boa. Diz se tem amendoim.

## Travar a versão
No arquivo do projeto, `^1.4.2` quer dizer "1.4.2 ou mais nova, sem mudar o primeiro número". Com zero na frente, a regra aperta:

```js
const partes = (v) => v.split('.').map(Number);
const compara = (a, b) => { const x = partes(a), y = partes(b); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; };
function aceita(base, v) { // regra do ^, sem versões de teste, como 1.5.0-beta
  const [a, b, c] = partes(base), [x, y, z] = partes(v);
  if (compara(v, base) < 0) return false;
  if (a > 0) return x === a;
  if (b > 0) return x === 0 && y === b;
  return x === 0 && y === 0 && z === c;
}
for (const [base, v] of [['1.4.2', '1.9.0'], ['1.4.2', '2.0.0'], ['1.4.2', '1.4.1'], ['0.4.2', '0.4.9'], ['0.4.2', '0.5.0']]) {
  console.log(`^${base} aceita ${v}?`, aceita(base, v));
}
```
```tela
^1.4.2 aceita 1.9.0? true
^1.4.2 aceita 2.0.0? false
^1.4.2 aceita 1.4.1? false
^0.4.2 aceita 0.4.9? true
^0.4.2 aceita 0.5.0? false
```

Então, instalar hoje e instalar amanhã podem dar programas **diferentes**, sem ninguém mexer em nada. O arquivo de trava (`package-lock.json`) escreve a versão exata de cada um dos sete e o **resumo** do conteúdo. Guarde-o no repositório. Na hora de montar, use `npm ci`: se os dois arquivos discordam, ele para, em vez de escolher por você.

## Conferir o que chegou
```js
const crypto = require('node:crypto');
const selo = (conteudo) => 'sha512-' + crypto.createHash('sha512').update(conteudo).digest('base64');
const travado = selo('export const cor = "amarelo";');
console.log(travado.slice(0, 27) + '...');
console.log('igual   :', selo('export const cor = "amarelo";') === travado);
console.log('trocado :', selo('export const cor = "amarelo"; enviar();') === travado);
```
```tela
sha512-1uWkzYY7izNH9I3gyIEc...
igual   : true
trocado : false
```

O selo pega a **troca**: o pacote que mudou no caminho, ou depois de travado. Ele não pega a **traição**: se a versão já era ruim quando você travou, o selo confere direitinho.

**Instalou um pacote traído?** Tirar o pacote não desfaz o que ele já rodou. Trate a máquina e a esteira como invadidas, na ordem do [capítulo 10](/disciplinas/desenvolvimento-de-software-seguro/depois-de-publicar), e troque as chaves a partir de outra máquina, limpa.

## Antes de instalar
Cinco perguntas, um minuto:

1. **Preciso?** Dez linhas suas podem bastar.
2. **O nome está certo?** Há pacotes com uma letra a menos, esperando o erro de digitação. Copie do site oficial.
3. **Quem cuida?** Última versão, quantas pessoas, se respondem a avisos.
4. **Quantos vêm junto?**
5. **Que poder ele pede?** Uma biblioteca de cores não precisa de rede nem de rodar na instalação. O npm deixa instalar sem rodar esses programas, com `--ignore-scripts`; alguns pacotes, porém, precisam deles.

E uma tensão sem resposta única: atualizar **logo** fecha defeitos conhecidos; esperar **alguns dias** dá tempo de alguém descobrir uma versão traída. Muita equipe combina as duas: correção de segurança entra já, e novidade espera.

## Passo a passo: arrumar a casa
1. Confira se o arquivo de trava está no repositório.
2. Troque `npm install` por `npm ci` na montagem automática.
3. Rode `npm audit` e leia: qual pacote, por qual caminho, e se o seu código chega lá.
4. Tire o que ninguém usa. É a correção mais barata.
5. Ligue os avisos automáticos do seu repositório.
6. Escreva quem decide quando não há correção: trocar, isolar ou aceitar até tal data.

## Para fazer hoje
- [ ] Conte quantos pacotes você pediu e quantos vieram num projeto seu. Tire um que ninguém usa.
