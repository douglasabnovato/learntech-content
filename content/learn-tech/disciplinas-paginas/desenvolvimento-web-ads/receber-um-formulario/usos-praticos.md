# Receber um formulário: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O formulário sem method
O MDN diz que, quando o `method` falta, vale GET: os dados vão no endereço. Num formulário de entrada, a senha ficaria no histórico do navegador.

**O que fazer:** procure `<form` no projeto. Todo formulário que muda algo ou leva senha precisa de `method="post"`.

**Fonte:** [MDN, o elemento form](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form)
## 2. Obrigado, e vá para lá
A resposta 303 manda o navegador buscar outro endereço, sempre com GET. O exemplo do MDN é de um formulário de inscrição: depois do POST, a pessoa vai para uma página de confirmação.

**O que fazer:** depois de gravar, responda 303 para uma página de leitura. Recarregue: nada pode ser gravado de novo.

**Fonte:** [MDN, 303 See Other](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/303)
## 3. A inscrição do curso
**Exemplo nosso:** o formulário do curso tem doze campos e mostra um erro por vez. Quem errou quatro manda a página cinco vezes, e muita gente desiste na terceira.

**O que fazer:** confira tudo, junte os erros e devolva a página com o que a pessoa digitou e as mensagens ao lado dos campos.
