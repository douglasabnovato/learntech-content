# O mesmo problema de três jeitos: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O valor que qualquer um muda
O guia de estilo de Python do Google manda evitar o estado global que muda: aquela variável do arquivo que várias funções alteram. Nos raros casos em que ela se justifica, o acesso de fora deve passar por funções.

**O que fazer:** procure no seu programa uma variável fora das funções que alguém altera. Passe o valor como parâmetro e devolva o novo.

**Fonte:** [Google, guia de estilo de Python (em inglês)](https://google.github.io/styleguide/pyguide.html)
## 2. Função ou classe para responder a uma página
No Django, o pedaço do site que responde a um endereço pode ser uma função ou uma classe. A documentação diz que a classe não substitui a função: ela separa em métodos o que se faz ao ler e ao enviar um formulário.

**O que fazer:** comece com uma função. Se ela virar uma corrente de “se está lendo, se está enviando”, passe para a classe.

**Fonte:** [Django, introdução às páginas feitas com classes (em inglês)](https://docs.djangoproject.com/en/stable/topics/class-based-views/intro/)
## 3. A conta do desconto numa cantina
Uma cantina calcula o desconto dentro do botão de vender. Para conferir a conta, alguém precisa abrir a tela e fazer uma venda falsa.

**O que fazer:** tire a conta do botão e faça uma função que recebe o preço e devolve o desconto. Teste com cinco preços, sem abrir a tela.

**Exemplo nosso, inventado:** a cantina e o botão.
