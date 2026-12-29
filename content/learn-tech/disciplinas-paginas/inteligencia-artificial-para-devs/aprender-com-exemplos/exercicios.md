# Aprender com exemplos: exercícios resolvidos

O caderno tem nove itens, três de cada material. A segunda régua divide o peso por 100 e a transparência por 2.

## Nome ou número?

### 1. Quanto vai custar?
**Enunciado.** Prever quanto vai custar o conserto de uma prensa é classificação ou regressão?

**Resolução.** Olhe a resposta: é um valor em reais, e não um nome numa lista.

**Resposta:** **regressão, porque a resposta é um número**. O tamanho do erro também se mede em reais.

### 2. Passa de mil?
**Enunciado.** E se a pergunta for “o conserto passa de mil reais?”, o que muda?

**Resolução.** A resposta agora só pode ser sim ou não.

**Resposta:** **vira classificação, com dois nomes possíveis**. O mesmo dado serve às duas perguntas.

### 3. O rótulo do filtro
**Enunciado.** Num filtro de mensagens indesejadas, o que é o rótulo, e quem o dá?

**Resolução.** O rótulo é a resposta certa que acompanha cada exemplo.

**Resposta:** **“indesejada” ou “boa”, dado por quem leu a mensagem**. Se essa pessoa errar, o programa aprende o erro.

## A reta

### 4. Vinte sacos
**Enunciado.** Pela reta quilos = 4,75 × sacos + 12,5, quanto pesam 20 sacos? Vieram 101 kg: qual foi o erro?

**Resolução.** 4,75 × 20 + 12,5 = 107,5. O erro é o que veio menos o previsto: 101 − 107,5 = −6,5.

**Resposta:** **previsão de 107,5 kg, com erro de −6,5 kg**. A reta prometeu mais do que chegou.

### 5. A soma dos erros
**Enunciado.** Os cinco erros são 2; −6,5; 8; −4,5; 1. Quanto dá a soma, e o que isso ensina?

**Resolução.** 2 − 6,5 = −4,5; −4,5 + 8 = 3,5; 3,5 − 4,5 = −1; −1 + 1 = 0.

**Resposta:** **zero, porque uns compensam os outros**. Por isso se somam os quadrados, e não os erros puros.

## Os vizinhos

### 6. O caco de cerâmica
**Enunciado.** Um caco de cerâmica pesa 260 g e não é nada transparente. Com três vizinhos e a segunda régua, o que sai?

**Resolução.** A distância até um alumínio de transparência 0 é uns 2,5. Até o vidro de 230 g, de transparência 7, passa de 3,5.

**Resposta:** **alumínio, com três votos, e está errado**. Não há cerâmica no caderno, e o método sempre responde alguma coisa.

### 7. Nove vizinhos
**Enunciado.** Por que ouvir os nove itens do caderno, com k = 9, seria inútil aqui?

**Resolução.** São três itens de cada material, e os nove votariam sempre.

**Resposta:** **daria empate, qualquer que fosse o item**. A resposta deixaria de depender da pergunta.

### 8. O peso em quilos
**Enunciado.** Medir o peso em quilos, sem régua nenhuma, resolveria o pote? E estragaria algo?

**Resolução.** Em quilos, 18 g viram 0,018. As diferenças de peso quase somem diante da transparência.

**Resposta:** **resolve o pote e mistura vidro com plástico**. Os dois são transparentes, e só o peso os separava.

### 9. O caderno copiado
**Enunciado.** Dobrei o caderno copiando cada linha uma vez. O programa ficou melhor?

**Resolução.** Nenhum item novo entrou. E, com k = 3, dois dos votos podem vir do mesmo item.

**Resposta:** **não: cópia não é experiência nova**. O k de 3 passa a ouvir só dois itens diferentes.
