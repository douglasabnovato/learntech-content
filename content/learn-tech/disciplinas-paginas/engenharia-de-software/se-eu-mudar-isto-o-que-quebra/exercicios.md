# Se eu mudar isto, o que quebra?: exercícios resolvidos

Use a tabela dos cinco pedidos do capítulo.

## Seguir as ligações

### 1. O aviso vai mudar
**Enunciado.** Que pedidos são afetados se o arquivo `aviso.js` mudar?

**Resolução.** R1 e R3. É a leitura de trás para a frente.

### 2. Tudo testado, tudo quebrado
**Enunciado.** Todos os pedidos têm teste, e o sistema está cheio de defeitos. Como isso é possível?

**Resolução.** A ligação diz que **existe** um teste, e não que ele é bom. Isso é o [capítulo 4](/disciplinas/engenharia-de-software/todos-os-testes-passaram-e-dai).

## O que não tem par

### 3. O teste sem dono
**Enunciado.** Um teste não está ligado a pedido nenhum. Devemos apagá-lo?

**Resolução.** Não de imediato. Pode proteger um defeito antigo. Descubra e ligue.

### 4. Deve ser rápido
**Enunciado.** "O sistema deve ser rápido." Dá para rastrear um pedido assim?

**Resolução.** Não até virar algo que se confere: "a busca responde em 1 segundo, em 95 de cada 100 vezes".

### 5. O pedido cancelado
**Enunciado.** Um pedido foi cancelado. O que fazer com o código dele?

**Resolução.** Siga as ligações. O que só serve a ele, sai. O que é dividido com outro, fica.

## Medida e bom senso

### 6. Linha por linha?
**Enunciado.** Vale ligar cada linha de código a um pedido?

**Resolução.** Não. O custo supera o ganho. Ligue por arquivo, por tela ou por mudança.

### 7. Só para os novos
**Enunciado.** O que muda quando a regra vale só para empréstimos novos?

**Resolução.** Cada empréstimo precisa guardar a regra sob a qual nasceu. É uma mudança nos **dados**, e não só no número.

### 8. Quatorze ligações
**Enunciado.** Um pedido tem 14 ligações, e os outros, 2. O que isso sugere?

**Resolução.** Ele se espalhou demais, ou são vários pedidos num só. Mudá-lo vai doer.
