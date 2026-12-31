# O lago e o depósito

Depois do susto do disco, a companhia passou a guardar tudo. Leituras, fotos de vazamento, áudios das ligações, planilhas antigas. Cada um punha o seu arquivo numa grande área compartilhada, do jeito que vinha.

Seis meses depois, a Iolanda precisou das leituras de maio. Achou `leituras_maio.csv`, `leituras_maio_final.csv` e `maio-corrigido(2).csv`. Um deles dizia "consumo" em litros. Outro, em metros cúbicos. O terceiro não dizia.

— Guardamos tudo — suspirou ela. — E não temos nada.

**Para quem é.** Para quem precisa decidir onde e em que formato guardar dados de muitas origens. **Para ir mais fundo:** [Banco de Dados](/disciplinas/banco-de-dados-ads), que mostra como organizar as tabelas de um sistema.

## A ideia central: guardar cru é fácil, achar depois é o trabalho
Um **lago de dados** (*data lake*) é um lugar que guarda os dados [no formato cru, como chegaram](https://en.wikipedia.org/wiki/Data_lake). Muitos guardam também versões já tratadas. Um **depósito de dados** (*data warehouse*) guarda tabelas já limpas, prontas para um tipo de pergunta.

| \ | Lago | Depósito |
|---|---|---|
| guarda | o que chegou, como chegou | o que foi limpo e combinado |
| formato conferido | **ao ler** | **ao gravar** |
| bom para | pergunta que ainda não existe | relatório de todo mês |
| risco | ninguém sabe o que há lá | faltar o detalhe que foi jogado fora |

O lago sem cuidado ganhou um apelido, [pântano de dados](https://en.wikipedia.org/wiki/Data_lake). O que separa um do outro são três coisas sem graça: **nome combinado**, **dono** e uma **ficha** que diz o que há dentro.

Uma divisão simples ajuda, em três áreas: **cru** (nunca se muda), **limpo** (conferido, com unidade única) e **pronto** (as tabelas que as pessoas usam). Se a limpeza tiver um erro, refaz-se a partir do cru.

## Exemplo completo: linha ou coluna
O formato do arquivo muda o quanto se lê. O CSV guarda **linha por linha**: para somar os litros, passa-se por tudo. Formatos como o [Parquet](https://parquet.apache.org/docs/overview/) guardam **coluna por coluna**: lê-se só a que interessa. E valores parecidos, lado a lado, comprimem melhor.

```js
const linhas = [];
for (let casa = 1; casa <= 50; casa++) for (let q = 0; q < 96; q++) {
  const hora = String(Math.floor(q / 4)).padStart(2, '0') + ':' + String(q % 4 * 15).padStart(2, '0');
  linhas.push({ casa: 1000 + casa, quando: '2025-05-04 ' + hora, litros: (casa * q) % 13, estado: 'ok' });
}
const emLinhas = linhas.map((l) => Object.values(l).join(';')).join('\n');
const colunas = Object.fromEntries(Object.keys(linhas[0]).map((k) => [k, linhas.map((l) => l[k]).join(';')]));

console.log('para somar os litros, por linha:', emLinhas.length, 'caracteres');
console.log('por coluna:', colunas.litros.length);

const repetidos = (texto) => {
  const partes = [];
  for (const v of texto.split(';')) {
    const ultima = partes.at(-1);
    if (ultima?.v === v) ultima.n++; else partes.push({ v, n: 1 });
  }
  return partes.map((p) => `${p.n}x${p.v}`).join(';');
};
for (const k of ['casa', 'estado', 'litros']) {
  console.log(`${k}: ${colunas[k].length} -> ${repetidos(colunas[k]).length}`);
}
```
```tela
para somar os litros, por linha: 130631 caracteres
por coluna: 10631
casa: 23999 -> 399
estado: 14399 -> 7
litros: 10631 -> 19082
```

"Quatro mil e oitocentas vezes *ok*" cabe em sete caracteres. Já os litros mudam a cada leitura, e esse truque **piora** o tamanho: cada formato escolhe o truque por coluna. O preço da coluna aparece no outro lado. Para ver **uma** casa inteira, é preciso buscar um pedacinho em cada coluna.

### Pastas que evitam leitura
A segunda economia é o nome da pasta. Com `leituras/dia=2025-05-04/`, quem quer o domingo abre uma pasta só. Isso se chama **particionar**. Escolha a partição pela pergunta mais comum, e não exagere: uma pasta por casa e por dia criaria 80 mil arquivinhos por dia.

### Conferir ao ler
No cru, chegam dados de dois fabricantes. Um manda litros; o outro, metros cúbicos, com outros nomes. Quem lê decide o que aceita e **conta o que recusou**.

```js
const cru = [
  '{"casa":1001,"litros":120}',
  '{"id":"1002","m3":0.35}',
  '{"casa":1003,"litros":-5}',
  '{"casa":1004,"litros":',
  '{"casa":1005,"consumo":80}',
];
const ler = (texto) => {
  let d;
  try { d = JSON.parse(texto); } catch { return { erro: 'arquivo cortado' }; }
  if (d === null || typeof d !== 'object') return { erro: 'não é um registro' };   // um null solto também é JSON
  const casa = Number(d.casa ?? d.id);
  const litros = typeof d.litros === 'number' ? d.litros
    : typeof d.m3 === 'number' ? Math.round(d.m3 * 1000) : undefined;
  if (!Number.isInteger(casa)) return { erro: 'sem casa' };
  if (litros === undefined) return { erro: 'sem unidade conhecida' };
  if (litros < 0) return { erro: 'consumo negativo' };
  return { casa, litros };
};
const lidos = cru.map(ler);
console.log('limpos:', lidos.filter((l) => !l.erro).map((l) => `${l.casa}=${l.litros} L`).join(', '));
console.log('recusados:', lidos.filter((l) => l.erro).map((l) => l.erro).join(', '));
```
```tela
limpos: 1001=120 L, 1002=350 L
recusados: consumo negativo, arquivo cortado, sem unidade conhecida
```

O registro com "consumo" ficou de fora de propósito. Pode ser litro ou metro cúbico, e chutar aqui erra por mil. Ele vai para uma pasta de recusados, com o motivo, até alguém perguntar ao fabricante.

## Passo a passo: pôr ordem na área compartilhada
1. Crie as três áreas: cru, limpo e pronto.
2. Combine o nome: assunto, data no formato ano-mês-dia e origem.
3. Escreva a ficha de cada conjunto: o que é, unidade, dono, de onde vem, até quando guardar.
4. Proíba mudar o cru. Correção gera um arquivo novo no limpo.
5. Particione pela pergunta mais comum, quase sempre a data.
6. Conte o que entrou, o que passou e o que foi recusado, todo dia.

## Para fazer hoje
- [ ] Abra uma pasta compartilhada sua e escreva a ficha de um arquivo: o que é, unidade, dono e data.
