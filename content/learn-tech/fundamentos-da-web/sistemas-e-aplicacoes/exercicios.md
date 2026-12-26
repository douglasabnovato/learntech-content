# Exercícios resolvidos

> As respostas dos exercícios 1, 3, 4, 6, 7 e 8 são calculadas de novo em testes automáticos. As outras foram feitas à mão.

# Programar

## 1. A menor nota
**Enunciado.** Siga o algoritmo do resumo com as notas 7, 4, 9, 4 e 6. Quantas vezes a anotação é trocada?

**Resolução.** Anota 7. O 4 é menor: troca. O 9 não é. O segundo 4 não é menor que 4: não troca. O 6 não é.

**Resposta:** a menor é 4, com uma troca.

## 2. O passo que falta
**Enunciado.** O que há de errado neste algoritmo para atravessar a rua? "1. Olhe para os dois lados. 2. Se vier carro, espere. 3. Atravesse."

**Resposta.** Depois de esperar, ele atravessa sem olhar outra vez. Falta a repetição: "enquanto vier carro, espere e olhe de novo". Um algoritmo precisa dizer quando repetir.

# Computador

## 3. O programa da máquina de brinquedo
**Enunciado.** Na máquina do visual, os endereços 5 e 6 guardam 20 e 8. O que fica no endereço 7?
```
0: CARREGAR 5
1: SUBTRAIR 6
2: SUBTRAIR 6
3: GUARDAR 7
4: PARAR
```
**Resolução.** O acumulador vale 20, depois 12, depois 4. O 4 é guardado.

**Resposta:** 4.

## 4. Dado ou instrução?
**Enunciado.** O que acontece se alguém trocar o endereço 4 do exercício anterior por `CARREGAR 5`?

**Resolução.** O programa não para mais no 4. A CPU segue para o endereço 5 e tenta executar o que encontra. Lá está o número 20.

**Resposta.** Erro: 20 não é uma instrução. Como programa e dados dividem a memória, só a ordem do programa diz o que é o quê.

## 5. Separe as peças
**Enunciado.** Diga se cada item é de entrada, de saída ou dos dois: leitor de código de barras, projetor, tela de celular, fone com microfone.

**Resposta.** Entrada; saída; os dois; os dois.

# Sistema operacional

## 6. O rodízio
**Enunciado.** A precisa de 5 fatias, B de 2 e C de 3. Cada vez vale no máximo 2 fatias. Em que ordem eles usam a CPU, e quem termina primeiro?

**Resolução.** A usa 2 (faltam 3). B usa 2 e termina. C usa 2 (falta 1). A usa 2 (falta 1). C usa 1 e termina. A usa 1 e termina.

**Resposta:** A, B, C, A, C, A. O B termina primeiro.

# Internet e web

## 7. Quantos endereços
**Enunciado.** O IPv4 tem quatro números de 0 a 255. Quantos endereços existem? Dá um para cada pessoa, se houver 8 bilhões?

**Resolução.** Cada número tem 256 valores: 256 · 256 · 256 · 256 = 4.294.967.296.

**Resposta.** Cerca de 4,3 bilhões. Não dá nem um por pessoa.

## 8. As partes do endereço
**Enunciado.** Separe `http://horta.example/mudas/alface?mes=5&tipo=roxa#rega`. Qual é a porta? O que não chega ao servidor?

**Resposta.** Protocolo `http`, servidor `horta.example`, caminho `/mudas/alface`, parâmetros `mes = 5` e `tipo = roxa`, âncora `rega`. A porta não foi escrita, e o http usa a 80. A âncora fica no navegador.

## 9. De quem é o erro?
**Enunciado.** Diga onde procurar o problema: a) o navegador diz que não achou o servidor; b) `404`; c) `500`.

**Resposta.**
- a) No nome ou na rede: o DNS não respondeu, ou o nome está errado.
- b) No caminho: o servidor respondeu que não tem aquilo.
- c) No servidor: ele recebeu o pedido e falhou ao atender.

## 10. Estático ou dinâmico?
**Enunciado.** Escolha para: a) o cardápio de um restaurante que muda os pratos todo dia; b) a página de um casamento; c) uma loja.

**Resposta.**
- a) Dinâmico: quem cozinha troca o prato numa tela, sem depender de quem programa.
- b) Estático: muda pouco, e fica simples e barato.
- c) Dinâmico: preço, estoque e pedido mudam a toda hora.

## 11. A conta que não fecha
**Enunciado.** Uma loja confere o desconto só no JavaScript da página. O que pode dar errado?

**Resposta.** O visitante controla o próprio navegador e pode mandar ao servidor um pedido com o preço que quiser. O servidor precisa calcular o desconto de novo, com o preço do banco. A conta da página serve só para mostrar.

# Engenharia de software

## 12. O pedido vago
**Enunciado.** Alguém pede "um sistema para a biblioteca". Qual das cinco atividades vem antes, e que perguntas ela faria?

**Resposta.** A comunicação. Por exemplo: quem vai usar? O que hoje dá errado: livro sumido, fila, atraso? Quantos livros e leitores há? O que precisa estar pronto primeiro? Sem isso, corre-se o risco de construir bem a coisa errada.

## 13. Código que funciona
**Enunciado.** Os dois trechos fazem a mesma coisa. Por que o segundo é melhor, se a velocidade é igual?
```js
const f = (a) => a.filter((x) => x.d < 0).length;

const contarAtrasados = (livros) => livros.filter((livro) => livro.diasRestantes < 0).length;
```
**Resposta.** Porque se lê sem perguntar a quem escreveu. Quem precisar mudar a regra acha o lugar e entende o que mexe.
