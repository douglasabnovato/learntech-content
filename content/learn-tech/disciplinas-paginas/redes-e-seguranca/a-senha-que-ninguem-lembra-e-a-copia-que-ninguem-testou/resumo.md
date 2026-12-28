# A senha que ninguém lembra e a cópia que ninguém testou

Duas coisas só mostram o defeito no pior dia: a senha repetida, quando um site vaza, e a cópia nunca testada, quando o disco quebra. As duas se arrumam antes, em uma tarde.

**Antes de começar:** um **sistema** bem feito não guarda a sua senha. Ele guarda um resumo dela, que não se desfaz. O passo a passo está em [A Joana D'Arc quebrou o sistema](/disciplinas/linguagem-de-programacao/a-joana-d-arc-quebrou-o-sistema). Aqui é o lado de quem usa.

## A ideia central: o risco é repetir
Um site pequeno é invadido, e a lista de e-mails e senhas vaza. Quem pegou a lista tenta os mesmos pares no seu e-mail, no banco e nas redes. **Se a senha é a mesma, não importa o quanto ela é forte.**

E ninguém decora cem senhas diferentes. A saída é decorar **uma** e deixar um programa guardar as outras.

## Comprida vale mais que complicada
Cada caractere a mais **multiplica** as tentativas. Compare senhas **sorteadas**:

| Senha | Combinações |
|---|---|
| 8 caracteres, com todos os símbolos | 95⁸ ≈ 6,6 quatrilhões |
| 4 palavras de uma lista de 7.776 | 7.776⁴ ≈ 3,7 quatrilhões |
| 5 palavras da mesma lista | 7.776⁵ ≈ 28 quintilhões |
| 20 letras e números, sem os que se confundem (I, l, O, 0 e 1) | 57²⁰ ≈ 1,3 × 10³⁵ |

Cinco palavras sorteadas ganham de oito símbolos difíceis, e dá para decorar. O segredo é **sorteadas**: "eu amo minha cidade natal" tem cinco palavras e é um palpite fácil.

A recomendação atual do NIST, órgão de padrões dos Estados Unidos, para quem faz sistemas:
- pelo menos **15** caracteres quando a senha é a única proteção;
- **não** exigir mistura de maiúscula, número e símbolo;
- **não** obrigar a trocar de tempos em tempos, só quando há sinal de vazamento.

Muita empresa ainda faz o contrário. O resultado é `Verao2026!`, que vira `Outono2026!`.

## Exemplo completo: arrumar as senhas de uma pessoa
**1. Escolha o gerenciador.** Pergunte:

| Pergunta | Por quê |
|---|---|
| Dá para tirar tudo de lá? | para não ficar preso ao programa |
| Funciona no celular e no computador? | senão, a pessoa volta a repetir |
| O que fica só no plano pago? | descobrir depois de guardar cem senhas é tarde |
| Quem faz publica como protege e já foi avaliado? | é a sua chave geral |
| E se eu esquecer a senha principal? | em geral, ninguém recupera |

**2. Crie a principal** com **seis** palavras sorteadas. É a sugestão da EFF, que mantém uma lista feita para sortear com dados comuns. Escreva num papel e guarde em casa, em lugar seguro, até decorar.

**3. Comece pelo e-mail.** Quem entra no seu e-mail pede "esqueci a senha" em todos os outros. Depois, banco e redes.

**4. Troque cada uma** por uma sorteada pelo programa. Aos poucos: as importantes hoje, o resto quando for usar.

**5. Ligue a segunda etapa** no e-mail, no banco e no gerenciador. Aplicativo ou chave física protege mais que SMS, e SMS protege mais que nada. **Guarde os códigos de recuperação** fora do celular.

## A senha que está no ar
O Wi-Fi atravessa a parede. Quem está na calçada recebe o mesmo sinal que você. A senha da rede faz duas coisas: decide quem entra, e **embaralha** o que passa pelo ar.

| No roteador aparece | Use? |
|---|---|
| WPA3 | sim |
| WPA2/WPA3 (misto) | sim, e a senha comprida continua valendo |
| WPA2 com AES | sim, com senha **comprida** |
| WPA, TKIP | não: é um remendo antigo |
| WEP, ou sem senha | nunca |

Por que comprida? No WPA2, quem está por perto pode gravar a entrada de um aparelho seu na rede e testar palpites **em casa**, sem limite e sem você notar. Contra isso, só o tamanho. O [WPA3](https://en.wikipedia.org/wiki/Wi-Fi_Protected_Access) mudou a conversa inicial: cada palpite exige falar com o roteador. Ainda assim, use uma senha boa.

Arrume o roteador uma vez:

1. Troque a senha **do roteador**, a que abre os ajustes. Ela não é a do Wi-Fi, e a de fábrica costuma ser conhecida.
2. Atualize o programa dele.
3. Desligue o **WPS** por número: são só oito algarismos, e dá para adivinhar por partes.
4. Crie uma **rede de visitas**. Ponha nela também a câmera, a lâmpada e a televisão. Se uma delas tiver defeito, não alcança o seu computador.
5. Esconder o nome da rede não protege: os seus aparelhos o dizem quando a procuram.

**E no Wi-Fi do café?** Conte com o cadeado do site e do aplicativo, que protege até o fim do caminho. A senha do café todo mundo tem. Desconfie de rede com nome parecido e de página que pede a senha do seu e-mail para liberar a internet.

Testar a senha de uma rede que não é sua, sem autorização, é invasão.

## A cópia
Cópia de segurança serve para quatro coisas: o disco que quebra, o arquivo apagado sem querer, o roubo e o programa que embaralha tudo e pede dinheiro.

A regra é fácil de lembrar, **3-2-1**:
- **3** cópias, contando a original;
- em **2** tipos de lugar, como um disco e a nuvem;
- **1** delas longe dali.

### Sincronizar não é copiar
Uma pasta sincronizada repete tudo nos outros aparelhos, **inclusive o erro**. Apagou aqui, apaga lá. Uma cópia de verdade guarda **versões** antigas. Alguns serviços de sincronização também guardam, por um tempo. Descubra por quanto.

### Quanto você aceita perder?
Se a cópia roda toda sexta e o disco quebra na quinta, foram seis dias de trabalho. A pergunta para decidir a frequência é essa, e não "qual o melhor programa".

| Cópia | Perda no pior caso |
|---|---|
| uma vez por semana | 7 dias |
| todo dia | 1 dia |
| de hora em hora | 1 hora |

### A cópia que não volta
Uma cópia nunca testada é uma **esperança**. O teste é recuperar um arquivo, abrir e ver se é ele. Marque no calendário, uma vez por mês.

## Passo a passo
1. Liste o que faria falta se sumisse hoje.
2. Diga quanto aceita perder de cada coisa.
3. Monte o 3-2-1.
4. Deixe **automático**: o que depende de lembrar não acontece.
5. Tire o disco externo da tomada depois da cópia. O que está ligado pode ser embaralhado junto.
6. Recupere um arquivo por mês.

## Para fazer hoje
Recupere **um** arquivo da sua cópia. Se não souber como, você já descobriu o que fazer amanhã.
