# Se só funciona para você, não funciona

Sol forte no celular. Braço engessado. Um bebê no colo. Uma pessoa cega. A vista de sessenta anos. São situações diferentes com o mesmo problema: a tela supôs alguém que não existe o tempo todo. Uma parte disso se confere com uma conta.

**Antes de começar:** a página e o `alt`, em [Desenvolvimento Web da ADS](/disciplinas/desenvolvimento-web-ads/a-pagina-do-mural).

## A ideia central: contraste é um número
Cada cor tem uma **luminância**, a luz que ela parece ter. O contraste compara duas:

> (mais clara + 0,05) ÷ (mais escura + 0,05)

Vai de 1 (iguais) a 21 (preto e branco). A WCAG pede [pelo menos 4,5](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) para texto comum e 3 para texto grande, no nível AA, o do meio entre os três. **Grande** é a partir de 18 pontos (24 pixels de CSS), ou de 14 em negrito (uns 18,5).

## Exemplo completo: reprovado por dois centésimos
Um programa nosso faz a conta [descrita pelo W3C](https://www.w3.org/WAI/GL/wiki/Relative_luminance).

| Texto | Fundo | Contraste | Texto comum |
|---|---|---|---|
| `#999999` | `#ffffff` | 2,85 | não passa |
| `#777777` | `#ffffff` | **4,48** | não passa |
| `#767676` | `#ffffff` | 4,54 | passa |
| `#595959` | `#ffffff` | 7,00 | passa |
| `#ffffff` | `#f57c00` | 2,70 | não passa |
| `#000000` | `#f57c00` | 7,77 | passa |
| `#c62828` | `#2e7d32` | **1,10** | não passa |

O 4,48 não se arredonda para 4,5: não passa. O próprio W3C avisa que nem 4,499 passaria. O botão laranja com letra branca, tão comum, não passa. Com letra preta, sobra.

E o vermelho sobre o verde: cores opostas, contraste quase nenhum. Quem não distingue as duas vê uma mancha. **Cor diferente não é contraste.**

A [demonstração](/laboratorio/se-so-funciona-para-voce-nao-funciona) mede cinzas sobre branco, troca a letra do botão laranja, apaga as cores de um aviso e percorre um formulário com Tab.

## A cor não pode falar sozinha
Verde é aprovado, vermelho é recusado. Impresso em preto e branco, sumiu. Escreva a palavra. A cor ajuda, e não carrega o recado.

## Largue o mouse
Percorra o pedido de viagem só com Tab, Enter, espaço e setas:

- dá para **chegar** a tudo?
- dá para ver [onde se está](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)?
- a ordem segue a leitura?
- dá para **sair** de uma janela aberta, com Esc?
- depois de fechar, o foco volta para onde estava?

Use as peças que o navegador já tem: `<button>`, `<a>`, `<label>` e `<input>`. Um `<div>` com clique não recebe Tab, não diz que é botão e não responde ao Enter.

## O que o ouvido recebe
O leitor de tela diz nome, tipo e estado: "Enviar para a chefia, botão" (a ordem muda de leitor para leitor). Confira:

- cada campo tem `<label>`? O texto cinza dentro do campo some quando se digita;
- o erro está ligado ao campo e é anunciado?
- um botão só com desenho tem nome?
- "clique aqui" cinco vezes: qual é qual?

## Passo a passo: conferir uma tela
1. Contraste dos textos, com a conta.
2. Aumente a página para 200%. Algo sumiu?
3. A tarefa inteira sem mouse.
4. Tire as cores. Ainda se entende?
5. Um verificador automático, que acha **uma parte**.
6. Um leitor de tela, ao menos na tarefa principal.
7. Alguém que usa isso todo dia. Os passos de cima não substituem este.

## Para fazer hoje
Faça uma tarefa inteira sem encostar no mouse. Anote onde parou.
