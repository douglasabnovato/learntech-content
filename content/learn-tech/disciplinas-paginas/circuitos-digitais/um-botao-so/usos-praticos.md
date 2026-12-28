# Um botão só: usos práticos

A fonte foi lida em 28/12/2026.

## 1. Onze nomes para uma conversa
Quando dois computadores conversam pela internet com TCP, cada lado guarda em que ponto está. O documento oficial lista **onze** estados, com nome. Um deles, "fechado", ele mesmo chama de fictício: é não haver conversa.

`LISTEN` é esperar que alguém chame. `ESTABLISHED` é a conversa aberta, com dados passando. O resto cuida de abrir e de fechar direito, que é onde moram os casos difíceis. Com nome e regra, dois programas de autores diferentes concordam sobre o que vem depois.

**Fonte:** [RFC 9293, o protocolo TCP, seção 3.3.2](https://www.rfc-editor.org/rfc/rfc9293.html), em inglês. A leitura do último parágrafo é nossa.

## 2. O pedido que voltou no tempo
**Exemplo nosso.** Numa loja, o pedido "entregue" às vezes voltava a "aberto". Qualquer tela podia gravar qualquer situação. Desenharam a tabela, com cinco estados e oito passagens permitidas. As outras viraram erro, e o primeiro erro mostrou a tela culpada em uma hora.

## 3. Carregando para sempre
**Exemplo nosso.** Uma tela tinha três marcas soltas: carregando, erro e dados. Às vezes, mostrava o erro e a bolinha girando juntos. Virou um campo só, com quatro valores. A mistura deixou de poder existir.
