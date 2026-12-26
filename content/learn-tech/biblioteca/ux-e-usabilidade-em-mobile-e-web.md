# UX e usabilidade em mobile e web, da Caelum: desenhar para quem está no ônibus

**O que é.** Uma apostila brasileira de curso: pesquisa, personas, requisitos, protótipos, heurísticas, uso no celular, design visual e testes.

**Para quem.** Quem programa e vai desenhar a tela porque não há designer.

**O que foi lido para esta página.** O capítulo 4, sobre pesquisa; a lista das dez heurísticas de Nielsen, no 8; as leis de Fitts e de Hick e a zona do polegar, no 9; e o 11, sobre testes. O resto não é avaliado aqui. Os exemplos e as contas são nossos.

## A ideia central: a pessoa não está olhando para a sua tela
Ela está em pé, com uma mão na barra, com sol no visor e pensando em outra coisa. Usabilidade não é deixar bonito: é a tarefa **caber nessa vida**.

Três leis ajudam a prever o tropeço antes do teste:

| Lei | Diz | Faça |
|---|---|---|
| Fitts | alvo longe e pequeno demora | aumente e aproxime o que se usa muito |
| Hick | mais opções, mais tempo para escolher | mostre poucas e agrupe o resto |
| Zona do polegar | com uma mão, o alto da tela é difícil | ponha embaixo a ação principal |

### Fitts em números
Uma forma da conta é: dificuldade = log₂(distância ÷ largura + 1).

```js
const dificuldade = (distancia, largura) => Math.log2(distancia / largura + 1);
```

- Botão de 24 pontos a 360 de distância: **4,00**.
- O mesmo com 48 pontos: **3,09**.
- Com 48, e a 144 de distância: **2,00**.

Dobrar o botão e aproximá-lo cortou a dificuldade pela metade. É um modelo, e não o tempo exato. Os 24 pontos são o **mínimo** da norma de acessibilidade (WCAG 2.5.8), e não a meta: as plataformas pedem 44 pt no iOS e 48 dp no Android.

Um truque barato: num campo de marcar, faça o **texto** também aceitar o toque. O alvo cresce sem mudar o desenho.

```html
<label><input type="checkbox" name="aviso"> Quero receber avisos</label>
```

## Exemplo completo: a tela de marcar consulta
**A tela antes.** No alto, à direita, um "+" pequeno. Ao tocar, um formulário com 11 campos e uma lista de 24 horários. No fim, "Enviar". Depois, a lista de consultas, sem nada dizer.

**1. O caminho da pessoa.** Quer marcar com a mesma médica de sempre, no intervalo do trabalho.

**2. O que a lista de heurísticas acusa:**

| Vi | Heurística | Mudança |
|---|---|---|
| nada diz que marcou | visibilidade do estado | "Consulta marcada: terça, 10h" |
| "+" sem palavra | correspondência com o mundo real | "Marcar consulta" |
| digita a médica de novo | reconhecer, em vez de lembrar | "Repetir com a Dra. Rita" |
| aceita data que já passou | prevenção de erros | dias passados desativados, com o motivo escrito: "só a partir de hoje" |
| "Erro 422" | ajudar a sair do erro | "Esse horário acabou de ser ocupado. Escolha outro" |

**3. O que as leis acrescentam.** Os 24 horários viram duas escolhas: manhã, tarde ou noite, e depois os que cabem ali. O botão desce para perto do polegar, na largura da tela.

**4. O que sobrou.** De 11 campos para 3: quem atende, quando, e um recado opcional. Os outros a clínica já tinha.

**5. A dúvida que fica.** As pessoas entendem "Repetir com"? Nenhuma lei responde. É o que o teste vai dizer.

## Passo a passo: um teste em um dia
1. Escolha **três** tarefas que importam.
2. Escreva cada uma sem usar as palavras do botão: "guarde o que você fez", e não "clique em Salvar".
3. Ensaie com alguém da equipe, só para acertar o roteiro.
4. Chame cinco pessoas parecidas com quem usa, uma por vez.
5. Diga que o teste é da **tela**, e não da pessoa. Peça que pense em voz alta. Só grave com autorização.
6. Anote quatro coisas: quanto demorou, quantos erros, se saiu deles e como se sentiu.
7. No mesmo dia, junte os tropeços por lugar e escolha os três piores.

