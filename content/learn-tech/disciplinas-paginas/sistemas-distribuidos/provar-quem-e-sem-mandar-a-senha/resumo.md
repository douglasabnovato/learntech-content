# Provar quem é sem mandar a senha

Ana trabalha em oito bibliotecas. Terá oito senhas? E cada servidor vai guardar a senha dela? Há um jeito em que ela digita a senha **uma** vez, no próprio computador, e ela nunca passa pela rede. Quem garante é um terceiro, em quem todos confiam.

**Antes de começar:** segredo, assinatura e canal protegido, em [Redes, capítulo 7](/disciplinas/redes-de-computadores/combinar-um-segredo-em-voz-alta).

## A ideia central: três perguntas em cada pedido
1. **Quem é?** Autenticação.
2. **Pode?** Autorização.
3. **O pedido chegou inteiro, e só agora?** Integridade e novidade.

Num computador só, o sistema operacional responde às três. Entre vários, o pedido chega de uma rede em que qualquer um escreve. Quem recebe deve conferir **em cada pedido**. "Veio de dentro da nossa rede" não é resposta.

A terceira pergunta tem uma parte que se esquece. Uma mensagem verdadeira, gravada e mandada **de novo** amanhã, continua inteira e assinada. É a **repetição**.

## Por que um terceiro
Se cada par combina uma chave, 40 participantes precisam de `40*39/2`, ou seja, 780 chaves. Quando entra mais um, são 40 novas. Com um **porteiro** em quem todos confiam (o nome técnico é **centro de distribuição de chaves**, KDC), cada um tem uma chave só, com ele: 40.

O preço: o porteiro sabe tudo e, se parar, ninguém entra. Ele fica numa máquina só dele, com cópia reserva.

## Exemplo completo: o bilhete
Ana quer usar o serviço **acervo**. O porteiro tem uma chave com Ana e outra com o acervo. O nosso programa faz o caminho:

1. Ana pede ao porteiro: "sou Ana, quero o acervo", com um número sorteado.
2. O porteiro cria uma chave **nova**, só para esta conversa, e devolve duas coisas:
   - a chave nova e o número sorteado, fechados com a chave **de Ana**;
   - o **bilhete**: a chave nova, o nome "Ana" e a validade, fechados com a chave **do acervo**.
3. Ana abre a parte dela. O número sorteado confere: a resposta é de agora. Mandar um número e cobrar que ele volte é o **desafio-resposta**. O bilhete ela não consegue abrir, nem mudar.
4. Ana manda ao acervo o bilhete e uma **prova**: seu nome, a hora e um número sorteado novo, fechados com a chave nova.
5. O acervo abre o bilhete, acha a chave nova e abre a prova com ela. Só Ana, ou o próprio porteiro, chegaria até aqui.
6. O acervo anota o **número** da prova. Se ele voltar, é repetição.

O que o serviço respondeu, em seis tentativas:

```text
Ana, com bilhete e prova -> entra, Ana
a mesma prova, de novo -> recusado: prova repetida
a mesma prova, com um espaço no fim -> recusado: prova repetida
Beto, com o bilhete copiado -> recusado: não abre
Ana, com prova de 2 minutos atrás -> recusado: prova velha ou de outro
Ana, 400 segundos depois -> recusado: bilhete vencido
```

**Compare o conteúdo, e não o texto recebido.** A primeira versão deste programa guardava o texto da prova. Um espaço a mais no fim, que o leitor de base64 ignora, e a repetida **entrava**. Agora ele guarda o número que está lá dentro. E esquece as provas velhas, que a hora já recusa.

O bilhete do exemplo vale 300 segundos, e a prova, 60. A senha não viajou. O acervo nunca a viu.

É a ideia do [Kerberos](https://www.rfc-editor.org/rfc/rfc4120.txt), usado em redes de empresas. Nele, o bilhete chama-se **tíquete**, e o primeiro (o **TGT**) serve para pedir os outros: Ana digita a senha uma vez e trabalha o dia inteiro. E o serviço também pode provar quem é.

**O programa é para estudar.** Num sistema de verdade, use o que já existe.

**O relógio virou parte da segurança.** Se o do acervo estiver 10 minutos errado, ninguém entra. O texto do Kerberos fala em 5 minutos de folga, e pede que o acerto do relógio também seja protegido. Volte ao [capítulo 5](/disciplinas/sistemas-distribuidos/que-horas-sao-depende).

A [demonstração](/laboratorio/provar-quem-e-sem-mandar-a-senha) segue o bilhete de Ana, repete a prova e tenta entrar com o bilhete copiado.

## Quem pode o quê
Uma tabela inventada: pessoas nas linhas, coisas nas colunas.

| \ | catálogo | multas |
|---|---|---|
| **Ana** | ler, gravar | ler, gravar |
| **Beto** | ler | |
| **Caio** | ler | ler |

Ela é grande e quase vazia, e por isso se guarda cortada:

- **por coluna**, junto da coisa: "multas: Ana lê e grava, Caio lê". É a **lista de acesso**. Tirar alguém é fácil. Saber tudo o que Caio pode dá trabalho.
- **por linha**, com a pessoa: "Caio: ler catálogo, ler multas". É a **credencial** (ou **capacidade**). Ela precisa ser impossível de falsificar: assinada por quem a emite, ou guardada onde a pessoa não a altera. O serviço confere sem procurar em lista nenhuma. **Tirar** é que é difícil: ela já está na mão dele. Por isso tem validade curta.

Com muita gente, use **papéis**: "atendente" pode isto; Beto é atendente. Os papéis estão, com exemplo, em [A porta, o crachá e a senha](/disciplinas/seguranca-da-informacao/a-porta-o-cracha-e-a-senha).

**Passar adiante.** Ana quer que o serviço de impressão leia **uma** lista por ela. Dar a senha seria dar tudo. Ela dá uma credencial menor: só ler, só esta lista, por dez minutos.

## Falar com um grupo
Oito cópias do catálogo dividem uma chave. Uma saiu do grupo: troque a chave, ou ela continua ouvindo.

E se uma das cópias foi **invadida** e mente? Pergunte a mais de uma. Com 4 cópias e no máximo 1 mentirosa, espere 2 respostas **iguais**: uma delas é honesta. Isso supõe que as honestas respondam o mesmo: uma cópia atrasada também diverge. O caso mais difícil, em que as cópias precisam combinar algo entre si, está no [capítulo 4](/disciplinas/sistemas-distribuidos/quem-manda-quando-o-chefe-some).

## Passo a passo: um serviço novo na rede
1. Liste quem chama e o que cada um precisa. Comece com **nada** permitido.
2. Canal protegido em tudo, também entre servidores.
3. Autentique por um serviço pronto. Não crie outra tabela de senhas.
4. Confira a permissão **no serviço**, e não só na tela.
5. Toda credencial tem validade, e há como cancelar.
6. Pedido que muda algo leva um número único, contra a repetição.
7. Registre quem fez o quê, sem gravar chave nem senha no registro.
8. Teste com a credencial de outro, a vencida e a repetida.

**O que não foi executado:** o Kerberos. O programa daqui é uma miniatura para estudo.

## Para fazer hoje
Ache uma credencial do seu projeto. Ela vence? Você saberia cancelá-la agora?
