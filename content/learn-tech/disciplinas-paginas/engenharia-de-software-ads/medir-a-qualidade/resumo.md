# Medir a qualidade

"O sistema está bom?" "Está." Bom para quem, em quê, comparado com o quê? Medir troca a opinião por uma pergunta que tem resposta. E cria um perigo novo: melhorar o número em vez do sistema.

## A ideia central: primeiro a pergunta, depois o número

O método **GQM** (objetivo, pergunta, medida) impede medir só o que é fácil:

| Passo | Na oficina |
|---|---|
| Objetivo | a pessoa saber quando buscar a bicicleta |
| Pergunta | cumprimos a data prometida? |
| Medida | consertos entregues até o dia combinado, sobre o total |

Linhas de código por semana não responde a nenhuma pergunta de seu Nilo. Fica de fora.

## Qualidade tem vários lados

| Lado | Pergunta | Medida possível |
|---|---|---|
| Faz o certo | cumpre o pedido? | critérios de aceite atendidos |
| Confiável | para quanto? volta rápido? | tempo entre falhas |
| Fácil de usar | uma pessoa nova consegue? | tarefas feitas sem ajuda |
| Eficiente | gasta pouco tempo e memória? | segundos para abrir a lista |
| Fácil de manter | mudar é barato? | tempo de um conserto; complexidade |
| Leva para outro lugar | roda em outro aparelho? | aparelhos em que abre |

A tabela segue os seis atributos da norma ISO 9126, a que o material usa. Uma norma mais recente, a [ISO/IEC 25010, de 2023](https://webstore.iec.ch/en/publication/90024), trabalha com nove. Não decore a lista: use-a para perguntar o que você esqueceu.

## Exemplo completo: contar os caminhos
A **complexidade ciclomática** conta os caminhos independentes de uma função. Para decisões de sim ou não, é o número de decisões mais 1. Uma contagem simples, por texto:

```js
function complexidade(codigo) {
  const decisoes = codigo.match(/\b(if|for|while|case|catch)\b|&&|\|\||\?/g) ?? [];
  return decisoes.length + 1;
}
const reta = `return dias * preco;`;
const cheia = `
  if (dia < hoje) return 'passou';
  if (doDia >= 4 && !urgente) return 'cheio';
  for (const c of lista) if (c.nome === nome) return 'repetido';
  return telefone ? 'ok' : 'sem telefone';`;
console.log('reta:', complexidade(reta));
console.log('cheia:', complexidade(cheia));
```
```tela
reta: 1
cheia: 7
```

O número também orienta os testes: o método que nasceu dele pede um por caminho independente, sete para a função "cheia". A nossa contagem é aproximada: um `?` dentro de um texto a engana. Uma ferramenta de verdade lê a estrutura do código.

## Exemplo completo: a média que esconde

```js
const dias = [1, 1, 1, 1, 16];
const media = dias.reduce((a, b) => a + b) / dias.length;
const ordem = [...dias].sort((a, b) => a - b);
const mediana = ordem[Math.floor(ordem.length / 2)];   // com quantidade par, use a média dos dois do meio
console.log(`média ${media}, mediana ${mediana}, pior ${Math.max(...dias)}`);
```
```tela
média 4, mediana 1, pior 16
```

"Levamos 4 dias por conserto" não descreve **nenhum** conserto desta lista. Quatro saíram em 1 dia, e uma pessoa esperou 16. Mostre a mediana e o pior caso, e vá olhar o que houve com aquele.

Valor fora do comum é um convite para investigar, não uma condenação. A função complexa pode ter um bom motivo.

## Cuidar do caminho e do que sai dele

| \ | Qualidade do processo | Qualidade do produto |
|---|---|---|
| Olha para | como se trabalha | o que foi entregue |
| Faz com | revisões e auditorias | testes |
| Mede | tempo de conserto, mudanças que falham | falhas, tempo de resposta, complexidade |

O trabalho com qualidade tem três partes:

- **garantir:** combinar os padrões que valem para todos, como a norma ISO 9001 pede a quem quer o certificado;
- **planejar:** escolher, para este projeto, o que será conferido, por quem e quando;
- **controlar:** conferir, registrar e agir.

O plano cabe numa folha:

| O quê | Quem confere | Quando | Aceito se |
|---|---|---|---|
| requisito | seu Nilo | antes de programar | leu e disse "é isso" |
| código | outra pessoa da equipe | a cada mudança | testes passam, e alguém leu |
| sistema | dois voluntários | antes de abrir | marcaram sem ajuda |

É melhor que quem confere não responda a quem tem pressa.

## Quanto custa a qualidade

| Custo | Exemplo |
|---|---|
| Prevenir | combinar padrão, ensinar |
| Procurar | testar, revisar |
| Falhar dentro de casa | refazer antes da entrega |
| Falhar na mão de quem usa | sábado parado, confiança perdida |

Os dois primeiros são escolhidos. Os dois últimos chegam sozinhos, e o quarto costuma ser o mais caro.

## Passo a passo: uma medida que ajuda
1. Escreva o objetivo com as palavras de quem usa.
2. Faça uma pergunta que se responde com sim, não ou quanto.
3. Escolha a medida mais barata que responde.
4. Meça **antes** de mudar qualquer coisa.
5. Pergunte: "como alguém melhoraria este número sem melhorar nada?". Junte uma segunda medida que denuncie isso.
6. Reveja em um mês. Se ninguém decidiu nada com ela, pare de medir.

## Para fazer hoje
- [ ] Escolhi um número que acompanho e escrevi que decisão ele me ajuda a tomar.
