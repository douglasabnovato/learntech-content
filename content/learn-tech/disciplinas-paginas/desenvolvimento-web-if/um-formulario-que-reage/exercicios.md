# Um formulário que reage: exercícios resolvidos

As contas rodaram no navegador. Tente responder antes de abrir a resolução.

## Texto ou número

### 1. O que aparece?
**Enunciado.** A pessoa digita 10 no primeiro campo e 2 no segundo. O que dá `a.value + b.value`? E `a.value > b.value`?

**Resolução.** São textos. A soma junta: `"102"`. A comparação olha a primeira letra: "1" vem antes de "2", então `"10" > "2"` é **falso**. Convertendo, dá 12 e verdadeiro.

### 2. Leia o número
**Enunciado.** O que `lerNumero` devolve para `" 7,5 "`, `"1.299,90"`, `""` e `"3x"`?

**Resolução.** `7.5`, `null`, `null` e `null`. O segundo tem ponto e vírgula: a função troca a vírgula, sobra `1.299.90`, e isso não é um número. Para valores com milhar, a regra precisa ser outra: tire os pontos e depois troque a vírgula. Só que aí `7.5` viraria 75. Escolha um jeito e diga qual é, ao lado do campo.

### 3. A idade no limite
**Enunciado.** Quem responde ao campo do responsável com 17, 18, vazio e "dezoito"?

**Resolução.** Só o de **17**. Com 18, a pessoa é maior. Vazio e "dezoito" ainda não dizem a idade: o campo não aparece, e o envio pede a idade em números.

### 4. A nota de corte
**Enunciado.** Um exercício da época liberava o envio com `nota > 5`. A escola aprova com 5. O que está errado, e qual a conta certa?

**Resolução.** Quem tirou 5 é barrado. O certo é `nota >= 5`. E a nota precisa virar número antes: com vírgula, `"7,5" >= 5` é **falso**, porque "7,5" não é número para o JavaScript.

## O que a pessoa vê e o que é enviado

### 5. A bronca em dobro
**Enunciado.** A página tinha uma função que conferia e avisava, e outra que chamava a primeira e avisava também. O que a pessoa vê ao enviar uma nota baixa?

**Resolução.** **Dois avisos iguais.** Separe: uma função só responde sim ou não, e quem chamou decide mostrar.

### 6. O campo que não chegou
**Enunciado.** O formulário tem `<textarea rows="8">`, e o servidor não recebe a opinião. Conserte.

**Resolução.** Falta `name`:
```html
<label for="opiniao">Opinião</label>
<textarea id="opiniao" name="opiniao" rows="8"></textarea>
```

### 7. A cidade de outro estado
**Enunciado.** A pessoa escolhe MG e Juiz de Fora, troca para SP e envia. O que acontece na nossa página?

**Resolução.** A lista foi refeita e a cidade voltou a ficar vazia. O envio mostra "Escolha a cidade." Sem refazer, iria "SP, Juiz de Fora".

## Regras e ajuda

### 8. Qual regra de e-mail?
**Enunciado.** Diga o que cada regra faz com `eu@example.com`, `ana@exemplo` e `ana @example.com`.

**Resolução.**

| E-mail \ regra | Regra da época | Nossa regra |
|---|---|---|
| `eu@example.com` | recusa: só 2 letras antes do @ | aceita |
| `ana@exemplo` | aceita | recusa: falta o ponto |
| `ana @example.com` | aceita | recusa: tem espaço |

### 9. A ajuda que some no celular
**Enunciado.** Uma página explicava HTML, CSS e JavaScript quando o mouse passava por cima da palavra. Quem não consegue ler?

**Resolução.** Quem usa celular, teclado ou leitor de tela. O texto que aparece com o mouse tem um critério só dele na [WCAG 2.2, 1.4.13, em inglês](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html). O mais simples é trocar por um botão que abre a explicação, ou por `<details>`:
```html
<details><summary>O que é CSS?</summary><p>A linguagem que diz como a página aparece.</p></details>
```

### 10. Crie um campo novo
**Enunciado.** Inclua "Qual é o seu ônibus?", que só aparece para quem marcou "Vou de ônibus". Quais são os passos?

**Resolução.**
1. Escreva a regra: `const pedeOnibus = (marcado, linha) => marcado && !linha.trim();`
2. Teste os dois lados: marcado e vazio pede; desmarcado não pede.
3. Na página, esconda **e desligue** o campo quando a caixa estiver desmarcada.
4. Junte o erro à lista do envio.
5. Marque, preencha, desmarque e envie: a linha não pode ir.
