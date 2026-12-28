# A página de 2016, refeita: exercícios resolvidos

As medidas citadas são as do capítulo. Tente responder antes de abrir a resolução.

## Medir e fazer a conta

### 1. Por que a letra encolheu?
**Enunciado.** Você pôs `<!doctype html>` numa página antiga, e o título de 30 passou para 16 px. O que fazer: tirar o doctype?

**Resolução.** Não. A regra era `font-size: 30`, sem unidade, e só valia no modo de compatibilidade. Escreva `font-size: 1.875rem`, que é 30 px para quem não mudou a letra do navegador (30 ÷ 16 = 1,875).

### 2. Quantos cartões por linha?
**Enunciado.** A galeria tem 400 px. Cada cartão tem 180 px, mais 5 px de margem e 1 px de borda de cada lado. Quantos cabem?

**Resolução.** Cada um ocupa 180 + 10 + 2 = 192 px. 400 ÷ 192 = 2,08: **2**, e sobram 16 px à direita. Com `minmax(…, 1fr)`, a sobra é dividida entre eles.

### 3. A foto que vaza
**Enunciado.** O cartão tem 180 px de espaço interno e uma borda de 1 px de cada lado. A foto tem 300 px. Quanto a foto é mais larga que o cartão inteiro?

**Resolução.** O cartão inteiro tem 180 + 1 + 1 = 182 px. 300 − 182 = **118 px**, o mesmo número da tabela de medidas do capítulo.

### 4. O menu que tampa
**Enunciado.** O menu fixo tem 48 px, e a página tem uma margem de 48 px no alto. Num celular, os itens quebram em duas linhas. O que acontece?

**Resolução.** O menu passa a ter 96 px, e os **48** de baixo tampam o começo da página. Com `sticky`, a página sempre começa depois do menu, com qualquer altura.

## Escolher a etiqueta certa

### 5. Tabela ou grid?
**Enunciado.** Decida: horário de aulas; página com menu à esquerda; preços de três planos; galeria de fotos.

**Resolução.** Horário e preços são **dados** com linha e coluna: tabela, com `<th>`. Menu ao lado e galeria são **arrumação**: grid.

### 6. A cor da casa
**Enunciado.** De que cor são as casas a8, d5 e e1?

**Resolução.** a8 é linha 0, coluna 0: soma 0, **clara**. d5 é linha 3, coluna 3: soma 6, **clara**. e1 é linha 7, coluna 4: soma 11, **escura**. Confere com o jogo: o rei branco começa em casa escura.

### 7. A lista dentro da lista
**Enunciado.** O trabalho fechava a lista com `<ol>` no lugar de `</ol>`. A página parecia certa. Quem percebe?

**Resolução.** O leitor de tela, que pode anunciar outra lista, e quem puser um texto depois: ele fica dentro da lista, recuado. Um validador de HTML aponta na hora.

### 8. O número romano
**Enunciado.** A lista usava `<ol type="i">` e uma imagem de fundo com `opacity: 0.7` na célula. O texto ficou apagado. Por quê?

**Resolução.** `opacity` vale para a célula **inteira**, com o texto junto. Para clarear só o fundo, use uma imagem já clara, ou uma camada por cima:
```css
.celula { background: linear-gradient(#fffc, #fffc), url("fundo.png") center / contain no-repeat; }
```

## No celular e no seu projeto

### 9. A gaveta no celular
**Enunciado.** A gaveta abria com `:hover`. Num celular não há mouse. O que costuma acontecer?

**Resolução.** Depende do navegador: o toque pode abrir a gaveta, pode seguir o link ou não fazer nada. Nenhum desses é uma escolha sua. Com `<details>`, o toque abre, e outro fecha.

### 10. Refaça uma página sua
**Enunciado.** Escolha uma página antiga e escreva o plano, sem código.

**Resolução.** Um bom plano tem esta ordem:
1. Capturas e medidas em 320, 768 e 1.280 px.
2. Doctype, idioma e viewport. Medir de novo e anotar o que mudou.
3. HTML: títulos, listas e seções no lugar de tabelas.
4. Layout com grid, do celular para a tela grande.
5. Menu e gavetas pelo teclado.
6. As mesmas medidas do passo 1, lado a lado.
