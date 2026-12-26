# Exemplo
Uma API de livros que lista, procura, cria, troca, muda e apaga. Baixe os quatro arquivos para a mesma pasta:
- [api.js](/fundamentos-da-web/nodejs-e-apis/exemplo/api.js): as regras, sem rede;
- [servidor.mjs](/fundamentos-da-web/nodejs-e-apis/exemplo/servidor.mjs): lê o pedido e escreve a resposta;
- [pagina.mjs](/fundamentos-da-web/nodejs-e-apis/exemplo/pagina.mjs): monta o HTML;
- [principal.mjs](/fundamentos-da-web/nodejs-e-apis/exemplo/principal.mjs): liga tudo.

Com o Node 22, no Git Bash, dentro da pasta:
```bash
node principal.mjs
```
Abra o endereço que aparecer. Pare com Ctrl+C. Os dados ficam só na memória: ao parar, voltam ao começo. Não há senha, e por isso ela só atende o seu computador.
