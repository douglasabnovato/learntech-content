# Documento, planilha e apresentação

Um trabalho de trinta páginas, e o professor pede os títulos em outro tamanho. Uma pessoa passa a tarde selecionando títulos. Outra muda **um** lugar e vai tomar café. As duas usam o mesmo programa. A diferença está em dizer ao programa o que cada coisa **é**.

**Antes de começar:** salvar e achar arquivos, do [capítulo 2](/disciplinas/introducao-ao-linux/a-janela-e-o-terminal-lado-a-lado).

## A ideia central: diga o que é, e não como parece
O **LibreOffice** é um conjunto livre de programas de escritório: **Writer** para textos, **Calc** para planilhas, **Impress** para apresentações, **Draw** para desenhos e **Base** para [bancos de dados](/disciplinas/banco-de-dados-ads/da-planilha-as-tabelas). Existe também para Windows e Mac.

Nos três, a mesma ideia separa quem sofre de quem não sofre:

| Programa | Do jeito difícil | Do jeito que se conserta depois |
|---|---|---|
| Writer | negrito e tamanho 16 em cada título | **estilo** Título 1 |
| Calc | digitar o resultado | **fórmula** |
| Impress | mudar cada slide | **slide mestre** |

## Writer: estilos
Um **estilo** é um nome com uma aparência. Marque o título como **Título 1**, o subtítulo como **Título 2**, o texto como **Corpo do texto**. O que se ganha:

- mudou o estilo, mudaram **todos**;
- o **sumário** se monta sozinho, com as páginas: Inserir → Sumário. Mudou o texto? Botão direito, atualizar;
- o leitor de tela pula de título em título;
- no Navegador (F5), você arrasta um capítulo inteiro.

**Outras peças:** o **pincel** copia a aparência de um trecho para outro. **Quebra de página** é Ctrl+Enter, e não vinte Enters. **Número de página** é um campo no rodapé. **Imagem** pede texto alternativo. Marcadores e listas têm botão próprio, e não hífens digitados.

**Um modelo** guarda os estilos para o próximo trabalho.

## Calc: endereços e fórmulas
Cada célula tem um endereço: coluna e linha, como B3. Toda conta começa com **=**. Aqui, o separador de argumentos é o ponto e vírgula, e o decimal, a vírgula.

## Exemplo completo: o orçamento da festa
Os preços são inventados. A linha 1 tem os títulos.

| \ | A | B | C | D |
|---|---|---|---|---|
| **1** | Item | Quantidade | Preço | Total |
| **2** | Pão | 60 | 0,80 | 48,00 |
| **3** | Suco | 12 | 9,50 | 114,00 |
| **4** | Copos | 3 | 7,00 | 21,00 |
| **5** | Som | 1 | 150,00 | 150,00 |

- Em D2: `=B2*C2` dá 48. **Arraste** a fórmula para baixo: vira `=B3*C3`, que dá 114. O endereço anda junto. É o endereço **relativo**.
- Em D6, a soma: `=SOMA(D2:D5)` dá 333.
- Com 10% de folga: `=D6*1,1` dá 366,3.
- Para 40 pessoas: `=D6*1,1/40` dá 9,16 por pessoa.

**Que parte é o som?** Em E5, `=D5/D6` dá 0,45: 45%. Mas arraste a de E2, `=D2/D6`, para baixo, e a de E3 vira D3/**D7**. D7 está vazia: erro de divisão por zero. Trave o endereço com cifrão: `=D3/$D$6` dá 0,34. É o endereço **absoluto**.

**Dá para travar só um lado.** O cifrão prende o que vem **depois** dele:

| Endereço | Arrastando para baixo | Arrastando para o lado |
|---|---|---|
| D6 | muda a linha | muda a coluna |
| $D$6 | não muda | não muda |
| D$6 | **não muda** | muda a coluna |
| $D6 | muda a linha | **não muda** |

A [demonstração](/laboratorio/documento-planilha-e-apresentacao) arrasta cada fórmula e mostra que célula ela passa a olhar.

A tecla **F4** passa por eles, nesta ordem: D6, $D$6, D$6, $D6, e volta.

**Perguntas à planilha:**

- `=CONT.SE(D2:D5;">100")` dá 2: quantos itens passam de 100;
- `=MÁXIMO(D2:D5)` dá 150;
- `=SOMA(D2:D4)` dá 183: a festa sem o som;
- `=SE(D5>100;"pesquisar";"ok")` dá pesquisar.

**Formate, e não digite, o R$.** Uma célula com "R$ 48" digitado pode virar texto, e a soma a ignora sem avisar. Sinal de alerta: número encostado à **esquerda**.

**Gráfico:** selecione os itens e os totais. Partes de um todo, poucas: barras deitadas, em ordem. Evolução no tempo: linha. E o eixo das barras começa em zero.

## Impress: uma ideia por slide
- **Slide mestre:** fundo, fonte e logotipo, em um lugar só. Cada slide segue exatamente um mestre.
- **Layout:** título, título e texto, duas colunas. Use as caixas dele: o leitor de tela e o resumo dependem delas.
- **Formas, setas, conectores e fluxogramas** ficam na barra de desenho. O **conector** gruda na forma e anda com ela. A linha comum, não. **Alinhe** pelo menu, e não no olho.
- **Notas:** o que você vai falar vai ali, e não no slide.
- **Transição:** uma, discreta, ou nenhuma.

Teste no fundo da sala: se não lê, a letra é pequena. Fale o slide em voz alta: se você só o lê, ele não precisa de você.

## Salvar e mandar
| Para | Formato |
|---|---|
| continuar editando | o do programa: .odt, .ods, .odp |
| quem usa o Microsoft Office | .docx, .xlsx, .pptx, e **confira abrindo de novo** |
| entregar, imprimir | **PDF** |

Trocar de formato pode mexer em fontes, tabelas e numeração. Trabalhe em um só, e converta no fim.

## Passo a passo: um documento longo
1. Escreva os títulos, com estilos.
2. Preencha o texto, sem mexer na aparência.
3. Imagens e tabelas, com legenda.
4. Ajuste os **estilos**.
5. Sumário e número de página.
6. Corretor, e depois uma leitura sua.
7. PDF. Abra e folheie.

## Para fazer hoje
Abra um trabalho antigo e olhe um título. O estilo diz Título, ou diz só texto?
