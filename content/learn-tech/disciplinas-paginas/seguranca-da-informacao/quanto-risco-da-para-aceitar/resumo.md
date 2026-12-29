# Quanto risco dá para aceitar

"Temos de resolver todos os riscos." Nair fez a conta: sobraria dinheiro para a segurança, e nenhum para os bichos. Todo dia se aceita algum risco. A diferença está em **escolher** quais, em vez de descobrir depois.

**Para quem é.** Quem precisa decidir com pouco dinheiro. **Para ir mais fundo:** a folga e o pior caso, em [A fila não avisa antes de explodir](/disciplinas/introducao-a-analise-de-sistemas/a-fila-nao-avisa-antes-de-explodir).

## A ideia central: chance vezes estrago
Um risco é uma frase com três pedaços:

> **Por causa de** (ponto fraco), **pode acontecer** (evento), **e então** (estrago).

"Hacker" não é um risco. "Por causa da senha repetida, alguém pode entrar no e-mail da clínica, e então pedir dinheiro aos clientes" é. A frase já aponta onde mexer.

Depois, duas notas: a **chance** e o **estrago**. Em geral de 1 a 5. Multiplicam-se para pôr a lista em ordem.

## Exemplo completo: a lista da clínica
```js
const riscos = [
  { nome: 'e-mail invadido', chance: 4, estrago: 4, cuidado: 'segunda prova', novaChance: 1, novoEstrago: 4 },
  { nome: 'disco do servidor queima', chance: 3, estrago: 5, cuidado: 'cópia testada', novaChance: 3, novoEstrago: 2 },
  { nome: 'falta de luz', chance: 5, estrago: 2, cuidado: 'bateria', novaChance: 5, novoEstrago: 1 },
  { nome: 'enchente', chance: 1, estrago: 5, cuidado: 'nenhum', novaChance: 1, novoEstrago: 5 },
];
const nivel = (n) => (n >= 15 ? 'ALTO' : n >= 6 ? 'médio' : 'baixo');
riscos.sort((a, b) => b.chance * b.estrago - a.chance * a.estrago);
for (const r of riscos) {
  const antes = r.chance * r.estrago, depois = r.novaChance * r.novoEstrago;
  console.log(`${r.nome}: ${antes} ${nivel(antes)} -> ${depois} ${nivel(depois)} (${r.cuidado})`);
}
```
```tela
e-mail invadido: 16 ALTO -> 4 baixo (segunda prova)
disco do servidor queima: 15 ALTO -> 6 médio (cópia testada)
falta de luz: 10 médio -> 5 baixo (bateria)
enchente: 5 baixo -> 5 baixo (nenhum)
```

O número antes do cuidado é o risco **bruto**. O que sobra é o **residual**. Repare **onde** cada cuidado mexe: a segunda prova diminui a chance; a cópia não impede o disco de queimar, só o estrago.

E a enchente? A nota é 5, igual à de um incômodo de todo mês, de estrago 1. Mas uma enchente fecha a clínica. **A multiplicação esconde os raros e terríveis.** Por isso, olhe à parte todo item com estrago 5, qualquer que seja a nota.

> Essas notas são **ordem**, e não medida. Um risco 16 não é "o dobro" de um 8. Servem para conversar e pôr em fila.

## Quatro respostas
| Resposta | O que é | Na clínica |
|---|---|---|
| **evitar** | deixar de fazer | parar de guardar número de cartão |
| **reduzir** | mexer na chance ou no estrago | segunda prova, cópia |
| **dividir** | passar parte a outro | seguro, serviço contratado |
| **aceitar** | ficar com ele, de propósito | a mancha no logotipo da agenda |

Dividir não passa a responsabilidade: se o serviço contratado vazar os dados, os clientes ainda são **seus**. E aceitar só vale por escrito, com o nome de quem aceitou e a data de rever. Aceitar calado é esquecer.

## Quando dá para pôr dinheiro
Se há histórico, troque a nota por reais. A perda esperada por ano é o prejuízo de uma vez, multiplicado por quantas vezes acontece por ano:

```js
const porAno = (prejuizo, vezesPorAno) => prejuizo * vezesPorAno;
const hoje = porAno(6000, 0.5);
const comCopia = porAno(800, 0.5);
const custo = 1200;
console.log(`hoje: R$ ${hoje}; com a cópia: R$ ${comCopia}; a cópia custa R$ ${custo}`);
console.log(`sobra por ano: R$ ${hoje - comCopia - custo}`);
```
```tela
hoje: R$ 3000; com a cópia: R$ 400; a cópia custa R$ 1200
sobra por ano: R$ 1400
```

O disco queima uma vez a cada dois anos (0,5), e cada vez custa 6.000. A cópia compensa. Mas a média engana quem não aguenta o golpe: se 6.000 de uma vez **fecham** a clínica, a cópia vale mesmo que a conta só empatasse.

## Oito tipos de cuidado
| Tipo | Exemplo |
|---|---|
| desencoraja | placa de câmera |
| previne | tranca, segunda prova |
| detecta | alarme, aviso de entrada estranha |
| monitora | painel com o estado das cópias |
| limita | rede dos visitantes separada |
| reage | bloqueio automático |
| corrige | atualização |
| recupera | cópia, peça de reserva |

Quem só previne fica cego quando a prevenção falha. Para cada risco alto, tenha ao menos **um que previne, um que detecta e um que recupera**.

## Passo a passo: uma tarde de riscos
1. Junte quem faz o trabalho, e não só quem manda.
2. Escreva cada risco com os três pedaços da frase.
3. Dê as notas **sozinhos**, e só depois comparem. A diferença é a conversa.
4. Separe os de estrago máximo.
5. Para cada um da frente, escolha uma das quatro respostas, com dono e data.
6. Dê a nota de novo, depois do cuidado.
7. Reveja a cada seis meses, e sempre que algo grande mudar.

## Para fazer hoje
- [ ] Escreva um risco da sua semana com os três pedaços da frase. Ele tem dono?
