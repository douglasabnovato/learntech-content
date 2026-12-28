# O computador dos outros

O Circo Estrela vende ingressos por um site. O site mora num computador velho, embaixo da mesa do trailer. Quando o gerador falha, o circo some da internet.

— Põe na nuvem — aconselhou o filho do pipoqueiro.

A Dona Irene, dona do circo, olhou para o céu. A sobrinha Luzia, que cuida do site, riu.

— Tia, nuvem é o computador dos outros. Só que alugado por hora, e sem falar com ninguém para alugar.

**Para quem é.** Para quem ouve "nuvem" todo dia e quer saber o que é e o que não é.

## A ideia central: cinco características, e não um lugar

O NIST, órgão americano de padrões, escreveu a definição mais usada. Para ele, nuvem é um serviço com [cinco características](https://csrc.nist.gov/pubs/sp/800/145/final):

| Característica | Em português claro | No circo |
|---|---|---|
| autoatendimento | eu mesmo peço, sem falar com vendedor | a Luzia liga uma máquina às 23h |
| acesso pela rede | uso de qualquer aparelho | ela faz isso pelo celular |
| recursos em comum | vários clientes dividem os mesmos prédios | o circo não sabe quem é o vizinho |
| elasticidade | cresce e **encolhe** depressa | dez máquinas na venda, uma depois |
| uso medido | pago pelo que usei | a conta vem por hora |

Um computador alugado por um ano, com contrato assinado e visita do técnico, é útil. Mas não é nuvem: faltam o autoatendimento e a elasticidade.

## Exemplo completo: comprar ou alugar?

Os preços são **inventados**, para mostrar a conta. Um computador bom custa 9.000 reais e dura três anos. Com luz, internet e alguém para cuidar, somam-se 250 reais por mês. Na nuvem, uma máquina parecida custa 1 real por hora.

```js
const comprar = (meses) => 9000 + 250 * meses;
const alugar = (meses, horasPorMes, maquinas = 1) => meses * horasPorMes * maquinas * 1;

const casos = [
  ['ligada o tempo todo, 36 meses', comprar(36), alugar(36, 730)],
  ['só em 60 horas por mês', comprar(36), alugar(36, 60)],
  ['um teste de 5 horas', comprar(0), 5],
];
for (const [nome, compra, aluguel] of casos)
  console.log(`${nome}: comprar ${compra}, alugar ${aluguel} → ${compra < aluguel ? 'comprar' : 'alugar'}`);
```
```tela
ligada o tempo todo, 36 meses: comprar 18000, alugar 26280 → comprar
só em 60 horas por mês: comprar 18000, alugar 2160 → alugar
um teste de 5 horas: comprar 9000, alugar 5 → alugar
```

A nuvem não é sempre mais barata. Ela ganha quando o uso é **irregular, curto ou incerto**. Com o preço cheio, perde quando a máquina trabalha no mesmo ritmo, dia e noite, por anos. Quem promete ficar ganha desconto, e a conta pode virar: é o assunto do [capítulo 6](/disciplinas/computacao-em-nuvem/a-conta-do-fim-do-mes). E falta um item na comparação: a máquina alugada também precisa de alguém que cuide do sistema dela.

E há o que a conta não mostra. Comprar exige acertar o tamanho **antes**. Errou para menos, o site cai no dia da estreia. Errou para mais, o dinheiro fica parado embaixo da mesa.

### O que se ganha e o que se entrega

| Ganha | Entrega |
|---|---|
| não paga antes de usar | paga enquanto usar |
| liga em minutos | depende da internet e do fornecedor |
| não troca peça queimada | não escolhe como o prédio é cuidado |
| cresce sem comprar | gasta sem perceber |

## Passo a passo: vale a pena para mim?

1. Escreva por quantas horas do mês a máquina trabalha **de verdade**.
2. Escreva o dia mais cheio e o dia comum. Quanto um é maior que o outro?
3. Calcule os dois jeitos, pelo mesmo número de meses.
4. Some à compra o que se esquece: luz, reposição, cópia de segurança, tempo de alguém.
5. Some ao aluguel o que se esquece: dados saindo, horas esquecidas.
6. Pergunte: se a internet cair por um dia, o que para?

## Para fazer hoje

- [ ] Liste três serviços que você usa e marque, em cada um, quais das cinco características ele tem.
