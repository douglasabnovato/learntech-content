# Testar para achar o erro

"Testei e funcionou." Uma vez, com o seu exemplo, no seu computador. Teste bom é o que **tenta quebrar**. Se ele não acha nada, você ganha confiança. Se acha, ganhou o dia: o erro apareceu com você, e não no sábado, com a fila na porta.

## A ideia central: o erro mora na beirada

A oficina guarda de graça, por 7 dias, a bicicleta pronta. Do 8º dia em diante, cobra R$ 1 por dia. Onde procurar erro nessa regra?

| Caso | Por que testar |
|---|---|
| 0 dias | o começo |
| 7 dias | o último de graça |
| 8 dias | o primeiro que paga |
| 10 dias | um caso comum depois da beirada |

Trinta casos comuns, como 2, 3 e 4 dias, dizem todos a mesma coisa. Um de cada lado da beirada diz mais.

Teste mostra que **há** erro. Nunca prova que não há.

## Exemplo completo: o caso comum passa, a beirada acusa

```js
const guardar = (dias) => (dias > 8 ? dias - 7 : 0);

const casos = [
  [0, 0],
  [7, 0],
  [8, 1],
  [10, 3],
];
function conferir(funcao, casos) {
  let ruins = 0;
  for (const [entra, esperado] of casos) {
    const saiu = funcao(entra);
    if (saiu !== esperado) {
      ruins++;
      console.log(`${entra} dias: esperado ${esperado}, saiu ${saiu}`);
    }
  }
  console.log(`${casos.length} casos, ${ruins} com erro`);
}
conferir(guardar, casos);
```
```tela
8 dias: esperado 1, saiu 0
4 casos, 1 com erro
```

Com 10 dias, a conta estava certa. Só a beirada mostrou que o sinal é `>= 8`, e não `> 8`.

Um mês depois, seu Nilo pede um teto: ninguém paga mais de R$ 20. Quem programou reescreveu a função e, sem querer, trouxe o erro antigo de volta. Os casos antigos **continuam no arquivo**:

```js
const comTeto = (dias) => (dias > 8 ? Math.min(dias - 7, 20) : 0);
casos.push([27, 20], [28, 20]);
conferir(comTeto, casos);

const certa = (dias) => (dias >= 8 ? Math.min(dias - 7, 20) : 0);
conferir(certa, casos);
```
```tela
8 dias: esperado 1, saiu 0
6 casos, 1 com erro
6 casos, 0 com erro
```

Rodar de novo os testes antigos depois de cada mudança se chama **teste de regressão**. Por isso eles são programas: ninguém repete cem conferências à mão toda semana.

## Do pequeno ao grande

| Teste | O que confere | Na oficina |
|---|---|---|
| Unidade | uma função, sozinha | a conta da guarda |
| Integração | as peças juntas | marcar grava no banco, e a lista mostra |
| Validação | o pedido foi atendido? | os critérios de aceite do capítulo 3 |
| Sistema | o conjunto, no aparelho de verdade | celular da oficina, sábado cheio |

O teste de sistema inclui perguntas que a função sozinha não responde:

| Pergunta | Nome |
|---|---|
| a luz acabou no meio: o que ficou gravado? | recuperação |
| quem não devia consegue ver telefones? | segurança |
| e com dez vezes mais gente? | esforço |
| no uso previsto, responde no tempo combinado? | desempenho |
| abre no celular antigo da Rita? | configuração |

E o aceite de quem usa costuma vir em três passos: **alfa**, com quem fez por perto; **beta**, no lugar da pessoa, sem ninguém ao lado; e o **aceite formal**, quando ela confere o combinado e diz sim.

Teste roda o programa. **Revisão** é ler, antes de rodar: o requisito, o desenho, o código. As duas acham erros diferentes.

## Depois da entrega

| Manutenção | Exemplo |
|---|---|
| Corrigir | a conta do 8º dia |
| Adaptar | o navegador novo mudou o campo de data |
| Melhorar | avisar pelo celular |
| Prevenir | separar uma função que ninguém entende mais |

Entregar é mais que copiar arquivos: é passar os dados do caderno, ensinar, combinar quem ajuda no primeiro sábado e **saber voltar atrás**.

Quando cada conserto custa mais que o anterior, chega a hora de refazer por partes, com os testes antigos garantindo que nada se perde. Isso é a **reengenharia**.

## Passo a passo: o erro que não volta
1. Alguém relata um erro. Repita-o no seu computador.
2. Escreva um teste que **falha** por causa dele.
3. Conserte o mínimo para o teste passar.
4. Rode todos os outros.
5. Procure o mesmo engano em lugares parecidos.
6. Guarde o teste para sempre, com uma frase sobre o caso.

## Para fazer hoje
- [ ] Escolhi uma regra com limite num programa meu e testei um valor de cada lado da beirada.
