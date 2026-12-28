# O caminho mais barato e a volta completa: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. O aplicativo de mapa
Um continente tem milhões de esquinas. Procurar o caminho desde o zero, a cada pedido, seria lento demais.

O OSRM, um programa de código aberto, responde em milissegundos em mapas desse tamanho. O segredo é preparar o mapa **antes**, para cada pergunta sair barata. É a mesma troca da lista acumulada, em [A mesma resposta, com menos contas](/disciplinas/algoritmos-e-complexidade/a-mesma-resposta-com-menos-contas).

O preço também é o mesmo: quando o mapa muda, é preciso preparar de novo.

**Fontes:** [OSRM](https://project-osrm.org/) e [o passo a passo do preparo, no repositório](https://github.com/Project-OSRM/osrm-backend)

## 2. A volta por 85.900 pontos
Testar todas as voltas não dá, nem com poucas dezenas de lugares. Mesmo assim, há casos enormes resolvidos. A página da Universidade de Waterloo sobre o caixeiro-viajante traz a solução de uma volta por 85.900 pontos e a de um passeio por 49.687 bares do Reino Unido.

**O que isso ensina:** "difícil" quer dizer que não se conhece um método rápido para **todos** os casos. Um caso isolado pode ser vencido, com muito estudo e muita máquina.

**Fonte:** [Universidade de Waterloo, TSP](https://www.math.uwaterloo.ca/tsp/)

## 3. A rota do motorista
**Exemplo nosso**, com números inventados. Um sistema pedia a volta perfeita para 40 entregas e travava. A equipe trocou a pergunta: em vez da melhor, uma **boa o bastante**.

1. Ir sempre ao lugar mais próximo.
2. Procurar dois trechos que se cruzam e desfazer o cruzamento.
3. Repetir o passo 2 até não haver cruzamento.

Saiu em um segundo. E o motorista ainda mudava uma parada, por causa do trânsito que o programa não conhecia.
