# Texto e voz viram números: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O filtro que soma palavras
Num texto sobre spam, Paul Graham descreve um filtro que junta as chances de cada palavra da mensagem. Nas mensagens dele, deixava passar menos de 5 em cada 1.000 indesejadas, sem barrar nenhuma boa.

**O que fazer:** comece por um filtro assim, treinado com as suas próprias mensagens. Os números dele valem para a caixa dele.

**Fonte:** [Paul Graham, um plano para o spam (em inglês)](https://www.paulgraham.com/spam.html)
## 2. Lista pronta, problema pronto
O manual do scikit-learn avisa que a lista de palavras vazias em inglês que vem com ele tem defeitos conhecidos e não serve para tudo. Em algumas tarefas, essas palavras ajudam, como para reconhecer o estilo de quem escreve.

**O que fazer:** leia a lista antes de usar e tire dela o que importa para você. Em português, comece pelo “não”.

**Fonte:** [scikit-learn, palavras vazias (em inglês)](https://scikit-learn.org/stable/modules/feature_extraction.html)
## 3. A pasta que faltava
**Exemplo nosso, inventado:** uma associação separou recados com três pastas. Um elogio caía sempre em “pergunta”, e a pessoa recebia uma resposta sem sentido. A saída foi uma quarta pasta, “não sei”, lida por gente toda manhã.

**O que fazer:** escolha uma distância mínima entre as duas primeiras notas. Abaixo dela, mande para uma pessoa. Isso pega o empate, e não todo recado estranho: leia também uma amostra dos outros.
