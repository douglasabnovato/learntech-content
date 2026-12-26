# Raciocínio lógico em testes de seleção

Essas questões parecem charadas, mas quase todas pertencem a **sete famílias**. Reconhecer a família economiza mais tempo do que pensar rápido.

## Antes de tudo
1. Leia a **pergunta** antes do texto.
2. Escreva. A memória se perde na terceira pista.
3. Use só o que está escrito. "Todo mundo sabe que" não é pista.
4. Confira a resposta voltando a **todas** as pistas.

## Família 1. Quem é quem
**Reconheça:** várias pessoas, várias características, pistas soltas.

**Método:**
1. faça uma tabela, com pessoas nas linhas e características nas colunas;
2. comece pelas pistas **diretas** ("Lina fala de SQL");
3. a cada certeza, risque a opção para os outros;
4. deixe por último as pistas de posição ("logo depois de").

## Família 2. Verdade e mentira
**Reconheça:** pessoas que falam umas das outras e um limite, como "só uma mente".

**Método:** suponha e teste.
1. escolha a suposição que decide mais coisas: quase sempre, **quem foi**;
2. marque V ou F em cada fala;
3. conte. Se o número não bate, descarte e teste a próxima.

**Atalho:** se A diz "B mente", os dois não podem estar falando a verdade, nem os dois mentindo. Exatamente um fala a verdade.

## Família 3. Algarismos e idades
**Reconheça:** senhas, datas, anos, somas de algarismos.

**Método:** escreva a conta com letras e use os **limites**: algarismo vai de 0 a 9, mês vai até 12, dia vai até 31. Os limites eliminam mais do que a conta.

## Família 4. Negar uma frase
| Frase | Negação |
|---|---|
| Se A, então B | A **e** não B |
| A e B | não A **ou** não B |
| A ou B | não A **e** não B |
| Todos são | pelo menos um **não** é |
| Algum é | nenhum é |

**A armadilha:** a negação de "se chove, a feira fecha" **não** começa com "se". Para desmentir uma promessa, é preciso que a condição aconteça e o resultado não.

## Família 5. Concluir
| De | Posso concluir |
|---|---|
| Se A, então B; e A | B |
| Se A, então B; e não B | não A |
| A ou B; e não A | B |
| A ou B; não B ou C | A ou C |

**Não posso concluir:** de "se A, então B" e "B", nada se sabe sobre A. A feira pode ter fechado por outro motivo.

"Se A, então B" é o mesmo que "se não B, então não A". É a forma mais útil de reescrever.

## Família 6. Conjuntos, sequências e contagem
**Conjuntos:** quem está nos dois foi contado duas vezes.

> pelo menos um = primeiro + segundo − os dois

**Sequências:** teste nesta ordem: diferença, razão, diferença das diferenças, quadrados, duas sequências alternadas.

**Pior caso:** quando pedem o mínimo para **garantir**, imagine todo o azar possível e some 1.

## Família 7. Figuras
**Reconheça:** uma grade com um lugar vazio.

**Método:** olhe **uma parte de cada vez** e teste, nesta ordem:
1. **gira?** Quantos graus por passo?
2. **anda?** Quantas casas, e para que lado?
3. **soma?** A terceira figura junta as duas primeiras?
4. **some o que se repete?** O que está nas duas desaparece;
5. **alterna?** Cheio, vazio, cheio.

Confirme a regra em **duas** linhas antes de usá-la na terceira.

## O relógio
Um teste comum tem 10 questões em 1 hora, ou 6 minutos por questão.

- **Primeira volta:** resolva as que você reconhece. Passou de 6 minutos? Marque e siga.
- **Segunda volta:** volte às marcadas.
- **Final:** se erro não tira ponto, não deixe em branco. Elimine o que contradiz uma pista e escolha.

Confira antes se é possível voltar. Em algumas plataformas, a questão enviada não abre de novo.

## Como treinar
Três questões por dia, de famílias diferentes. Ao errar, escreva a **família** e a causa. Em duas semanas, você sabe qual família estudar.

## E para programação?
| Aqui | No código |
|---|---|
| Negar "A e B" | inverter um `if` sem criar defeito |
| Suposição e contradição | procurar um erro por partes |
| Pior caso | estimar o tempo de um algoritmo |
| Some o que se repete | operação `XOR` |
