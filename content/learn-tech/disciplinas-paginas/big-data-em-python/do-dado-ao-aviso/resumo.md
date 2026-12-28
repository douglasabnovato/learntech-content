# Do dado ao aviso

O Seu Olavo recebeu uma conta três vezes maior que a de sempre. Descobriu um cano rachado debaixo do piso. Na companhia, a Iolanda olhou as leituras dele: a água corria a noite inteira havia dezenove dias.

— Estava aqui o tempo todo — disse ela. — Por que ninguém avisou?
— Porque ninguém perguntou aos dados — respondeu o Davi.

Ele passou a tarde numa regra: quem gasta água de madrugada, sem parar, recebe uma ligação. No primeiro teste, a lista tinha a padaria, o hospital e o Seu Olavo.

**Para quem é.** Para quem quer sair do relatório e chegar a uma ação.

## A ideia central: o algoritmo é só uma das etapas
O caminho do dado bruto até algo útil tem um nome antigo: **descoberta de conhecimento em bases de dados**, ou KDD. A mineração, a parte com algoritmo, é [uma das etapas](https://en.wikipedia.org/wiki/Data_mining), e o resto pertence ao processo do mesmo jeito.

| Etapa | A pergunta | Com os vazamentos |
|---|---|---|
| **selecionar** | que dados servem? | leituras da madrugada, casas |
| **limpar** | o que está errado ou falta? | repetidas, medidor parado |
| **transformar** | que número resume o que importa? | menor vazão entre 2h e 4h |
| **minerar** | que padrão separa os casos? | um corte, ou um modelo |
| **avaliar** | funciona em casos novos? | conferir com visitas |

E então o caminho volta. A padaria na lista mostra que faltou olhar o tipo de imóvel.

O número escolhido na transformação costuma valer mais que o algoritmo. Quem dorme não gasta água. Se o **menor** consumo da madrugada não chega a zero, algo está correndo.

## Exemplo completo: a regra do Davi
Seiscentas casas inventadas. Uma em cada vinte, mais ou menos, tem vazamento, e as visitas confirmaram quais. O corte é escolhido em metade delas e testado na **outra metade**.

```js
let semente = 11;
const sorteio = () => (semente = (semente * 1103515245 + 12345) % 2147483648) / 2147483648;
const casas = Array.from({ length: 600 }, () => {
  const vaza = sorteio() < 0.05;
  const base = sorteio() < 0.15 ? sorteio() * 12 : sorteio() * 3;
  return { vaza, minimo: +(base + (vaza ? 4 + sorteio() * 14 : 0)).toFixed(1) };
});
const treino = casas.slice(0, 300), teste = casas.slice(300);

const medir = (grupo, corte) => {
  let certos = 0, falsos = 0, perdidos = 0;
  for (const c of grupo) {
    const avisa = c.minimo >= corte;
    if (avisa && c.vaza) certos++; else if (avisa) falsos++; else if (c.vaza) perdidos++;
  }
  return { avisos: certos + falsos, certos, falsos, perdidos,
    precisao: Math.round(100 * certos / (certos + falsos || 1)), cobertura: Math.round(100 * certos / (certos + perdidos || 1)) };
};
for (const corte of [2, 5, 8, 12]) {
  const m = medir(treino, corte);
  console.log(`corte ${corte}: ${m.avisos} avisos, ${m.falsos} falsos, ${m.perdidos} perdidos | precisão ${m.precisao}% cobertura ${m.cobertura}%`);
}
```
```tela
corte 2: 152 avisos, 136 falsos, 0 perdidos | precisão 11% cobertura 100%
corte 5: 44 avisos, 28 falsos, 0 perdidos | precisão 36% cobertura 100%
corte 8: 28 avisos, 17 falsos, 5 perdidos | precisão 39% cobertura 69%
corte 12: 8 avisos, 1 falsos, 9 perdidos | precisão 88% cobertura 44%
```

Duas perguntas diferentes, e elas brigam:

- **Precisão:** dos que avisei, quantos tinham vazamento?
- **Cobertura** (*recall*): dos que tinham vazamento, quantos avisei?

Corte baixo avisa metade das casas e não perde ninguém. Corte alto quase não erra e deixa gente sem aviso. Quem decide o ponto é o **custo** de cada erro. Suponha 20 reais para uma visita à toa e 150 para um vazamento que passa:

```js
const custo = (m) => m.falsos * 20 + m.perdidos * 150;
let melhor = { corte: 0, valor: Infinity };
for (let corte = 1; corte <= 15; corte += 0.5) {
  const valor = custo(medir(treino, corte));
  if (valor < melhor.valor) melhor = { corte, valor };
}
console.log('melhor corte no treino:', melhor);
const novo = medir(teste, melhor.corte);
console.log(`nas casas novas: ${novo.certos} certos, ${novo.falsos} falsos, ${novo.perdidos} perdidos, custo ${custo(novo)}`);
console.log('sem avisar ninguém:', custo(medir(teste, 999)));
```
```tela
melhor corte no treino: { corte: 6, valor: 480 }
nas casas novas: 9 certos, 19 falsos, 0 perdidos, custo 380
sem avisar ninguém: 1350
```

Dois em cada três avisos seriam visitas à toa, e ainda assim a regra sai mais barata que não avisar ninguém.

O número que vale para prometer algo é o das **casas novas**. O corte foi escolhido por ir bem no treino, e por isso o treino não serve de prova. Com só nove vazamentos no teste, a cobertura de 100% também pode ser sorte.

E desconfie do **acerto geral**. Nas casas novas, só 9 das 300 têm vazamento. O programa que nunca avisa ninguém acerta 97% das vezes, e não serve para nada.

### Regra, scikit-learn ou TensorFlow?
Comece pela regra, que todo mundo entende e que serve de comparação. Se ela não bastar, há bibliotecas em Python:

| Biblioteca | Bom para |
|---|---|
| **scikit-learn** | tabelas: árvores, regressões, agrupamentos e as medidas deste capítulo |
| **TensorFlow** | redes neurais, sobretudo de imagem, som e texto |

O próprio [scikit-learn](https://scikit-learn.org/stable/faq.html) diz que aprendizado profundo está fora do seu escopo. Ele só tem uma rede simples, e indica TensorFlow, Keras ou PyTorch para o resto.

> O bloco abaixo **não foi executado aqui**. Ele mostra a forma do mesmo teste com um modelo. O arquivo é inventado; nele, `comercio` e `vaza` são 0 ou 1.

```python
import pandas as pd
from sklearn.metrics import precision_score, recall_score
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

casas = pd.read_csv("casas_visitadas.csv")
x = casas[["minimo_madrugada", "moradores", "comercio"]]
y = casas["vaza"]
x_treino, x_teste, y_treino, y_teste = train_test_split(x, y, test_size=0.5, stratify=y, random_state=1)

modelo = DecisionTreeClassifier(max_depth=3, class_weight="balanced", random_state=1)
modelo.fit(x_treino, y_treino)
previsto = modelo.predict(x_teste)
print("precisão", precision_score(y_teste, previsto))
print("cobertura", recall_score(y_teste, previsto))
```

## Passo a passo: do dado ao aviso
1. Escreva a ação: quem faz o quê quando o aviso chegar?
2. Junte casos já confirmados, dos dois tipos.
3. Separe casos para o teste e não olhe para eles.
4. Nos que sobraram, escolha um número que resuma o problema e desenhe os dois grupos.
5. Comece com uma regra simples; escolha o corte pelo custo dos erros.
6. Meça precisão e cobertura nos casos novos.
7. Registre o resultado de cada aviso e refaça a conta de tempos em tempos.

## Para fazer hoje
- [ ] Pense num alerta que você recebe sempre e ignora. Ele tem baixa precisão ou não há nada a fazer quando ele chega?
