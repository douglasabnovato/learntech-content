# A primeira versão para um cliente

**O que é.** Um roteiro para a primeira versão de um sistema feito para outra pessoa, com a conta das horas, a ata e os critérios de pronto.

**Para quem.** Quem vai fazer o primeiro sistema para um cliente.

**O que foi lido.** Nada: o roteiro é nosso. O cliente, o projeto, as datas, as horas, os valores e a ata são **inventados**.

## A ideia central: escopo, prazo e horas são uma conta só
O cliente diz a data. Você sabe as horas. O que sobra para negociar é **o que entra**. Quem não faz essa conta no primeiro dia faz no último, pedindo desculpa.

| Se mudar | O que cede |
|---|---|
| entra um pedido novo | outro sai, ou a data anda |
| a data adianta | itens saem |
| as horas caem | itens saem |

## Exemplo completo: a ferramenta do vizinho
Uma associação de moradores quer um site para vizinhos emprestarem ferramentas. Hoje é 2 de março, e a primeira versão é para 27 de abril. Uma pessoa trabalha 10 horas por semana.

### Parte 1: O que cabe no prazo
A lista, em ordem de importância para o cliente:

| Item | Horas |
|---|---|
| cadastro de ferramenta | 20 |
| busca por ferramenta e rua | 18 |
| pedido de empréstimo | 12 |
| publicação e correções | 10 |
| avaliação com nota | 10 |
| pagamento de caução | 20 |
| aplicativo de celular | 30 |

1. De 02/03 a 27/04 são 56 dias, ou **8 semanas**.
2. 8 × 10 = **80 horas**.
3. Com 25% de reserva para imprevistos, sobram **60**.
4. A lista soma 120 horas. **Cabe metade**: os quatro primeiros itens.

```js
function primeiraVersao({ semanas, horasPorSemana, reserva, itens }) {
  const horas = (semanas * horasPorSemana * (100 - reserva)) / 100;
  let usadas = 0;
  let corte = itens.findIndex((item) => (usadas += item.horas) > horas);
  if (corte === -1) corte = itens.length;
  return { horas, entra: itens.slice(0, corte), depois: itens.slice(corte) };
}

const itens = [
  { nome: 'cadastro', horas: 20 },
  { nome: 'busca', horas: 18 },
  { nome: 'pedido', horas: 12 },
  { nome: 'publicação', horas: 10 },
  { nome: 'avaliação', horas: 10 },
  { nome: 'caução', horas: 20 },
  { nome: 'aplicativo', horas: 30 },
];
const plano = primeiraVersao({
  semanas: 8,
  horasPorSemana: 10,
  reserva: 25,
  itens,
});

console.log(`Cabem ${plano.horas} horas`);
console.log(`Entra: ${plano.entra.map((i) => i.nome).join(', ')}`);
console.log(`Depois: ${plano.depois.map((i) => i.nome).join(', ')}`);
```

```text
Cabem 60 horas
Entra: cadastro, busca, pedido, publicação
Depois: avaliação, caução, aplicativo
```

A reserva entra como número inteiro, 25, e não 0,25: com vírgula, o computador pode errar a última casa e cortar um item que cabia.

O corte acontece no primeiro item que não cabe. A função não pula para um item menor mais abaixo: a ordem é de importância, e quem muda a ordem é o cliente.

**A conversa:** "Cabe metade até 27 de abril. Minha sugestão são estes quatro. Você trocaria algum?" Dita em março, a frase é planejamento. Em abril, é desculpa.

### Parte 2: A ata que protege os dois
> **Reunião de 2 de março.** Presentes: cliente e quem desenvolve.
>
> **Decidido:** a primeira versão tem cadastro, busca, pedido e publicação, até 27/04. O cliente entrega a lista das 10 primeiras pessoas que emprestam até 09/03.
>
> **Em aberto:** quem responde às dúvidas dos vizinhos? O cliente responde até 09/03.
>
> **Fora desta versão:** avaliação, caução e aplicativo.
>
> **Próxima conversa:** 16/03, com a tela de cadastro funcionando.

Mande a ata no mesmo dia e peça um "de acordo". Ela tem dados de pessoas: não vai para um repositório público.

## Passo a passo
1. Peça ao cliente que conte **a última vez** em que o problema aconteceu. Você quer fatos, e não desejos.
2. Teste à mão, sem código: uma rua, dez ferramentas, pedidos por mensagem, quatro semanas.
3. Liste os itens, ordene com o cliente e faça a conta.
4. Para cada item que entra, escreva como os dois saberão que ele está pronto.
5. Combine por escrito: de quem são o código e os dados, o que é pago e em troca de qual entrega, quem mantém e o que acontece se alguém desistir. Peça ajuda jurídica para o contrato.
6. Mostre algo funcionando a cada duas semanas.
7. Refaça a conta em cada conversa e mande a ata.

