# O que pode dar errado

Todo projeto tem uma frase que ninguém disse em voz alta: "e se o Caio viajar em março?". Falar disso cedo custa cinco minutos. Descobrir em março custa o mês.

## A ideia central: risco é o que ainda não aconteceu

| \ | Risco | Problema |
|---|---|---|
| Quando | pode acontecer | já aconteceu |
| O que se faz | prepara-se | conserta-se |
| Exemplo | o caderno pode se perder na mudança | o caderno sumiu |

Um risco tem três partes: o **fato**, a **chance** e o **estrago**. "A internet é ruim" ainda não é um risco escrito. "A internet cair no sábado de manhã e a fila parar" é.

Risco também pode ser bom: a escola vizinha talvez queira usar a agenda. No trabalho com software, o costume é cuidar primeiro do que machuca.

## Onde procurar
Ninguém acha risco olhando para a parede. Passe por esta lista e pergunte "o que aqui pode falhar?":

| Assunto | Pergunta |
|---|---|
| Tamanho | é maior do que tudo o que já fizemos? |
| Quem pediu | tem tempo de responder? concorda com o pedido? |
| Pedido | está claro, ou muda toda semana? |
| Equipe | sabe fazer? o que só uma pessoa sabe? |
| Tecnologia | alguém já usou isto a sério? |
| Dados | há cópia? alguém já testou a volta? |
| Fora de nós | lei, prazo da escola, serviço de outra empresa |

Três jeitos de juntar respostas: uma conversa em que todos dizem o que temem, a lista de projetos passados e a entrevista com quem já passou por isso.

## Exemplo completo: a lista da oficina
A chance vai de 0 a 1. O estrago é medido em **dias perdidos**. O produto dos dois diz quanto cada risco pesa.

```js
const riscos = [
  { fato: 'o caderno se perde antes de ser copiado', chance: 0.1, dias: 20 },
  { fato: 'ninguém usa o celular na oficina', chance: 0.25, dias: 10 },
  { fato: 'Caio viaja no meio do projeto', chance: 0.5, dias: 4 },
  { fato: 'a internet cai no sábado', chance: 0.75, dias: 1 },
];
const comPeso = riscos.map((r) => ({ ...r, peso: r.chance * r.dias }));
comPeso.sort((a, b) => b.peso - a.peso);
for (const r of comPeso) console.log(`${r.peso.toFixed(2)}  ${r.fato}`);
```
```tela
2.50  ninguém usa o celular na oficina
2.00  o caderno se perde antes de ser copiado
2.00  Caio viaja no meio do projeto
0.75  a internet cai no sábado
```

O mais provável, a internet, ficou por último. E dois riscos empataram, mas são bem diferentes: a viagem de Caio atrapalha; o caderno perdido **não tem volta**. O número põe a conversa em ordem. Não decide sozinho.

## O que fazer com cada um

| Resposta | O que é | Na oficina |
|---|---|---|
| Evitar | mudar o plano para o risco sumir | usar o computador do balcão, e não depender do celular da oficina |
| Diminuir | baixar a chance ou o estrago | Rita acompanha o que Caio faz, uma vez por semana |
| Passar adiante | outro assume o custo | contratar seguro, ou um serviço com garantia |
| Aceitar | saber e seguir | internet: anotar no papel e copiar depois |

Cada resposta tem **dono** e **data**. "Todo mundo cuida" quer dizer que ninguém cuida.

Escreva também o **sinal de alerta**. Para Caio: "a passagem foi comprada". O sinal avisa antes do problema.

## Cuidado com o material
O material do curso usa uma viagem como exemplo e chama de *eliminação* a compra do seguro. O seguro não elimina a doença nem a chance dela: passa parte do **custo** a outra empresa. Por isso, aqui ele aparece em "passar adiante".

## Passo a passo: uma hora de riscos
1. Junte quem faz e quem usa.
2. Dez minutos em silêncio: cada um escreve o que teme.
3. Reescreva cada item como fato, chance e estrago.
4. Ordene pelo peso e olhe de novo os que **não têm volta**.
5. Para os três primeiros, escolha resposta, dono, data e sinal de alerta.
6. Releia a lista a cada duas semanas. Tire o que passou e ponha o que surgiu.

## Para fazer hoje
- [ ] Escrevi um risco do que estou fazendo com fato, chance, estrago e quem cuida dele.
