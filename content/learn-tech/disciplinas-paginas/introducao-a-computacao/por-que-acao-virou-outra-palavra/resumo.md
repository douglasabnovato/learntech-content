# Por que "ação" virou "aÃ§Ã£o"

Você já viu isto num e-mail: "InformaÃ§Ãµes sobre a sua inscriÃ§Ã£o". Não foi vírus nem defeito da impressora. Alguém guardou certo e alguém leu com a tabela errada. Dá para fazer a conta de volta, letra por letra.

**Antes de começar:** números em binário, em [O mesmo número, com outra roupa](/disciplinas/logica-computacional/o-mesmo-numero-com-outra-roupa).

## A ideia central: o arquivo não tem letras
Um arquivo só tem **bytes**, números de 0 a 255. A letra existe na cabeça de quem lê, com uma tabela combinada. São dois combinados:

1. cada caractere tem um **número** (Unicode): A é 65, ã é 227, 😀 é 128.512;
2. esse número vira bytes de um **jeito** (UTF-8, por exemplo).

Em UTF-8, o que é comum em inglês ocupa pouco, e o resto ocupa mais: [de 1 a 4 bytes](https://www.rfc-editor.org/rfc/rfc3629.html).

| Caractere | Número | Bytes |
|---|---|---|
| A | 65 | `41` |
| ã | 227 | `C3 A3` |
| € | 8364 | `E2 82 AC` |
| 😀 | 128512 | `F0 9F 98 80` |

## Exemplo completo: "ação"
Quatro letras, **seis** bytes:

```text
a    ç      ã      o
61   C3 A7  C3 A3  6F
```

Agora alguém abre com uma tabela antiga, a Latin-1, em que **cada byte é uma letra**. O C3 é "Ã", o A7 é "§", o A3 é "£". Resultado: `aÃ§Ã£o`.

Nada se perdeu. É a mesma sequência, lida errada. Por isso dá para desfazer: volte aos bytes e leia com a tabela certa.

O estrago vem depois. Alguém vê o texto torto e **salva**. Agora os bytes são os de "Ã" e "§", e cada nova volta piora.

## O losango com interrogação
O contrário também acontece. O arquivo está em Latin-1, e o programa espera UTF-8. O byte E3 sozinho não forma nada válido, e aparece "�". Aqui há perigo: se o programa **salvar**, a letra original some de vez.

A [demonstração](/laboratorio/por-que-acao-virou-outra-palavra) mostra os bytes, a leitura errada e o que se perde ao salvar.

## Quantas letras tem?
Depende de quem conta. Para "ação": 4 caracteres, 6 bytes. Para 😀, o JavaScript responde **2**, porque guarda por dentro de outro jeito.

Um campo "no máximo 20" precisa dizer 20 **o quê**. Cortar no byte 20 pode partir um "ã" ao meio.

## Passo a passo: texto torto
1. **Não salve.** Guarde uma cópia.
2. Apareceu "Ã" seguido de símbolo? São bytes UTF-8 lidos como Latin-1.
3. Apareceu "�"? O contrário, ou já se perdeu.
4. Abra de novo, dizendo a tabela certa.
5. Ache **onde** virou: arquivo, banco, página ou e-mail.
6. Conserte ali. E use UTF-8 em tudo.

## Para fazer hoje
Salve "ação" num arquivo. Abra o arquivo escolhendo outra codificação. Volte sem salvar.
