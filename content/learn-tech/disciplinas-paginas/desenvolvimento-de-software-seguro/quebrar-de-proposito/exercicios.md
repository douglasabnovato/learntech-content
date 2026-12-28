# Quebrar de propósito: exercícios resolvidos

A pergunta muda: existe alguma entrada, ou alguma ordem, que faz acontecer o proibido?

## Os jeitos de testar

### 1. Rodando ou lendo?
**Enunciado.** Estático lê o código, e dinâmico roda. Classifique: (a) procurar `eval` no código; (b) pedir a página do painel sem entrar; (c) avisar que uma variável nunca é usada.

**Resolução.** Pergunte se o programa precisou rodar. Só em (b) ele precisou.

**Resposta:** **(a) estático; (b) dinâmico; (c) estático**.

### 2. A regra de ordenar
**Enunciado.** Escreva uma regra que vale sempre para uma função que põe uma lista em ordem crescente.

**Resolução.** Não basta estar em ordem: uma lista vazia também está. É preciso não perder nem inventar itens.

**Resposta:** **os mesmos itens, na mesma quantidade, e cada um maior ou igual ao anterior**.

### 3. Duas mil vezes
**Enunciado.** O sorteio rodou 2.000 vezes sem falha. Isso provou que a função está certa?

**Resolução.** Provou que aquelas 2.000 entradas passam. A visita a todos os estados prova mais, e só dentro do modelo.

**Resposta:** **não provou**. “Não achamos nada” quer dizer só isso.

## O corte e o sorteio

### 4. A nota musical
**Enunciado.** Para cortar um texto em 20, por que `[...t].slice(0, 20)` é melhor do que `t.slice(0, 20)`?

**Resolução.** Alguns símbolos, como 🎵, ocupam duas posições no texto do JavaScript.

**Resposta:** **porque o segundo jeito pode cortar um símbolo ao meio**. Para bandeiras e famílias, feitas de várias peças, use o `Intl.Segmenter`.

### 5. Sem o e comercial
**Enunciado.** O programa escapa o texto e depois corta em 20: pode partir ao meio um código como `&lt;`. O sorteio usa letras, espaço e os cinco sinais. O defeito ainda aparece se você tirar só o `&`?

**Resolução.** O `<`, o `>` e as aspas também viram códigos, e todo código começa com `&`.

**Resposta:** **ainda aparece**. Só com letras e espaços o defeito sumiria do teste, e continuaria no programa.

## A ordem e o resto

### 6. A segunda regra
**Enunciado.** Só pode ir ao ar o que a Dalva leu. A regra é: cada correção do ouvinte apaga a aprovação. Como ainda falha?

**Resolução.** Siga os passos: a Dalva abre o A. O ouvinte troca por B. Só depois ela aprova.

**Resposta:** **ela aprova pensando em A, e vai ao ar o B**, que ela nunca leu.

### 7. Trezentos avisos
**Enunciado.** Uma ferramenta apontou 300 avisos no código. Por onde começar?

**Resolução.** Nem todos pesam igual. O pior é o dado de fora que chega ao banco, ao comando ou à página.

**Resposta:** **por esses, que ligam a entrada a um lugar perigoso**. E combine: nenhum aviso novo.

### 8. Noventa e cinco por cento
**Enunciado.** A cobertura dos testes é de 95%. O site está seguro?

**Resolução.** Cobertura conta as linhas que rodaram. Não conta o que foi perguntado a elas.

**Resposta:** **a cobertura não responde isso**. Uma função que confia no tamanho que a pessoa diz pode ter 100%, só com pedidos honestos.

### 9. Clientes dentro
**Enunciado.** Uma empresa quer testar a invasão no sistema real, com clientes usando. O que pedir antes?

**Resolução.** Sem autorização, pode ser crime. Com ela, ainda pode cair. Pergunte se uma cópia não serve.

**Resposta:** **autorização escrita, horário, o que não se toca, contato de plantão e cópia recente dos dados**.
