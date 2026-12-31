# Quem passa na frente

São 18h55. O computador da associação está fazendo a cópia de segurança, que leva uma hora. Às 19h começa a reunião transmitida. Se os dois tiverem a mesma importância, a voz vai picotar. A cópia pode esperar; a voz, não.

O revezamento simples está em [Um processador e vinte programas](/disciplinas/sistemas-operacionais-if/um-processador-e-vinte-programas). Aqui, os casos em que os programas **não** são iguais.

**Para quem é.** Primeira leitura. Para ir mais fundo: [Quem é o próximo, e quem nunca é](/disciplinas/sistemas-operacionais/quem-e-o-proximo-e-quem-nunca-e), com o envelhecimento, o sorteio e a sonda que reiniciava em Marte.

## A ideia central: escolha o que quer melhorar
Não há fila boa para tudo.

| Quero | Uso | Defeito |
|---|---|---|
| ser simples | ordem de chegada | um longo segura todos |
| menor espera média | o mais curto primeiro | o longo pode nunca ir |
| menor espera, com gente chegando | o que **falta menos** primeiro | igual, e exige adivinhar a duração |
| que ninguém trave a tela | revezar em fatias | a média piora |
| que o importante passe | prioridade | o sem importância passa fome |
| cumprir prazo | o prazo mais próximo primeiro | se não couber, falha feio |

A outra pergunta é se o sistema pode **interromper** quem está rodando. Se pode, é *preemptivo*. Se não pode, um programa mal-educado segura a máquina.

## Exemplo completo: ordem de chegada × o que falta menos
Um relatório de 8 minutos começa às 0. No minuto 1 chega um pedido de 2 minutos. No minuto 3, outro de 1.

```js
const pedidos = [{ nome: 'relatório', chega: 0, dura: 8 }, { nome: 'ficha', chega: 1, dura: 2 }, { nome: 'boleto', chega: 3, dura: 1 }];
function simular(escolher) {
  const fila = pedidos.map((p) => ({ ...p, falta: p.dura }));
  let atual = null, linha = '';
  for (let t = 0; fila.some((p) => p.falta); t++) {
    const prontos = fila.filter((p) => p.chega <= t && p.falta);
    if (!prontos.length) { linha += '.'; continue; }   // ninguém para atender
    atual = escolher(prontos, atual);
    atual.falta--; linha += atual.nome[0];
    if (!atual.falta) { atual.fim = t + 1; }
  }
  const tempos = fila.map((p) => p.fim - p.chega);
  return `${linha}  tempos ${tempos.join(', ')}  média ${(tempos.reduce((a, b) => a + b) / 3).toFixed(2)}`;
}
const chegada = (prontos) => prontos[0];
const faltaMenos = (prontos) => prontos.reduce((a, b) => (b.falta < a.falta ? b : a));
console.log(simular(chegada));
console.log(simular(faltaMenos));
```
```tela
rrrrrrrrffb  tempos 8, 9, 8  média 8.33
rffbrrrrrrr  tempos 11, 2, 1  média 4.67
```

Cada letra é um minuto: r é o relatório, f é a ficha, b é o boleto. Um ponto seria um minuto sem ninguém para atender; aqui não houve. A média caiu quase à metade. Quem pagou foi o relatório: de 8 para 11.

## A fome, e como matá-la
Se pedidos curtos chegarem sem parar, o relatório nunca termina. A saída é a **prioridade que envelhece**: a cada volta esperando, sobe um pouco.

```js
function espera(envelhece) {
  let prioridade = 0;
  for (let volta = 1; volta <= 1000; volta++) {
    if (prioridade > 10) return `atendido na volta ${volta}`;
    prioridade += envelhece;
  }
  return 'mil voltas, e nada';
}
console.log(espera(0));
console.log(espera(1));
```
```tela
mil voltas, e nada
atendido na volta 12
```

Os outros têm sempre prioridade 10. O humilde começa em 0 e, somando 1 por volta, passa deles.

## O importante preso atrás do humilde
Três tarefas: **alta**, **média** e **baixa**. A baixa pega uma tranca. A alta precisa da mesma tranca e espera, o que é justo. Aí chega a média, que não quer tranca nenhuma, mas passa na frente da baixa. A baixa não anda, não solta a tranca, e a alta fica parada por causa da **média**.

É a **inversão de prioridade**. O remédio é a **herança**: enquanto segura a tranca que a alta quer, a baixa recebe emprestada a prioridade dela, termina logo e devolve.

## Cabe no prazo?
Para tarefas que se repetem, some a parte do processador que cada uma pede: tempo gasto ÷ intervalo.

| Tarefa | Gasta | A cada | Parte |
|---|---|---|---|
| imagem | 10 ms | 50 ms | 0,20 |
| som | 15 ms | 100 ms | 0,15 |
| alarme | 30 ms | 200 ms | 0,15 |
| **Soma** | | | **0,50** |

Passou de 1, **não cabe**, em ordem nenhuma. Até 1, cabe num processador se a regra for "prazo mais próximo primeiro", se o prazo é o próprio intervalo e se trocar de tarefa não custa nada. Com prioridades fixas, uma soma perto de 1 pode falhar.

## No Linux
- Cada processo comum tem um valor de gentileza (*nice*), de −20 (passa na frente) a 19 (cede). Diminuir costuma exigir permissão especial.
- As tarefas de tempo real têm prioridade de 1 a 99 e passam na frente de todas as comuns ([manual](https://man7.org/linux/man-pages/man7/sched.7.html)).
- Desde a versão 6.6, o núcleo vem trocando o escalonador das tarefas comuns pelo [EEVDF](https://docs.kernel.org/scheduler/sched-eevdf.html), que divide o tempo por igual e olha um prazo virtual.

Para a cópia de segurança ceder a vez:

```bash
nice -n 10 bash -c 'echo "gentileza: $(nice)"'
```
```tela
gentileza: 10
```

Isso cede o **processador**. Uma cópia costuma pesar mais no disco. Para ele há o [`ionice -c 3`](https://man7.org/linux/man-pages/man1/ionice.1.html), que depende de como o núcleo organiza a fila do disco. O mais seguro é mudar o horário.

## Passo a passo: dar a vez a quem precisa
1. Quem tem prazo, e quem só precisa terminar?
2. O que só precisa terminar vai com `nice`, ou para um horário vazio ([capítulo 9](/disciplinas/sistemas-operacionais-ads/enquanto-todos-dormem)).
3. O que tem prazo cabe? Faça a soma.
4. Ele depende de tranca, disco ou rede de alguém menos importante? A prioridade não resolve isso.
5. Meça de novo com a máquina cheia.

## Para fazer hoje
- [ ] Escolhi uma tarefa pesada do meu computador que pode ceder a vez.
