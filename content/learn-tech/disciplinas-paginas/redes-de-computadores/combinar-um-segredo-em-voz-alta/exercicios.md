# Combinar um segredo em voz alta: exercícios resolvidos

Nos de conta, tire o resto a cada multiplicação. Os números ficam pequenos.

## A conta do segredo

### 1. Outros números
**Enunciado.** Os números públicos são 3 e 17. Ana escolhe 4, e Beto, 5. O que cada um diz, e qual é o segredo?

**Resolução.** 3⁴ dá resto **13**; 3⁵ dá **5**. O segredo é 3²⁰, resto **13**.

### 2. O curioso
**Enunciado.** Com o resto por 23, como o curioso descobre o 6 de Ana?

**Resolução.** Tenta 5¹, 5², 5³… até dar 8. São no máximo 22 tentativas.

## Com quem você fala

### 3. O site falso com cadeado
**Enunciado.** Um site falso pode mostrar o cadeado do navegador? Como?

**Resolução.** É. O certificado prova que ele é dono **daquele** nome. Leia o nome.

### 4. O resumo na mesma página
**Enunciado.** O arquivo e o SHA-256 dele estão na mesma página, que foi invadida. O resumo protege?

**Resolução.** Não. Quem trocou o arquivo trocou o resumo. Aí serve a **assinatura**, com uma chave que você já tinha.

## Cifra, selo e assinatura

### 5. Sem selo
**Enunciado.** A mensagem foi cifrada, mas sem selo. O que ainda pode dar errado?

**Resolução.** Alguém muda bytes sem ler, e em certas cifras isso muda o texto de modo previsível.

### 6. Assinar e pronto
**Enunciado.** Por que não assinar tudo e pronto, sem combinar segredo?

**Resolução.** Assinatura não esconde. E as contas de chave pública são lentas: usam-se no começo, e a cifra comum faz o resto.

### 7. O nome que não confere
**Enunciado.** O navegador diz que o nome não confere. O que pode ser?

**Resolução.** Certificado de outro domínio, falta do `www` na lista ou alguém no meio. Não clique em "continuar".

### 8. Duas vezes igual
**Enunciado.** A mesma mensagem, cifrada duas vezes com a mesma chave, deve sair igual?

**Resolução.** Não. O número de uso único muda, e o resultado também. Se saísse igual, o curioso saberia que você repetiu.
