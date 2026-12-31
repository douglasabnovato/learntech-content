# Para onde eu vou daqui?

O Tomé fez dezoito anos, e a Zuleica trouxe bolo.

— E agora? — ela perguntou. — Vai ser o quê?

— Alguma coisa com computador.

— Isso é como dizer "alguma coisa com comida". Quer plantar, cozinhar ou servir?

**Para quem é.** Para quem está começando, voltando ou pensando em mudar. **Para ir mais fundo:** ler uma vaga por dentro, em [Ler uma vaga e escolher onde se candidatar](https://douglasabnovato.github.io/career/guias/ler-uma-vaga.html); comparar opções e montar um plano, no programa [Decisão e Plano de Carreira](https://learn-tech-pied.vercel.app/program/carreira-soft-skills/1002); outros jeitos de trabalhar, em [Outros caminhos de trabalho](https://douglasabnovato.github.io/career/guias/outros-caminhos.html).

## A ideia central: carreira é uma sequência de testes

Muita gente procura a **vocação**, como se houvesse uma resposta escrita. Alguns a encontram cedo. Para muita gente, o gosto cresce junto com a prática. Dá para agir sem saber o final:

| Pergunta | O que olhar |
|---|---|
| **O que eu faço bem?** | o que os outros já me pedem |
| **O que me segura?** | o que faço por horas sem notar |
| **Quem paga por isso?** | vagas e clientes reais, na minha cidade ou à distância |
| **O que não aceito?** | horário, distância, tipo de trabalho, valores |

Há o que depende de você (estudar, mostrar o trabalho, conhecer gente) e o que não depende: a economia, o lugar onde nasceu, o preconceito de quem escolhe. Quem diz que "basta querer" esqueceu a segunda metade. E olhar só para a segunda pode esconder o que ainda dá para fazer.

### Como o mercado se mexe

Trabalho também tem oferta e procura. Quando há muitas vagas e pouca gente que sabe fazer, o salário tende a subir. Quando muita gente aprende a mesma coisa, tende a cair. Por isso, "a profissão do futuro" anunciada para todos pode trazer a fila junto.

E "o mercado" não é um só. Pergunte sempre: **de que trabalho, em que lugar, para que experiência?**

## Cinco portas da tecnologia

| Área | O dia, em uma frase | Combina com quem gosta de | Um teste pequeno |
|---|---|---|---|
| **desenvolvimento** | transforma um pedido em programa que funciona | montar e consertar | uma página para alguém que você conhece |
| **dados** | responde a perguntas com números | desconfiar e contar | [resumir uma coluna](/disciplinas/analise-de-dados/o-cliente-do-meio) |
| **arquitetura** | decide como as partes se encaixam, e o que custa mudar depois | ver o todo e explicar | desenhar um sistema que você usa |
| **segurança cibernética** | pensa no que pode dar errado, e protege | regras e exceções | [listar o que proteger](/disciplinas/seguranca-da-informacao/o-que-vale-a-pena-proteger) em casa |
| **infraestrutura** | mantém tudo ligado, e descobre por que caiu | calma e método | pôr algo no ar e desligar depois, olhando [a conta](/disciplinas/computacao-em-nuvem/a-conta-do-fim-do-mes) antes |

As portas se comunicam. Arquitetura, em geral, vem depois de alguns anos nas outras. E há muitas portas ao lado: desenho de telas, testes, produto, suporte, ensino.

### Fundo em uma, conversa com as outras

Um desenho ajuda: a letra T. O traço de pé é o que você sabe a fundo. O de cima é o que sabe o bastante para trabalhar com os outros. O Tomé já tem parte do traço de cima: entende de prazo, cliente e papel.

## Exemplo completo: os três testes do Tomé

**1. Ele escolheu três portas, e não uma.** Desenvolvimento, dados e infraestrutura.

**2. Deu a cada uma duas semanas e uma entrega.** Uma página com os preços da gráfica; uma tabela dos pedidos do mês; a cópia automática dos arquivos.

**3. Deu notas de 1 a 5, depois de fazer.** E decidiu antes quanto cada critério pesava.

```js
const pesos = { gostei: 3, fizBem: 2, vagasPerto: 2 };
const notas = {
  desenvolvimento: { gostei: 4, fizBem: 3, vagasPerto: 3 },
  dados: { gostei: 5, fizBem: 3, vagasPerto: 2 },
  infraestrutura: { gostei: 2, fizBem: 4, vagasPerto: 4 },
};
const total = (n) => Object.keys(pesos).reduce((s, c) => s + pesos[c] * n[c], 0);
for (const [area, n] of Object.entries(notas).sort((a, b) => total(b[1]) - total(a[1]))) {
  console.log(`${area}: ${total(n)}`);
}
```
```tela
dados: 25
desenvolvimento: 24
infraestrutura: 22
```

**4. Leu o resultado com calma.** Um ponto de diferença, com notas dadas por palpite, é empate. A tabela serviu para descartar? Pouco: a infraestrutura ficou perto. Serviu para mostrar o que faltava saber: **há vagas de dados à distância?** Foi isso que ele pesquisou depois.

**5. Marcou a data de rever.** Seis meses. Escolha não é tatuagem.

## Passo a passo: um plano de seis meses

1. Responda às quatro perguntas, com exemplos, e não adjetivos.
2. Fale com duas pessoas que fazem aquilo. Pergunte do pior dia.
3. Escolha duas ou três portas e um teste pequeno para cada uma. Um projeto que roda conta muito.
4. Faça, mostre a alguém e anote.
5. Escolha uma para ir mais fundo.
6. Diga o que vai **parar** de fazer para caber.
7. Marque a revisão.

Conte também o descanso. Esgotamento ligado ao trabalho, o burnout, não é falta de vontade. O Ministério da Saúde pede para [procurar ajuda nos primeiros sinais](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/sindrome-de-burnout), como cansaço excessivo e falta constante de vontade de sair de casa. No SUS, o tratamento é de graça, e os CAPS são os lugares mais indicados.

## Para fazer hoje

- [ ] Escolha uma das cinco portas e escreva um teste que caiba em duas semanas.
