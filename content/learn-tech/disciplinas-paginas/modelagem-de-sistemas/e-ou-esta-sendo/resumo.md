# É, ou está sendo?

Marta é cliente da loja. Em março, a loja a contratou como mecânica. No sistema, Cliente e Mecânico são dois tipos de Pessoa, e, no programa, um objeto não muda de tipo. A saída foi cadastrar Marta de novo. Agora há duas Martas, com dois telefones, e um deles está velho.

**Antes de começar:** herança, em [Orientação a Objetos, capítulo 3](/disciplinas/orientacao-a-objetos/heranca-e-polimorfismo).

## A ideia central: o que nunca muda e o que muda
"É um" parece fácil: Marta é cliente, então Cliente herda de Pessoa. Faltou uma palavra: ela é **sempre**? Herança diz algo para a vida toda. Quando é temporário, ou quando pode ser mais de um ao mesmo tempo, é **papel**.

Três perguntas separam os casos:

| Pergunta | Se sim |
|---|---|
| pode deixar de ser, e continuar existindo? | papel ou estado |
| pode ser dois ao mesmo tempo? | papel |
| a diferença é só um valor, como cor ou preço? | um campo |

Passou pelas três com "não"? Aí a herança é boa candidata.

## Exemplo completo: quatro decisões da loja

| Frase do dono | Sempre? | Um só? | Vira |
|---|---|---|---|
| "bicicleta elétrica precisa de carga e tem outra revisão" | sim | sim | **tipo** (herança) |
| "Marta é cliente e mecânica" | não | não | **papéis** de Pessoa |
| "a bicicleta está em revisão" | não | sim | **estado** |
| "temos bicicletas vermelhas" | tanto faz | tanto faz | **campo** |

O desenho dos papéis: uma **Pessoa**, com nome e telefone, uma vez só. Ligados a ela, zero ou mais papéis: **Cliente**, com os aluguéis, e **Mecânico**, com as revisões. Marta ganha um papel em março e pode perdê-lo em agosto. O telefone continua um.

A [demonstração](/laboratorio/e-ou-esta-sendo) passa quatro frases pelas três perguntas, troca o telefone de Marta, apaga um aluguel e cria uma categoria nova.

## Tem um, ou é feito de?
Há dois jeitos de "ter", e a diferença aparece na hora de apagar:

- **parte** (composição): o Item do aluguel não vive sem o Aluguel. Some o Aluguel, somem os Itens. Um Item pode sair sem levar o Aluguel;
- **ligação** comum: a Bicicleta continua existindo quando o Aluguel é apagado.

O teste é a pergunta: "se eu apagar este, o que acontece com aquele?". Existe ainda, na UML, um losango vazio no meio do caminho. Como cada pessoa o lê de um jeito, a ligação comum costuma bastar.

## O tipo que não faz diferença
Criaram `BicicletaInfantil`, `BicicletaUrbana` e `BicicletaDeTrilha`. As três têm os mesmos campos e fazem o mesmo. Só o nome muda. Isso é um campo, `categoria`. Um tipo se paga quando **se comporta** diferente.

O contrário também engana: um campo `tipo` com um `if` em cada operação está pedindo classes. Veja [Soluções com nome próprio](/disciplinas/engenharia-de-software/solucoes-com-nome-proprio).

## Passo a passo: antes de herdar
1. Diga em voz alta: "todo X é **sempre** um Y".
2. Pergunte se pode deixar de ser.
3. Pergunte se pode ser outro ao mesmo tempo.
4. Liste o que ele faz de diferente. Nada? Use um campo.
5. Tudo o que vale para Y vale para X? Se há exceção, não herde.
6. Em dúvida, ligue em vez de herdar. É mais fácil desfazer.

## Para fazer hoje
Ache uma herança num código seu. Diga "é sempre". Ainda é verdade?
