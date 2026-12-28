# Apertei o botão e nada: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Tela preta, e a pessoa está ao telefone
Você atende por telefone. A pessoa diz só: "a tela está preta". Você não vê nada e não pode trocar peça.

Um guia da Microsoft para quem dá suporte traz duas perguntas que se respondem de longe. A luz do disco funciona? A luz do teclado muda ao apertar NumLock? Se nenhuma das duas reage, o computador parou no começo, antes de procurar o sistema, e pode ser defeito numa peça. O guia pede antes para tirar o que está ligado por fora, como pen drive e impressora.

**Fonte:** [Microsoft, problemas ao iniciar o Windows, em inglês](https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/windows-boot-issues-troubleshooting)

## 2. A versão que quebrou o programa
O programa funcionava em julho e hoje não funciona. Entre as duas datas, há centenas de mudanças no código. Ler todas levaria dias.

O Git divide ao meio por você. Com `git bisect`, você marca uma versão boa e uma ruim, e ele escolhe a do meio para testar. No exemplo do manual, faltam 675 versões, e bastam uns 10 testes. É a conta dos pentes de memória: a cada resposta, metade sai da lista.

**Fonte:** [Git, manual do comando bisect, em inglês](https://git-scm.com/docs/git-bisect)

## 3. O projetor da sala 4
**Exemplo nosso.** O projetor não mostra imagem. A equipe leva um cabo novo e um notebook novo, liga os dois, e funciona. O cabo antigo vai para a caixa dos estragados, e o notebook da sala volta para a mesa.

Na semana seguinte, o defeito volta, com o cabo novo. Na segunda visita, a equipe troca uma coisa por vez e testa em duas salas. O cabo antigo estava bom. O defeito era a entrada do notebook da sala. A ficha ficou com quatro linhas: o que foi ligado, em qual sala, e se apareceu imagem.