Para o caminho crítico e os riscos, veja [Gestão de projetos para quem programa](/biblioteca/gestao-de-projetos-para-quem-programa).

## Exercícios resolvidos
### 1. O cliente quer a caução já na primeira versão. São 20 horas. O que sai?

<details>
<summary>Resposta do exercício 1</summary>

Os quatro itens somam exatas 60 horas: nada entra de graça. Para caber a caução, precisam sair **20 horas ou mais**. Tirar só a busca, com 18, não basta. A outra saída é **passar a data**: cada semana a mais traz 10 horas, ou 7,5 com a reserva, e 3 semanas trazem 22,5. Mostre as duas contas e deixe a escolha com o cliente. Lembre que guardar dinheiro dos outros traz estorno, fraude e obrigação legal.

</details>

### 2. Depois de três semanas, 30 horas foram gastas, e só o cadastro ficou pronto. E agora?

<details>
<summary>Resposta do exercício 2</summary>

O previsto para o cadastro era 20: está levando 30 ÷ 20 = **1,5** vez o previsto. Faltam 40 horas previstas, que nesse ritmo viram 60. Restam 5 semanas, ou 50 horas, já contando a reserva. **Faltam 10 horas.** Avise hoje e combine o corte agora.

</details>

### 3. "A busca precisa ser boa." Como transformar isso em critério de pronto?

<details>
<summary>Resposta do exercício 3</summary>

"Quem escolhe *furadeira* e *Rua das Flores* vê só as furadeiras da Rua das Flores. Se não houver nenhuma, vê uma frase que diz isso e um botão para pedir aviso." Os dois conseguem conferir, e ninguém discute o que é "boa".

</details>

### 4. Por que não começar pelo aplicativo de celular?

<details>
<summary>Resposta do exercício 4</summary>

Loja de aplicativos, dois sistemas e atualizações custam horas: sozinho, ele leva **30**, metade de tudo o que cabe. Uma página que abre bem no celular testa a mesma ideia.

</details>

### 5. Sem ferramentas, ninguém procura. Sem procura, ninguém cadastra ferramenta. Quem vem primeiro?

<details>
<summary>Resposta do exercício 5</summary>

O lado mais difícil, à mão e num lugar pequeno. Dez ferramentas em uma rua ajudam mais que cem espalhadas pela cidade, porque quem procura encontra algo perto. Cadastre as dez primeiras você mesmo, com a permissão de cada dono.

</details>

### 6. No teste à mão houve 20 pedidos, 14 respondidos em um dia e 9 empréstimos feitos. Vale programar?

<details>
<summary>Resposta do exercício 6</summary>

Foram **70%** respondidos e **45%** emprestados. O número só decide se a régua veio antes: "seguimos com 60% e 40%", por exemplo. Com essa régua, sim. Definir o limite depois de ver o resultado é torcer.

</details>

### 7. Para pagar os custos, a associação pensa em R$ 30 por mês de cada uma das 10 pessoas que emprestam, ou em R$ 5 por empréstimo. Quando os dois rendem igual?

<details>
<summary>Resposta do exercício 7</summary>

A mensalidade rende 10 × 30 = **R$ 300**. Por empréstimo, são precisos 300 ÷ 5 = **60** empréstimos por mês. Com 9, como no teste, seriam só R$ 45. Cobrar de quem empresta também pode afastar quem ajuda. Mostre as duas contas, e quem decide é o cliente.

</details>

### 8. A pasta tem "ata-v2", "ata-v3" e "ata-versão-2". Qual vale?

<details>
<summary>Resposta do exercício 8</summary>

**Ninguém sabe**, e esse é o problema. A que vale é a que recebeu o "de acordo". Deixe só ela na pasta, com a data no nome, como `ata-2027-03-02`, e leve as outras para uma pasta "antigas".

</details>

### 9. O cliente pede por mensagem "só um botãozinho". Digo não?

<details>
<summary>Resposta do exercício 9</summary>

Diga quanto custa: "São 6 horas. Entra no lugar de quê, ou fica para a próxima versão?" Registre a resposta na próxima ata. Assim, quem escolhe é o cliente, e o prazo continua de pé.

</details>

### 10. Você consegue só 8 horas por semana, e não 10. O que muda?

<details>
<summary>Resposta do exercício 10</summary>

8 × 8 = 64 horas. Com 25% de reserva, sobram **48**. Cadastro e busca somam 38, e com o pedido são 50: não cabe. Entram só **dois** itens, e sem a publicação ninguém usa o site. Leve ao cliente duas saídas: diminuir a busca, ou passar a data para frente. Cortar a reserva para 20% parece resolver, porque sobram 51,2 horas e o pedido cabe. Mas a publicação continua fora, e o primeiro imprevisto come o prazo.

</details>

## Para fazer hoje
- [ ] Fiz a conta das horas do meu projeto.
- [ ] Risquei o que não cabe e mostrei a lista ao cliente.
- [ ] Escrevi como vamos saber que o primeiro item está pronto.
