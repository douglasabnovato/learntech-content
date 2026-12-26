# Exercícios resolvidos

Todos os enunciados são nossos. Nos que têm resposta única, um programa testou todas as possibilidades.

## 1. As apresentações
**Enunciado.** Dora, Igor e Lina apresentam Git, SQL e CSS, de segunda a quarta, um por dia. Lina apresenta SQL. Git vem no dia seguinte ao SQL. Dora não apresenta Git. CSS não abre a semana. Quem apresenta o quê, e quando?

**Resolução.** Lina tem SQL, e Dora não tem Git: Igor tem Git, e Dora, CSS. SQL e Git ocupam dias seguidos, então CSS fica numa ponta. Como não é na segunda, é na quarta.

**Resposta:** segunda, Lina com SQL; terça, Igor com Git; quarta, Dora com CSS.

## 2. As mesas
**Enunciado.** Ana, Beto, Caio e Duda sentam em fila. Ana está logo à esquerda de Caio. Duda não está numa ponta. Beto está em algum lugar à direita de Caio. Qual é a ordem?

**Resolução.** Ana e Caio formam um bloco, e Beto vem depois dele. Duda não pode ficar no começo, nem no fim, nem dentro do bloco. Resta o lugar entre Caio e Beto.

**Resposta:** Ana, Caio, Duda, Beto.

## 3. O quadro apagado
**Enunciado.** Alguém apagou o quadro. Nina: "Foi o Rui." Rui: "Foi a Sara." Sara: "Não fui eu." Téo: "Não fui eu." Só **uma** fala é falsa. Quem foi?

**Resolução.** Falas falsas em cada hipótese:

| Se foi | Nina | Rui | Sara | Téo | Falsas |
|---|---|---|---|---|---|
| Nina | F | F | V | V | 2 |
| **Rui** | V | F | V | V | **1** |
| Sara | F | V | F | V | 2 |
| Téo | F | F | V | F | 3 |

**Resposta:** Rui.

## 4. Sempre ou nunca
**Enunciado.** Cada um sempre diz a verdade ou sempre mente. Ana: "Beto mente." Beto: "Nós dois somos do mesmo tipo." Quem diz a verdade?

**Resolução.** Se Ana mente, Beto diz a verdade, e os dois são de tipos diferentes. Mas ele diz que são iguais: contradição. Então Ana diz a verdade, e Beto mente. A fala dele é falsa, como deve ser.

**Resposta:** Ana.

## 5. A senha
**Enunciado.** Uma senha tem três algarismos, com soma 12. O do meio é 3. O primeiro é o dobro do último. Qual é?

**Resolução.** Primeiro + último = 9. Se o último é *c*, 2c + c = 9, e c = 3.

**Resposta:** 633.

## 6. A idade
**Enunciado.** Em 2027, depois do aniversário, a idade de Rosa será igual à soma dos algarismos do ano em que ela nasceu. Rosa é maior de idade. Em que ano nasceu?

**Resolução.** 2027 − ano = soma dos algarismos. Nos anos 2000, só 2017 serve: soma 10, idade 10. Rosa é adulta, então não é esse. Nos anos 1900, a soma máxima é 28, em 1999. E 2027 − 1999 = 28.

**Resposta:** 1999.

## 7. Negar o "se"
**Enunciado.** Negue: "Se chove, a feira fecha."

**Resposta:** "Chove, e a feira não fecha." A frase "Se não chove, a feira não fecha" parece a negação, mas as duas podem ser verdadeiras ao mesmo tempo.

## 8. Negar o "todos"
**Enunciado.** Negue: "Todos os testes passaram."

**Resposta:** "Pelo menos um teste não passou." E não "nenhum teste passou", que é forte demais.

## 9. A frase igual
**Enunciado.** Qual equivale a "Se o alarme toca, a porta está aberta"? (a) Se a porta está aberta, o alarme toca. (b) Se a porta não está aberta, o alarme não toca. (c) Se o alarme não toca, a porta não está aberta.

**Resposta:** a (b). Troca-se a ordem e negam-se as duas partes. A (a) só troca, e a (c) só nega.

## 10. Juntar duas pistas
**Enunciado.** "O servidor caiu ou a rede caiu." "A rede não caiu ou o alerta tocou." O que se conclui com certeza?

**Resolução.** Se a rede caiu, a segunda frase obriga o alerta a ter tocado. Se não caiu, a primeira obriga o servidor a ter caído.

**Resposta:** o servidor caiu **ou** o alerta tocou.

## 11. Café e chá
**Enunciado.** Em 30 pessoas, 18 tomam café, 15 tomam chá e 6 não tomam nenhum. Quantas tomam os dois?

**Resolução.** Pelo menos um: 30 − 6 = 24. Os dois: 18 + 15 − 24 = 9.

**Resposta:** 9.

## 12. As sequências
**Enunciado.** Qual é o próximo? (a) 3, 6, 12, 24. (b) 2, 3, 5, 8, 12. (c) 1, 10, 2, 20, 3.

**Resposta:** (a) 48, sempre o dobro. (b) 17, porque as diferenças são 1, 2, 3, 4 e 5. (c) 30: são duas sequências alternadas.

## 13. As meias
**Enunciado.** Numa gaveta escura há meias soltas de 4 cores, muitas de cada. Quantas é preciso tirar para garantir um par da mesma cor?

**Resolução.** No pior caso, as 4 primeiras são de cores diferentes. A quinta repete uma delas.

**Resposta:** 5.

## 14. Some o que se repete
**Enunciado.** Descubra a regra nas duas primeiras linhas e complete a terceira.

| | Figura 1 | Figura 2 | Figura 3 |
|---|---|---|---|
| Linha 1 | ■ □ ■ | □ □ ■ | ■ □ □ |
| Linha 2 | ■ ■ □ | □ ■ ■ | ■ □ ■ |
| Linha 3 | □ ■ ■ | ■ ■ ■ | ? |

**Resolução.** O quadrado cheio nas duas figuras some. O que está cheio em só uma fica.

**Resposta:** ■ □ □. *Para leitor de tela: cheio, vazio, vazio.*

## 15. O que gira
**Enunciado.** Uma seta aponta para cima, direita, baixo… Ao lado, um círculo aparece cheio, vazio, cheio… Como é a figura número 7?

**Resolução.** A seta se repete a cada 4: a sétima é igual à terceira. O círculo é cheio nas posições ímpares.

**Resposta:** seta para baixo e círculo cheio.

## 16. O que anda
**Enunciado.** Um tabuleiro circular tem 8 casas, de 0 a 7. Duas fichas saem da casa 0. A cada passo, a azul avança 1 casa, e a verde volta 3. Quando e onde se encontram pela primeira vez?

**Resolução.** Passo 1: azul na 1, verde na 5. Passo 2: azul na 2, verde na 2.

**Resposta:** no segundo passo, na casa 2.

## 17. Pessoas e textos
**Enunciado.** Quatro pessoas revisam 4 textos em 20 minutos. Quanto tempo 10 pessoas levam para revisar 10 textos, no mesmo ritmo?

**Resolução.** Cada pessoa revisa 1 texto em 20 minutos.

**Resposta:** 20 minutos, e não 50.

## 18. A moeda mais pesada
**Enunciado.** Há 8 moedas iguais, mas uma pesa mais. Com uma balança de dois pratos, quantas pesagens bastam sempre?

**Resolução.** Pese 3 contra 3. Se um lado desce, a moeda está nele: pese 1 contra 1, e, se empatar, é a terceira. Se as 3 e 3 empatam, pese as 2 que sobraram.

**Resposta:** 2 pesagens.
