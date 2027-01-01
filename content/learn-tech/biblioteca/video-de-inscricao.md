# Vídeo de inscrição: um roteiro de 90 segundos

**O que é.** Como escrever, medir e gravar um vídeo curto para se inscrever num programa, num curso ou numa vaga, com um roteiro completo de exemplo.

**Para quem.** Quem leu "envie um vídeo de até 90 segundos" e travou.

**O que foi lido.** Nada além do tema: no acervo há um vídeo de inscrição, que não foi assistido. O método, o roteiro da Lia e os exercícios são nossos, e a Lia é inventada.

**De qual site é.** Este texto é do [Tools](https://douglasabnovato.github.io/tools), o site de ferramentas do LearnTech, e mora aqui na Biblioteca.

## A ideia central: três respostas, e não a sua vida
Quem assiste quer saber três coisas: você é **claro**? **Leu** a proposta? **Por que** quer estar ali? O resto do currículo já está no currículo.

Cada parte tem o seu tempo:

| Tempo | O que dizer | Palavras que cabem |
|---|---|---|
| 0 a 10 s | nome e o que você faz hoje | 21 |
| 10 a 40 s | uma coisa que você fez: começo, ação e resultado | 65 |
| 40 a 65 s | por que este programa, com um detalhe dele | 54 |
| 65 a 85 s | o que quer aprender e no que pode ajudar | 43 |
| 85 a 90 s | obrigado, e fim | 10 |

A conta usa um ritmo calmo de **130 palavras por minuto**, escolhido para este exemplo. Em 90 segundos, são 195. O seu ritmo pode ser outro: o exercício 2 ensina a medir.

## Exemplo completo: o vídeo da Lia
> **1.** Oi, eu sou a Lia. Estudo sistemas à noite e, de dia, atendo numa papelaria do meu bairro.
>
> **2.** Na papelaria, os pedidos ficavam num caderno, e toda semana um se perdia. Fiz um formulário simples e uma lista que mostra o que falta entregar. Mostrei para as duas pessoas do balcão, e elas pediram uma coisa que eu não tinha pensado: marcar quem já pagou. Em dois meses, nenhum pedido sumiu.
>
> **3.** Quero este programa porque o projeto final é feito com uma associação de verdade, e não com um caso inventado. Foi mostrando o trabalho a quem usa que eu mais aprendi, e quero fazer isso com alguém experiente olhando o meu código.
>
> **4.** Quero aprender a testar o que escrevo, porque hoje confiro tudo na mão. Posso ajudar quem nunca falou com cliente: faço isso todo dia, e sei explicar sem palavra difícil.
>
> **5.** Obrigada pelo tempo, e até breve.

São **149 palavras**, ou 69 segundos. Sobra tempo para respirar, e isso é bom.

**O que cada parte faz:** a 2 conta um problema, uma ação e um resultado que se confere. A 3 cita um detalhe que só existe naquele programa. A 4 pede e oferece.

Para medir o seu texto:

```js
function segundos(texto, palavrasPorMinuto = 130) {
  const palavras = texto.trim().split(/\s+/).filter(Boolean).length;
  return Math.round((palavras / palavrasPorMinuto) * 60);
}
```

**Não decore.** Passe o texto para cinco tópicos de duas ou três palavras e fale olhando para eles. Texto decorado pode soar como leitura, e um esquecimento derruba tudo.

## Gravar com o que você tem
1. Janela na sua **frente**, nunca atrás.
2. Celular parado, na altura dos olhos.
3. Um lugar sem eco. Um fone com microfone ajuda.
4. Olhe para a câmera, e não para a sua imagem.
5. Grave 10 segundos e ouça, antes de gravar tudo.
6. Faça no máximo cinco tomadas. Escolha a mais clara, e não a perfeita.

## Antes de enviar
- **Legenda**, ou ao menos o texto junto. Há quem não ouça, e há quem assista sem som.
- Nenhum documento, endereço ou pessoa sem autorização ao fundo.
- Tempo e formato iguais aos pedidos.
- O link abre numa janela anônima, sem a sua conta.

Aparecer em vídeo é escolha sua. Se não quiser ou não puder, pergunte se aceitam áudio ou texto.

## Exercícios resolvidos
### 1. O seu texto tem 240 palavras. No ritmo de 130 por minuto, quanto dura? Quanto precisa sair?

<details>
<summary>Resposta do exercício 1</summary>

240 ÷ 130 × 60 = **111 segundos**. Cabem 195: precisam sair **45 palavras**. Corte uma ideia inteira, e não uma palavra de cada frase.

</details>

### 2. Você leu 65 palavras em voz alta, em 26 segundos. Qual é o seu ritmo? Quantas cabem em 90 segundos?

<details>
<summary>Resposta do exercício 2</summary>

65 ÷ 26 × 60 = **150 palavras por minuto**. Em 90 segundos, **225**. Mas não encha tudo: diante da câmera você pode acelerar, e fica sem pausa.

</details>

### 3. Conserte: "Sou proativa, dedicada e apaixonada por tecnologia."

<details>
<summary>Resposta do exercício 3</summary>

Troque os adjetivos por um fato: "Toda sexta, arrumo o computador de alguém do meu prédio". Quem assiste tira sozinho a conclusão. Use um fato **seu**, e que você possa contar melhor se perguntarem.

</details>

### 4. "Quero este programa porque ele é referência no mercado." O que falta?

<details>
<summary>Resposta do exercício 4</summary>

Um detalhe que só valha para ele. A frase serve para qualquer programa, e mostra que talvez você não tenha lido a proposta. Abra a página e ache uma coisa: um projeto, um formato, uma pessoa que ensina.

</details>

### 5. O texto da Lia cabe em cada parte, ou só no total?

<details>
<summary>Resposta do exercício 5</summary>

Nas duas contas. São 18, 53, 42, 30 e 6 palavras, e cabem 21, 65, 54, 43 e 10. Conferir por parte evita o erro de gastar um minuto na apresentação e correr no motivo.

</details>

### 6. Você não tem emprego nem projeto. O que contar na parte 2?

<details>
<summary>Resposta do exercício 6</summary>

Qualquer coisa com começo, ação e resultado: um trabalho de escola, uma festa organizada, um conserto em casa, a ajuda a um vizinho. Não invente. "Organizei a fila do lanche, e parou de faltar" é pequeno e verdadeiro.

</details>

### 7. Cinco tomadas de 90 segundos, mais o dobro disso para assistir e escolher. Quanto tempo separar?

<details>
<summary>Resposta do exercício 7</summary>

As tomadas dão 450 segundos, ou 7 minutos e meio. O dobro, para assistir, são 15 minutos. Juntos: 7,5 + 15 = **22,5 minutos**. Some o preparo e reserve uma hora. Não deixe para o último dia: o envio também demora.

</details>

### 8. O vídeo tem 90 segundos e foi gravado a 8 megabits por segundo. Quantos megabytes? Passa num limite de 50?

<details>
<summary>Resposta do exercício 8</summary>

8 × 90 = 720 megabits. Um byte tem 8 bits: 720 ÷ 8 = **90 MB**. Não passa. Grave em qualidade menor: o limite de 50 MB pede, no máximo, 50 × 8 ÷ 90 = **4,4 megabits por segundo**. Deixe folga: o som também ocupa espaço.

</details>

### 9. O fundo mostra um boleto na parede e uma criança passando. Basta cortar o som?

<details>
<summary>Resposta do exercício 9</summary>

**Não.** O problema está na imagem: um dado seu e uma pessoa que não escolheu aparecer. Grave de novo, com uma parede limpa atrás. Leva menos tempo que editar.

</details>

### 10. O programa pede o vídeo num link. Você testou, e abriu. Por que a comissão pode não conseguir ver?

<details>
<summary>Resposta do exercício 10</summary>

Porque você testou com a **sua** conta aberta. Numa janela anônima, aparece o que os outros veem: talvez um pedido de acesso. Escolha "quem tem o link pode ver", e não "público", e apague o vídeo quando a seleção acabar.

</details>

Para treinar a fala antes da câmera, veja o guia [Pitch pessoal](https://douglasabnovato.github.io/career/guias/pitch-pessoal), no site de carreira.

## Para fazer hoje
- [ ] Achei na proposta um detalhe que só existe nela.
- [ ] Escrevi as cinco partes e contei as palavras de cada uma.
- [ ] Gravei 10 segundos de teste e ouvi.
