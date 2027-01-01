# Arquitetura Limpa, de Robert C. Martin: uma regra, e quando não usar

**O que é.** Um livro sobre como dividir um sistema para que ele continue fácil de mudar. São 34 capítulos, dos paradigmas aos "detalhes": banco, web e framework.

**Para quem.** Quem já manteve um sistema por alguns meses e sofreu para mudar uma regra.

**O que foi lido para esta página.** O sumário e o começo do livro, e o trecho sobre a regra de dependência num [artigo do autor, de 2012](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html), em inglês. O resto não é avaliado aqui. O código e os exercícios são nossos.

## A ideia central: a seta aponta para dentro
**A regra do negócio não conhece a tela nem o banco.** Quem está fora pode usar quem está dentro. Quem está dentro não sabe nem o nome de quem está fora.

| Lugar | O que fica ali | Numa biblioteca |
|---|---|---|
| dentro | a regra | a multa tem um teto |
| no meio | o que o sistema faz | devolver um livro |
| fora | as peças que se trocam | banco, página, relógio |

O ganho é prático: dá para trocar uma peça, ou testar a regra, sem mexer no resto.

## Exemplo completo: a multa da biblioteca
**Dentro, só a regra.** Os valores são em centavos: 50 por dia, até 2.000.

```js
const multa = (diasDeAtraso, porDia = 50, teto = 2000) =>
  diasDeAtraso <= 0 ? 0 : Math.min(diasDeAtraso * porDia, teto);
```

**No meio, o que o sistema faz.** Ele recebe as peças prontas e não sabe de onde vieram. O `prazo` e o `hoje` são números, em milissegundos:

```js
const UM_DIA = 24 * 60 * 60 * 1000;

function criarDevolver({ emprestimos, hoje }) {
  return async (id) => {
    const e = await emprestimos.buscar(id);
    if (!e) return { erro: 'não encontrado' };
    const valor = multa(Math.floor((hoje() - e.prazo) / UM_DIA));
    await emprestimos.fechar(id, valor);
    return { multa: valor };
  };
}
```

**Fora, uma peça que serve para o teste.** O banco de verdade terá os mesmos dois nomes, `buscar` e `fechar`:

```js
function emprestimosNaMemoria(lista) {
  const guardados = new Map(lista.map((e) => [e.id, { ...e }]));
  return {
    buscar: async (id) => guardados.get(id),
    fechar: async (id, valor) => {
      guardados.set(id, { ...guardados.get(id), devolvido: true, valor });
    },
  };
}
```

**Juntando tudo.** O prazo era 1º de junho, e o relógio do teste está parado no dia 4:

```js
const devolver = criarDevolver({
  emprestimos: emprestimosNaMemoria([{ id: 1, prazo: Date.UTC(2026, 5, 1) }]),
  hoje: () => Date.UTC(2026, 5, 4),
});
```

`await devolver(1)` responde `{ multa: 150 }`: três dias de 50 centavos. O teste roda sem servidor e sem banco.

## Quando não usar
Um formulário que só grava três campos, dividido em quatro camadas, fica **pior**. Separe quando houver:

- uma regra que muda;
- mais de uma entrada, como a página e um robô;
- um teste difícil de fazer.

**Sinal de exagero:** para acrescentar um campo, você altera seis arquivos que só repassam o valor.

A mesma ideia, com classes, está em [Dividir o trabalho entre os objetos](/disciplinas/orientacao-a-objetos/dividir-o-trabalho-entre-os-objetos).

## Exercícios resolvidos
### 1. Com quantos dias a multa chega ao teto? E quanto dá com 100 dias?

<details>
<summary>Resposta do exercício 1</summary>

2.000 ÷ 50 = **40 dias**. Com 100, continua em **2.000** centavos, ou R$ 20. Teste o 39, o 40 e o 41: é na virada que o erro mora.

</details>

### 2. Por que passar `hoje` como peça, e não usar `Date.now()` lá dentro?

<details>
<summary>Resposta do exercício 2</summary>

Porque o relógio também está do lado de fora. Com ele parado, o teste "3 dias, multa de 150" dá o mesmo resultado amanhã. Com o relógio de verdade, ele passaria hoje e falharia na semana que vem.

</details>

### 3. Dentro ou fora? "A multa aparece em vermelho", "livro de consulta não sai", "os dados ficam no PostgreSQL", "avisar dois dias antes do prazo"

<details>
<summary>Resposta do exercício 3</summary>

- Cor: **fora**. É a tela.
- Livro de consulta: **dentro**. Vale até com papel e caneta.
- PostgreSQL: **fora**.
- Avisar antes: **as duas coisas**. Decidir quando avisar é regra; mandar por e-mail ou mensagem é peça de fora.

