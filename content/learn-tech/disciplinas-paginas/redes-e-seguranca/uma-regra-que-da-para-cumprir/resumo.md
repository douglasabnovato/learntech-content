# Uma regra que dá para cumprir

O trabalho pedia um pedaço de política de segurança para uma empresa que faz sistemas para a web. O texto da época dizia coisas como "garantir a integridade das informações". Quem discorda? E quem sabe o que fazer na segunda-feira por causa disso?

Este capítulo transforma frases assim em regras que alguém cumpre e outra pessoa **confere**.

**Antes de começar:** os capítulos [1](/disciplinas/redes-e-seguranca/o-caminho-de-um-pacote) e [2](/disciplinas/redes-e-seguranca/a-senha-que-ninguem-lembra-e-a-copia-que-ninguem-testou) ajudam, mas não são obrigatórios.

## A ideia central: quem, o quê, quando e como se vê
Proteger informação é cuidar de três coisas:

| \ | Quer dizer | Quebra quando |
|---|---|---|
| **Sigilo** | só vê quem deve | a planilha de salários vaza |
| **Integridade** | só muda quem deve, do jeito certo | alguém altera um preço |
| **Disponibilidade** | está lá quando se precisa | o site cai na promoção |

Elas dizem o **porquê**. Uma regra boa diz o resto. Teste com quatro perguntas:

> **Quem** faz **o quê**, **quando**, e **como se vê** que foi feito?

## Exemplo completo: de frase bonita a regra
**1. A frase.** "As alterações nos sistemas devem ser controladas."

**2. As quatro perguntas.** Quem? Não diz. O quê? "Controlar" pode ser tudo. Quando? Não diz. Como se vê? Não dá.

**3. A regra:**

> Nenhuma mudança vai ao ar sem a revisão de outra pessoa e os testes passando. Quem revisa registra o ok no pedido de mudança.

**4. Como se vê.** Abra os últimos dez pedidos. Todos têm o ok de alguém que não é quem escreveu? Dá para responder em cinco minutos.

**5. E a exceção?** Às três da manhã, com o site fora do ar, não há quem revise. Se a regra não previr isso, ela será quebrada e, depois, ignorada. Complete:

> Numa emergência, uma pessoa pode publicar sozinha. A revisão acontece no dia útil seguinte.

## Seis regras para uma equipe pequena
| Regra | Como se vê |
|---|---|
| Todo dado que chega de fora é conferido **no servidor** | teste com campo vazio, grande demais e com símbolos |
| Senha e chave não ficam no código | busca automática a cada envio |
| Teste usa dados inventados, e não cópia dos clientes | olhar o banco de teste |
| Só quem precisa acessa a produção; a lista é revista a cada três meses | a lista, com data |
| Quem sai da equipe perde os acessos no mesmo dia | lista de saída preenchida |
| Tudo o que muda dado importante deixa registro | abrir o registro e achar a última mudança |

A primeira tem uma armadilha. O trabalho da época dizia para conferir **antes** de mandar ao servidor, para poupar pedidos. Isso é bom para a pessoa, que vê o erro na hora. Mas não protege: dá para mandar o pedido sem passar pela página. **Confira nos dois lados.**

## O registro que denuncia
Um registro diz quem fez, o quê e quando. E se alguém altera o próprio registro?

Uma ideia é **selar** cada linha com uma conta que usa uma chave secreta e o selo da linha anterior:

| Linha | Texto | Selo depende de |
|---|---|---|
| 1 | ana mudou o preço de 10 para 12 | chave, texto 1 |
| 2 | bruno removeu o cupom | chave, texto 2 e selo 1 |
| 3 | carla publicou a versão 8 | chave, texto 3 e selo 2 |

Se alguém trocar um texto, o selo daquela linha não fecha mais. Se apagar uma linha do meio, a seguinte acusa.

Os limites: quem tem a chave refaz tudo, e **apagar o fim** não é percebido, porque o que sobra está certo. Por isso o registro também vai para outro lugar, com outro acesso.

**O que não entra no registro:** senha, código de acesso, número de cartão e dados pessoais que não fazem falta.

## Quando dá errado
Escreva antes, com calma, em meia página:

1. **Quem avisar,** com telefone.
2. **Conter:** trocar a chave, tirar do ar, desligar um acesso. Não apague nada: vai fazer falta para entender.
3. **Voltar:** de qual cópia, e quem confere.
4. **Contar.** No Brasil, se o incidente pode causar risco ou dano relevante às pessoas, a empresa avisa a ANPD e quem foi afetado. O prazo geral é de **três dias úteis**, contados de quando a empresa fica sabendo.
5. **Aprender:** o que falhou no processo. Procurar culpado faz a próxima pessoa esconder.

## Passo a passo
1. Liste o que a equipe guarda e o que aconteceria se vazasse, mudasse ou sumisse.
2. Escolha os três piores casos.
3. Escreva **uma** regra para cada, com as quatro perguntas.
4. Preveja a exceção.
5. Mostre a quem vai cumprir. Se disserem "não dá", mude a regra.
6. Marque a data de conferir.

## Um modelo preenchido: Ateliê Pixel
A empresa é inventada. Copie a forma, e não as regras.

**Para quem:** as seis pessoas da equipe e quem presta serviço. **Vale desde:** 1º de março. **Próxima revisão:** 1º de setembro.

### O que guardamos
| O quê | Se vazar, mudar ou sumir |
|---|---|
| Cadastro dos clientes das lojas | dano às pessoas e aviso à ANPD |
| Código dos sites | atraso; dá para refazer pelo Git |
| Pedidos das lojas | prejuízo direto do cliente |

### Regras
1. **Mudança no ar.** Outra pessoa revisa, e os testes passam. *Como se vê:* o ok no pedido de mudança. *Exceção:* emergência, com revisão no dia útil seguinte.
2. **Dados de fora.** O servidor confere tudo o que chega. *Como se vê:* cada formulário tem teste com campo vazio, grande demais e com símbolos.
3. **Chaves.** Ficam no cofre, nunca no código. *Como se vê:* a busca automática a cada envio. *Se escapar:* troca-se a chave no mesmo dia. Apagar do código não basta.
4. **Dados de teste.** São inventados. *Como se vê:* o arquivo que os cria está no projeto.
5. **Acessos.** A lista é revista a cada três meses. Quem sai perde tudo no mesmo dia. *Como se vê:* a lista tem data e nome de quem reviu.
6. **Cópias.** Pedidos, de hora em hora; o resto, todo dia. *Como se vê:* uma recuperação por mês, anotada.

### Se algo der errado
Avise a pessoa de plantão antes de tentar consertar. Não apague nada. Ela decide conter, voltar e contar.
Ninguém é punido por avisar.

## Para fazer hoje
Pegue uma regra do seu trabalho e faça as quatro perguntas. Reescreva a que não souber responder "como se vê?".
