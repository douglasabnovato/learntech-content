# Mais gente, menos dias

Faltavam 60 uniformes. Seis costureiras fariam tudo em 10 dias. Duas adoeceram.

— Quatro costureiras… — o maestro Odilon fez a conta nos dedos. — Menos gente, menos dias. Uns sete.

As quatro costureiras olharam para ele, em silêncio, com as agulhas na mão.

— Mais — corrigiu ele. — Eu quis dizer mais.

**Para quem é.** Para quem aprendeu a "multiplicar cruzado" e nem sempre acerta.

## A ideia central: antes da conta, a seta

A regra de três acha um número a partir de outros três. A conta é fácil. O erro mora na pergunta anterior: quando um **sobe**, o outro sobe ou desce?

| Relação | Se um dobra, o outro… | Exemplo | O que fica igual |
|---|---|---|---|
| **direta** | dobra | uniformes e tecido | a divisão |
| **inversa** | cai à metade | costureiras e dias | a multiplicação |
| **nenhuma** | não muda, ou muda de outro jeito | músicos e duração da música | nada |

A terceira linha costuma ser esquecida. Se 10 músicos tocam a valsa em 4 minutos, 20 músicos tocam em… 4 minutos.

## Exemplo completo: as costureiras

**1. A seta.** Menos costureiras, **mais** dias. É inversa.

**2. O que fica igual.** O trabalho total: 6 × 10 = 60 dias de costureira.

**3. A conta.** 60 ÷ 4 = **15 dias**.

**4. O bom senso.** 15 é mais que 10. Combina com a seta.

E a direta? Para 60 uniformes vão 90 metros de tecido. Para 100?

**1.** Mais uniformes, mais tecido. **2.** Fica igual a divisão: 90 ÷ 60 = 1,5 metro por uniforme. **3.** 1,5 × 100 = **150 metros**.

Achar quanto vale **um** resolve quase tudo, e não pede fórmula. Na relação direta, o [cruzado](https://en.wikipedia.org/wiki/Cross-multiplication) é a mesma conta, escrita de outro jeito. Na inversa, não cruze: 6 × 10 = 4 × *x*, em linha reta.

### Quando mudam duas coisas

6 costureiras fazem 60 uniformes em 10 dias. Em quantos dias 8 costureiras fazem 100?

Mude **uma coisa por vez**:

```js
let dias = 10;
dias *= 100 / 60;   // mais uniformes, mais dias
console.log(`6 costureiras, 100 uniformes: ${dias.toFixed(2)} dias`);
dias *= 6 / 8;      // mais gente, menos dias
console.log(`8 costureiras, 100 uniformes: ${dias.toFixed(2)} dias`);
const porPessoaPorDia = 60 / (6 * 10);
console.log(`cada uma faz ${porPessoaPorDia} por dia; prova: ${8 * dias * porPessoaPorDia} uniformes`);
```
```tela
6 costureiras, 100 uniformes: 16.67 dias
8 costureiras, 100 uniformes: 12.50 dias
cada uma faz 1 por dia; prova: 100 uniformes
```

Para saber se a fração vai de pé ou de cabeça para baixo, use a seta. Tem de aumentar? O número maior fica em cima.

### Onde a regra quebra

A conta inversa supõe que todos trabalham no mesmo ritmo, sem fila para a máquina. Com 60 costureiras, ela promete **um dia**. Mas há seis máquinas.

```js
const maquinas = 6;
for (const gente of [4, 6, 12, 60]) {
  const promessa = 60 / gente;
  const real = 60 / Math.min(gente, maquinas);
  console.log(`${gente} costureiras: a regra diz ${promessa} ${promessa === 1 ? 'dia' : 'dias'}; com ${maquinas} máquinas, ${real}`);
}
```
```tela
4 costureiras: a regra diz 15 dias; com 6 máquinas, 15
6 costureiras: a regra diz 10 dias; com 6 máquinas, 10
12 costureiras: a regra diz 5 dias; com 6 máquinas, 10
60 costureiras: a regra diz 1 dia; com 6 máquinas, 10
```

A regra de três não sabe das máquinas. Quem sabe é você.

## Passo a passo: regra de três sem susto

1. Escreva as duas grandezas com as unidades.
2. Pergunte: dobrando uma, a outra dobra, cai à metade ou nem liga?
3. Direta: ache quanto vale **um** e multiplique.
4. Inversa: ache o **total** e divida.
5. Mudam duas ou mais? Uma de cada vez.
6. Compare com a seta: era para aumentar?
7. Procure o limite: máquina, espaço, hora do dia.

## Para fazer hoje

- [ ] Ache na sua rotina um exemplo de cada linha da tabela: direta, inversa e nenhuma.
