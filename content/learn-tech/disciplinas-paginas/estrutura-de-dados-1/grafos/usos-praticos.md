# Grafos: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. O histórico do Git
No Git, cada *commit* aponta para o anterior, que ele chama de **pai**. Quando duas linhas de trabalho se juntam, o *commit* tem dois pais. O resultado é um grafo **orientado e sem ciclos**: nenhum *commit* é antepassado de si mesmo.

O glossário também fala em objetos **alcançáveis**: aqueles a que se chega seguindo as setas. É a pergunta que os nossos percursos respondem.

**Fonte:** [Git, glossário](https://git-scm.com/docs/gitglossary)

## 2. Em que ordem fazer, em Python
O módulo `graphlib` do Python recebe tarefas e as dependências de cada uma, e devolve uma ordem em que ninguém passa na frente de quem precisa. É a cena "Em que ordem fazer as tarefas?", da [demonstração](/laboratorio/grafos).

Se houver um ciclo, não existe ordem possível: o módulo avisa com um erro, que traz um dos ciclos encontrados.

Ele também entrega aos poucos as tarefas que já estão **livres**. Assim, várias podem ser feitas ao mesmo tempo.

**Fonte:** [Python, graphlib](https://docs.python.org/3/library/graphlib.html)

## 3. O caminho mais rápido no mapa
O OSRM é um programa que calcula rotas sobre os dados do OpenStreetMap. Ele trabalha com um grafo de ruas em que cada trecho tem um **peso**, ligado ao tempo para atravessá-lo. A resposta é a rota mais **rápida**, e não a que tem menos trechos.

Por isso, a nossa busca em largura não bastaria: ela conta arestas e ignora pesos.

**Fontes:** [OSRM, documentação da API](https://project-osrm.org/docs/v5.24.0/api/) e [OpenStreetMap, Routing](https://wiki.openstreetmap.org/wiki/Routing)
