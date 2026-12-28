# Dados, entrada e saída: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. Dinheiro guardado em centavos
O Stripe é um serviço que faz cobranças para lojas na internet. O programa da loja não manda "10,99 dólares". Manda **1099**, em centavos.

O valor vai na menor unidade da moeda, e assim não há parte decimal para arredondar. O iene japonês não tem centavos: 500 ienes vão como 500.

É a ideia da cena "Mostrar não muda o valor": três partes de 33.33 não somam 100. Com inteiros, `10000 / 3` é 3333, e `10000 % 3` diz que sobra 1 centavo. O programa pode decidir quem fica com ele.

A ligação com `/` e `%` é deste capítulo, e não da página do Stripe.

**Fonte:** [Stripe, moedas aceitas](https://docs.stripe.com/currencies)

## 2. O Android põe um valor inicial sozinho
Usar uma variável de C ou C++ antes de guardar algo nela é um erro difícil de achar. O texto do Android 11 conta que ele pode vazar informação ou deixar alguém tomar o controle do programa.

Por isso, a equipe ligou uma proteção: nos programas do sistema, as variáveis criadas dentro das funções já recebem um valor inicial. Mesmo se quem programou esquecer, a caixa não fica com restos.

A proteção é do sistema deles. No seu programa, a regra continua: crie e guarde na mesma linha.

**Fonte:** [Android, reforço do sistema no Android 11](https://android-developers.googleblog.com/2020/06/system-hardening-in-android-11.html)

## 3. O botão do Excel que muda os valores
O Excel tem a opção "Set precision as displayed", ou "usar a precisão que aparece". Ela força cada número da planilha a ter só as casas que aparecem na tela.

A página da Microsoft avisa: o efeito se acumula nas contas, e os dados ficam cada vez menos precisos com o tempo. A recomendação é só usar com a certeza de que as casas exibidas bastam.

No nosso programa, é a diferença entre `printf("%.2f", cada)`, que só mostra, e guardar 33.33 em `cada`, que perde o resto para sempre.

**Fonte:** [Microsoft, definir a precisão do arredondamento](https://support.microsoft.com/en-us/office/set-rounding-precision-e5d707e3-07a8-4df2-810c-218c531eb06a)
