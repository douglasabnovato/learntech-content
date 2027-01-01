# Semana acadêmica: aprenda uma técnica numa tarde

**O que é.** Como escolher um minicurso, sair dele com algo que funciona e continuar sozinho, com um exemplo do tamanho de uma tarde.

**Para quem.** Quem está na faculdade, ou pensa em entrar, e acha que congresso é só para quem pesquisa.

**O que foi lido.** A página de minicursos de uma escola regional de computação e a lista de materiais de outros encontros, de 2009 a 2012. Os textos dos minicursos têm autores e editora, e nada foi copiado: o exemplo e os exercícios são nossos.

## A ideia central: vá pela ideia, leve uma pergunta
Os encontros daqueles anos tinham computação paralela, serviços web, mineração de dados, testes, jogos em Lua, busca por imagem e algoritmos evolutivos. As ferramentas mudaram quase todas. As ideias, não.

Antes de escolher, faça três perguntas:

1. **Posso repetir em casa amanhã?** Se precisa de um laboratório que você não tem, vá pela ideia, e não pela ferramenta.
2. **O que quero saber no fim?** Escreva uma dúvida real e leve para quem dá o minicurso.
3. **O que vou mostrar depois?** Um programa de 20 linhas que você entende vale mais que um certificado.

## Exemplo completo: achar a foto parecida
Busca por imagem parece coisa de laboratório grande. A primeira versão cabe numa tarde: descreva cada foto pela parte de cada cor e compare as descrições.

A foto procurada, uma praia, tem 60% de azul, 30% de amarelo e 10% de verde. O acervo é inventado:

| Foto | Distância | azul | amarelo | verde |
|---|---|---|---|---|
| praia antiga | **10** | 55 | 35 | 10 |
| campo | **100** | 30 | 10 | 60 |
| mata | **150** | 10 | 5 | 85 |
| bandeira | **0** | 60 | 30 | 10 |

**A distância** soma as diferenças, cor por cor. Para a praia antiga: 5 + 5 + 0 = 10. Quanto menor, mais parecida.

```js
const distancia = (a, b) => Object.keys(a).reduce((soma, cor) => soma + Math.abs(a[cor] - b[cor]), 0);

function parecidas(procurada, acervo) {
  return acervo
    .map((foto) => ({ nome: foto.nome, distancia: distancia(procurada, foto.cores) }))
    .sort((x, y) => x.distancia - y.distancia);
}
```

A primeira da lista é a **bandeira**, com distância zero, e ela não tem nada de praia. O programa está certo: as cores são mesmo iguais. O que falta é o **lugar** de cada cor. Achar esse limite, e saber dizer qual é, já é a melhor parte da tarde.

Outra ideia daqueles minicursos, a dos produtos comprados juntos, está inteira em [Quem leva leite leva pão?](/disciplinas/introducao-a-computacao/quem-leva-leite-leva-pao).

## Depois do evento
- **No mesmo dia,** refaça o exemplo sem olhar. O que travar é o que falta entender.
- **Na semana,** troque os dados pelos seus.
- **No mês,** leia um artigo sobre o tema. A [SBC-OpenLib](https://sol.sbc.org.br/), a biblioteca digital da Sociedade Brasileira de Computação, reúne anais de eventos, revistas e livros de minicursos.

Artigo não se lê do começo ao fim. Leia o título, o resumo e a conclusão. Se ainda interessar, as figuras. Só então o resto.

E pense em ser voluntário na organização: você conhece mais gente do que na plateia.

## Exercícios resolvidos
### 1. Um minicurso usa um conjunto de 40 computadores; outro, um notebook comum. Qual escolher?

<details>
<summary>Resposta do exercício 1</summary>

Para praticar, o do notebook: dá para repetir em casa. O dos 40 computadores vale se a sua dúvida for sobre a ideia, como dividir um trabalho grande.

</details>

### 2. Qual a distância entre o campo e a mata?

<details>
<summary>Resposta do exercício 2</summary>

20 + 5 + 25 = **50**. Entre si, eles são mais parecidos do que qualquer um deles com a praia.

</details>

### 3. Qual a maior distância possível entre duas fotos?

<details>
<summary>Resposta do exercício 3</summary>

**200**: uma foto só de azul e outra só de verde diferem em 100 numa cor e em 100 na outra. Assim dá para falar em semelhança: a praia antiga tem 1 − 10 ÷ 200 = **95%**.

</details>

### 4. Como separar a bandeira da praia?

<details>
<summary>Resposta do exercício 4</summary>

Divida cada foto em partes, como em cima, meio e embaixo, e compare parte com parte. Na praia, o azul fica em cima; na bandeira, pode estar em qualquer lugar. O custo é ter três descrições no lugar de uma.

</details>

### 5. A mesma foto, com metade do tamanho, muda de lugar na lista?

<details>
<summary>Resposta do exercício 5</summary>

Quase nada: a **parte** de cada cor continua a mesma. Se a conta fosse por quantidade de pontos, a foto menor pareceria outra. Comparar partes, e não totais, resolve.

</details>

### 6. E a mesma foto em preto e branco?

<details>
<summary>Resposta do exercício 6</summary>

O método falha: some o azul, o amarelo e o verde. Para esse caso, seria preciso descrever as formas, e não as cores. Toda descrição escolhe o que esquecer.

</details>

### 7. Para achar pares repetidos em 1.000 fotos, quantas comparações?

<details>
<summary>Resposta do exercício 7</summary>

1.000 × 999 ÷ 2 = **499.500**. Com 2.000 fotos, são 1.999.000, quase quatro vezes mais. Dobrar a lista não dobra o trabalho.

</details>

### 8. Três minicursos: das 8h às 10h, das 9h às 11h e das 10h às 12h. Como fazer o maior número?

<details>
<summary>Resposta do exercício 8</summary>

O primeiro e o terceiro: **dois**. Escolha sempre o que **termina** antes e não bate com o anterior. Começar pelo das 9h deixaria só um.

</details>

### 9. O resumo de um artigo diz que o método "melhorou 50%". O que perguntar?

<details>
<summary>Resposta do exercício 9</summary>

**Cinquenta por cento de quê?** De 2 para 3 acertos em 10 é uma melhora de 50%, e ainda erra 7. Procure o número de antes, o de depois e em quantos casos foi medido.

</details>

### 10. `parecidas` recebe uma foto do acervo sem a cor verde anotada. O que acontece?

<details>
<summary>Resposta do exercício 10</summary>

A conta usa um valor que não existe e dá `NaN`, e a ordem da lista deixa de valer, sem nenhum erro na tela. Trate a cor que falta como zero:

```js
const distanciaCerta = (a, b) => Object.keys(a).reduce((soma, cor) => soma + Math.abs(a[cor] - (b[cor] ?? 0)), 0);
```

Uma cor que só exista na segunda foto ainda ficaria de fora. Por isso, combine antes uma lista de cores para todas.

</details>

## Para fazer hoje
- [ ] Achei a próxima semana acadêmica da minha região.
- [ ] Rodei `parecidas` com cinco fotos minhas, com as cores estimadas no olho.
- [ ] Li o resumo e a conclusão de um artigo.
