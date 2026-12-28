# A conta do fim do mês

A temporada foi um sucesso. A conta da nuvem, também: o triplo do esperado.

A Dona Irene, que sabe quanto custa um saco de serragem em seis cidades, leu linha por linha.

— Quem é esse "disco sem uso" que cobra todo mês?

Era de uma máquina que a Luzia apagou em abril. Apagou a máquina. O disco ficou.

**Para quem é.** Para quem vai receber a fatura, ou explicá-la. **Para ir mais fundo:** [Quanto custa e quem cuida](/disciplinas/big-data-em-python/quanto-custa-e-quem-cuida), com a conta de um projeto de dados.

## A ideia central: paga-se pelo que está ligado, guardado ou saindo

| O que se cobra | Exemplo | O engano comum |
|---|---|---|
| **ligado** | máquinas, por hora ou segundo | esquecer ligado |
| **guardado** | discos, arquivos, cópias antigas | apagar a máquina e deixar o disco |
| **saindo** | dados que vão para a internet | imagem enorme na página inicial |
| **chamado** | cada pedido a uma função | um erro que chama sem parar |

E há três jeitos de pagar pelas máquinas:

| Jeito | Como é | Serve para |
|---|---|---|
| **sob demanda** | sem compromisso, preço cheio | o que varia, o que é novo |
| **com compromisso** | promete usar por um ou mais anos, com desconto | o que fica sempre ligado |
| **sobra** (*spot*) | muito mais barata, mas [pode ser tomada de volta](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-spot-instances.html) com pouco aviso | trabalho que pode parar e recomeçar |

## Exemplo completo: vale assinar o compromisso?

Os preços são **inventados**. Sob demanda, 1 real por hora de uso. Com compromisso, 0,60 por hora, **todas** as horas do mês, usando ou não.

```js
const HORAS = 730;
const demanda = (uso) => uso * 1.00;
const compromisso = HORAS * 0.60;
for (const parte of [0.25, 0.5, 0.6, 0.75, 1]) {
  const uso = HORAS * parte;
  const melhor = Math.abs(demanda(uso) - compromisso) < 0.01 ? 'empate' : demanda(uso) < compromisso ? 'sob demanda' : 'compromisso';
  console.log(`ligada ${parte * 100}% do tempo: ${demanda(uso).toFixed(0)} × ${compromisso.toFixed(0)} → ${melhor}`);
}
```
```tela
ligada 25% do tempo: 183 × 438 → sob demanda
ligada 50% do tempo: 365 × 438 → sob demanda
ligada 60% do tempo: 438 × 438 → empate
ligada 75% do tempo: 548 × 438 → compromisso
ligada 100% do tempo: 730 × 438 → compromisso
```

O empate está em 60%, o mesmo número do preço. Não é coincidência: quem paga 60% do preço o tempo todo empata com quem usa 60% do tempo.

O circo tem uma cópia sempre ligada e cinco só na sexta. Compromisso para **uma**. As outras, sob demanda. O erro comum é assinar pelo pico.

### O cartaz de 4 megas

```js
const visitas = 200000, precoPorGB = 0.5;
for (const mega of [4, 0.2]) {
  const gb = visitas * mega / 1000;
  console.log(`cartaz de ${mega} MB: ${gb} GB saindo, ${gb * precoPorGB} reais`);
}
```
```tela
cartaz de 4 MB: 800 GB saindo, 400 reais
cartaz de 0.2 MB: 40 GB saindo, 20 reais
```

A mesma foto, bem comprimida, custa vinte vezes menos para enviar. E a página abre mais depressa no celular de quem está no ônibus.

### O alerta não é freio

Um alerta avisa quando o gasto passa de um valor. Ele **não desliga nada**, a não ser que você configure uma ação. E pode demorar: na Amazon, os dados do orçamento são atualizados [até três vezes por dia](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html). Um erro que gasta depressa corre por horas antes do aviso. Por isso, ponha também um teto no próprio serviço, como o máximo de cópias do [capítulo 4](/disciplinas/computacao-em-nuvem/o-minuto-em-que-abre-a-venda).

## Passo a passo: ler e cortar uma fatura

1. Ponha a fatura em ordem, da maior linha para a menor.
2. Para cada uma das cinco maiores: quem usa? Ninguém sabe? Investigue.
3. Marque cada recurso com dono e motivo, por etiqueta.
4. Procure o esquecido: disco sem máquina, cópia velha, endereço parado.
5. Desligue o teste fora do horário.
6. Só depois de limpar, pense em compromisso, e para a parte que **nunca** desliga. Leia antes a regra de cancelamento: em geral, paga-se até o fim, usando ou não.
7. Crie o alerta em metade do esperado, e não só no total.

## Para fazer hoje

- [ ] Liste as assinaturas digitais que você paga e marque as que não usou no último mês.
