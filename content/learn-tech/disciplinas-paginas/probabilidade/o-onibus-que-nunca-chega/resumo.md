# O ônibus que nunca chega

A placa diz: um ônibus a cada 10 minutos, em média. Você chega a qualquer hora e pode esperar, em média, 10 minutos, e não 5. Depende de como os intervalos variam. A placa não mente, e você não tem azar. É mais fácil cair num intervalo grande do que num pequeno.

**Antes de começar:** média e balanço, dos capítulos [4](/disciplinas/probabilidade/quanto-da-em-media) e [5](/disciplinas/probabilidade/quanto-isso-balanca).

## A ideia central: chance é área
Quando a medida é contínua, como tempo ou peso, a chance de dar **exatamente** 1.000,000… gramas é zero. Pergunta-se sempre por um **trecho**: entre 995 e 1.005.

O desenho é uma curva, e a chance é a **área** embaixo dela naquele trecho. A área toda vale 1. A altura não é chance: ela diz onde os valores se amontoam. A curva se chama **densidade**. A área até um ponto, da esquerda até ele, é a **acumulada**: a chance de dar aquele valor ou menos.

## Três curvas

| Curva | Quando | Exemplo |
|---|---|---|
| **uniforme** | qualquer valor do trecho, por igual | hora em que você chega ao ponto |
| **exponencial** | espera por algo que vem sem aviso | tempo até o próximo chamado |
| **normal** | soma de muitos efeitos pequenos | erro de medida, peso do pacote |

Há muitas outras. A soma de várias esperas exponenciais segue a **Gama**. O que cresce por multiplicação, como renda e tamanho de arquivo, costuma lembrar a **lognormal**, de cauda comprida. Todas se leem do mesmo jeito: pela área. A família está no [capítulo 9](/disciplinas/probabilidade/uma-familia-de-curvas).

## Exemplo completo: a espera
**Ônibus de 10 em 10, certinhos.** Você chega ao acaso: espera média de **5 minutos**.

**Intervalos alternados de 5 e 15.** A média continua 10. Mas em 20 minutos, 15 pertencem ao intervalo grande: você cai nele 3 vezes em 4.

> 3/4 × 7,5 + 1/4 × 2,5 = **6,25 minutos**

**Totalmente sem padrão** (exponencial, média 10). A espera sobe para **10**. Em 100 mil chegadas simuladas, deu 9,99.

É o [paradoxo da inspeção](https://en.wikipedia.org/wiki/Renewal_theory). A empresa mede por **ônibus**. Você mede por **passageiro**. Os dois dizem a verdade.

A [demonstração](/laboratorio/o-onibus-que-nunca-chega) muda os intervalos sem mudar a média, compara duas esperas e regula a máquina do pacote de 1 kg.

## A exponencial não lembra
Na exponencial, a chance de passar de x é exp(−x ÷ média). Com x = 10 e média 10, é exp(−1) = **36,8%**. E, se você **já esperou** 10, a chance de esperar mais 10 é a mesma: 36,8%. O tempo gasto não conta.

Vale para chamadas e para peças que falham por acidente. Não vale para o que **gasta**: pneu velho não é como novo.

## A normal e os desvios

| Até | Dentro | Fora |
|---|---|---|
| 1 desvio | 68,3% | 31,7% |
| 2 desvios | 95,4% | 4,6% |
| 3 desvios | 99,7% | 0,3% |

Um pacote diz 1 kg. A máquina enche com média de 1.012 g e desvio de 8. Quantos saem com menos de 1.000? É 1,5 desvio abaixo, só de um lado: **6,7%**. Para baixar a 1%, a média tem de ir a 2,33 desvios: **1.018,6 g**. Ou se compra uma máquina que balance menos.

Só use a normal com motivo. Renda, tamanho de arquivo e tempo de resposta têm uma cauda comprida, e nela a normal erra feio.

## Passo a passo: medida contínua
1. Que valores são possíveis? Pode ser negativo?
2. Desenhe os dados antes de escolher a curva.
3. Transforme a pergunta num trecho.
4. Na normal: quantos desvios até o limite?
5. Um lado ou os dois?
6. Desconfie das pontas.

## Para fazer hoje
Cronometre três esperas suas. Compare com o que a placa, o aplicativo ou a central prometeu.
