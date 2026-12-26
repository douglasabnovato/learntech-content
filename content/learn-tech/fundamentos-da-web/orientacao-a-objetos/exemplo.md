# Exemplo
Uma loja com produtos, livros e cupom de desconto, uma classe por arquivo. [Veja o recibo](/fundamentos-da-web/orientacao-a-objetos/exemplo/index.html) no navegador, ou baixe os sete arquivos para a mesma pasta:
- [produto.mjs](/fundamentos-da-web/orientacao-a-objetos/exemplo/produto.mjs), [livro.mjs](/fundamentos-da-web/orientacao-a-objetos/exemplo/livro.mjs), [cupom.mjs](/fundamentos-da-web/orientacao-a-objetos/exemplo/cupom.mjs) e [carrinho.mjs](/fundamentos-da-web/orientacao-a-objetos/exemplo/carrinho.mjs): as classes;
- [principal.mjs](/fundamentos-da-web/orientacao-a-objetos/exemplo/principal.mjs): monta um carrinho e mostra o recibo;
- [index.html](/fundamentos-da-web/orientacao-a-objetos/exemplo/index.html): a mesma coisa no navegador;
- [servir.mjs](/fundamentos-da-web/orientacao-a-objetos/exemplo/servir.mjs): o servidor pequeno, só para esta pasta e só para o seu computador.

Com o Node 22, no Git Bash, dentro da pasta:
```bash
node principal.mjs
node servir.mjs
```
O segundo comando mostra um endereço para abrir no navegador. Pare com Ctrl+C.
