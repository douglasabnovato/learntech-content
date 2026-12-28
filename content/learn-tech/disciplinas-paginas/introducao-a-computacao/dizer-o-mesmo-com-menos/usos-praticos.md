# Dizer o mesmo com menos: usos práticos

A fonte foi lida em 27/12/2026.

## 1. A página que chega menor
Texto de página web viaja compactado. A documentação da Mozilla explica por quê: texto tem muita repetição, e alguns documentos chegam a encolher 70%.

Para foto, som e vídeo, ela recomenda **não** compactar de novo. Eles já saem compactados do programa que os criou, e a segunda volta pode custar mais do que rende.

**Fonte:** [MDN, compactação no HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Compression), em inglês

## 2. A cópia que ninguém abriu
**Exemplo nosso.** Todo dia, o sistema guarda um arquivo compactado. Um dia ele faz falta e não abre: estava cortado ao meio havia três meses. Agora, depois de compactar, um passo abre a cópia e compara com o original.

## 3. O arquivo pequeno que enche o disco
**Exemplo nosso.** Um site recebe trabalhos em zip. Alguém manda um arquivo de poucos quilobytes que, aberto, ocupa gigabytes de zeros. O servidor passou a parar de abrir quando o total passa de um limite.