Uma pergunta ajuda: isso existiria sem computador?

</details>

### 4. Alguém fez `multa` buscar o teto no banco. Respeita a regra?

<details>
<summary>Resposta do exercício 4</summary>

**Não.** A regra passou a conhecer o banco, e para testar uma multiplicação você precisa de um servidor. Busque o teto fora e entregue o número: `multa(4, 75, 3000)` dá **300**, sem saber de onde vieram os valores.

</details>

### 5. O mesmo livro foi devolvido duas vezes, por um clique repetido. O que acontece?

<details>
<summary>Resposta do exercício 5</summary>

O código cobra **de novo**: nada olha se o empréstimo já fechou. A falta é do meio, e não da regra da multa:

```js
function criarDevolverUmaVez({ emprestimos, hoje }) {
  const devolverSempre = criarDevolver({ emprestimos, hoje });
  return async (id) => {
    const e = await emprestimos.buscar(id);
    if (e?.devolvido) return { multa: e.valor };
    return devolverSempre(id);
  };
}
```

O segundo clique recebe a mesma resposta do primeiro. Com dois cliques no mesmo instante, ainda falta uma trava no banco.

</details>

### 6. A biblioteca quer mandar um recibo quando há multa. Onde entra?

<details>
<summary>Resposta do exercício 6</summary>

Numa peça nova, por fora do que já existe:

```js
function comRecibo(devolver, enviar) {
  return async (id) => {
    const resposta = await devolver(id);
    if (!(resposta.multa > 0)) return resposta;
    try {
      await enviar(id, resposta.multa);
      return { ...resposta, recibo: true };
    } catch {
      return { ...resposta, recibo: false };
    }
  };
}
```

Se o envio falhar, o livro continua devolvido. A regra e o `criarDevolver` não mudaram.

</details>

### 7. O teste passa com a peça na memória. O sistema pode falhar com o banco de verdade?

<details>
<summary>Resposta do exercício 7</summary>

**Pode.** Se o banco devolver o prazo como texto, `'2026-06-01'`, a subtração dá `NaN`, e a resposta vira `{ multa: NaN }`. Converta na entrada, do lado de fora:

```js
const doBanco = (linha) => linha && { ...linha, prazo: Date.parse(linha.prazo) };
```

E rode um mesmo conjunto de testes contra as duas peças, a da memória e a do banco.

</details>

### 8. O sistema tem uma tela, uma tabela e nenhuma regra. Quantas camadas?

<details>
<summary>Resposta do exercício 8</summary>

**O mínimo que o framework pedir.** Não há regra para proteger. Quando a primeira aparecer, tire-a da tela e ponha numa função. Separar depois, com a regra à vista, é mais fácil que adivinhar antes.

</details>

### 9. As pastas se chamam `controllers`, `services` e `repositories`. O projeto está limpo?

<details>
<summary>Resposta do exercício 9</summary>

O nome não garante nada. Abra o arquivo da regra e olhe os `import`. Se aparecer o banco, o framework ou a tela, a seta aponta para fora. Dá para vigiar isso com uma regra do verificador de código, como a `no-restricted-imports` do ESLint.

</details>

### 10. Você herdou um sistema com tudo misturado. Por onde começar, sem parar tudo?

<details>
<summary>Resposta do exercício 10</summary>

1. Escolha **uma** regra que muda muito ou que já deu erro.
2. Escreva testes do que ela faz hoje, com os erros também.
3. Tire a conta para uma função que só recebe números e textos.
4. Chame essa função no lugar antigo e rode os testes.
5. Pare. Repita na próxima vez que mexer ali.

</details>

## Como ler
A ordem é uma sugestão nossa, feita pelo sumário. Comece pelas partes 1 e 5. Depois, os princípios de design, que o site resume em [Cinco perguntas antes de mexer](/disciplinas/modelagem-de-sistemas-em-uml/cinco-perguntas-antes-de-mexer). Discorde por escrito: o livro é uma posição, e não uma lei.

## Onde encontrar
Robert C. Martin, *Arquitetura Limpa*. A obra original, *Clean Architecture*, está na [página da editora](https://www.informit.com/store/clean-architecture-a-craftsmans-guide-to-software-structure-9780134494166), em inglês. Procure a edição brasileira na biblioteca da sua faculdade.

## Para fazer hoje
- [ ] Achei uma regra minha que só se testa com o banco ligado, e a separei.
- [ ] Parei o relógio de um teste.
- [ ] Olhei os `import` do arquivo da regra mais importante do meu projeto.