## Exercícios resolvidos
### 1. Aponte três problemas
"Salvar" e "Apagar tudo" lado a lado, iguais, no alto da tela.

<details>
<summary>Resposta do exercício 1</summary>

O destrutivo está colado no comum: separe. Está longe do polegar: desça o "Salvar". E não tem volta: ofereça "Desfazer", que funciona melhor que um "Tem certeza?" que se confirma sem ler. O aviso com o "Desfazer" fica tempo bastante para ler, é alcançado pelo teclado e é anunciado ao leitor de tela, com `role="status"`.

</details>

### 2. Basta pintar "Apagar" de vermelho?

<details>
<summary>Resposta do exercício 2</summary>

Não. Nem todos distinguem a cor. O texto precisa dizer: "Apagar as 12 fotos".

</details>

### 3. Calcule
Um botão de 40 pontos a 280 de distância. Qual a dificuldade? E se dobrar a largura?

<details>
<summary>Resposta do exercício 3</summary>

log₂(280 ÷ 40 + 1) = log₂ 8 = **3,00**. Com 80: log₂ 4,5 = **2,17**.

</details>

### 4. Vinte itens no menu
O que fazer, segundo Hick?

<details>
<summary>Resposta do exercício 4</summary>

Agrupe em quatro ou cinco nomes que as pessoas usam e deixe à mão os mais usados. Só esconder os vinte atrás de "Mais" troca um problema por outro.

</details>

### 5. Quais nomes?
Como descobrir os grupos?

<details>
<summary>Resposta do exercício 5</summary>

Com cartões: escreva cada item num papel e peça que as pessoas façam montes e deem um nome a cada um. É o **card sorting** aberto. Se você já dá os nomes e elas só distribuem, é o fechado.

</details>

### 6. Conserte a pergunta da entrevista
"Você usaria um lembrete de consulta?"

<details>
<summary>Resposta do exercício 6</summary>

Quase todos dizem sim, por educação. Pergunte do passado: "Conte da última vez que esqueceu um compromisso. O que você fez?"

</details>

### 7. Reescreva a mensagem
"Campo inválido."

<details>
<summary>Resposta do exercício 7</summary>

"O telefone precisa do DDD. Exemplo: 32 99999-0000." Diga qual campo, o que falta e como fica certo, ao lado dele. E ligue a mensagem ao campo, para o leitor de tela também dizer:

```html
<label for="tel">Telefone</label>
<input id="tel" type="tel" aria-invalid="true" aria-describedby="tel-erro">
<p id="tel-erro">O telefone precisa do DDD. Exemplo: 32 99999-0000.</p>
```

</details>

### 8. Leia o resultado
Das cinco pessoas, as que terminaram levaram 40, 45, 50 e 210 segundos, e uma desistiu. Qual o número a contar?

<details>
<summary>Resposta do exercício 8</summary>

Nem a média das quatro, **86**, conta a história: três ficaram perto de 45. Diga: "quatro de cinco terminaram, três em menos de um minuto; uma levou três minutos e meio, e uma desistiu". E procure **onde** as duas pararam.

</details>

### 9. Uma mão só
Um botão "Voltar" no alto, à esquerda. É problema?

<details>
<summary>Resposta do exercício 9</summary>

Para quem segura com a direita, é o canto mais difícil. Mantenha o gesto ou o botão do sistema funcionando, e não esconda ali a única saída.

</details>

## O que envelheceu
A apostila cita pesquisas sobre como se segura o telefone, com números próximos de metade das pessoas usando uma mão só. São de quando os aparelhos eram menores: use a ideia, e observe os seus usuários.

## Onde encontrar
Caelum, apostila do curso "UX e Usabilidade aplicados em Mobile e Web". Lemos a versão 22.8.23. O endereço das apostilas, que está no próprio material, hoje leva à página inicial da [Alura](https://www.alura.com.br/).

## Para fazer hoje
- [ ] Usei meu projeto com uma mão só e anotei onde o polegar não chegou.
