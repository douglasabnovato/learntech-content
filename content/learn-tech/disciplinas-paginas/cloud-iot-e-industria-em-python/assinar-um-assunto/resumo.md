# Assinar um assunto

O sensor da câmara mandava a temperatura para o celular do Ravi. Depois, a Dona Celeste quis no dela. Depois, a contadora pediu o histórico. O Ravi abriu o programa da placa pela terceira vez na semana para acrescentar um endereço.

— Quando a câmara tiver dez interessados — disse ele —, vou passar a vida subindo em escada para mexer na placa.

A solução foi a placa parar de saber quem escuta.

**Para quem é.** Para quem vai ligar vários aparelhos e vários programas sem amarrar um no outro. **Para ir mais fundo:** [Deixe recado](/disciplinas/sistemas-distribuidos/deixe-recado), sobre filas, ordem e avisos a um grupo.

## A ideia central: publicar num assunto, e não para alguém
No **MQTT**, os aparelhos não falam entre si. Todos falam com um programa no meio, o **intermediário** (*broker*). Quem tem notícia **publica** num assunto. Quem quer notícia **assina** o assunto. A placa da câmara não sabe quantos escutam, e não precisa saber.

O assunto é um endereço com barras, do geral para o específico: `queijaria/camara1/temperatura`. Quem assina pode usar dois curingas: `+` vale por **um** nível, e `#`, só no fim, por **todos os que vierem depois**.

O protocolo foi feito para [aparelhos pequenos e redes apertadas](https://docs.oasis-open.org/mqtt/mqtt/v3.1.1/os/mqtt-v3.1.1-os.html). Este capítulo segue a versão 3.1.1; há também a 5. Ele oferece três garantias de entrega, e a palavra "qualidade" engana: mais alta não é melhor, é mais cara.

| Nível | Promessa | Serve para |
|---|---|---|
| **0** | no máximo uma vez: pode se perder | temperatura a cada minuto; a próxima já vem |
| **1** | pelo menos uma vez: pode se repetir | "a porta abriu" |
| **2** | exatamente uma vez | "some 1 ao total de caixas" |

A promessa vale entre **cada aparelho e o intermediário**, e não de ponta a ponta. Se a placa publica no nível 2 e o celular assina no nível 0, a segunda metade do caminho pode perder.

## Exemplo completo: um intermediário de brinquedo
Ele faz três coisas: compara assuntos com curingas, entrega e guarda a última mensagem de quem pediu para **reter**.

```js
const combina = (filtro, assunto) => {
  const f = filtro.split('/'), a = assunto.split('/');
  for (let i = 0; i < f.length; i++) {
    if (f[i] === '#') return true;
    if (a[i] === undefined || (f[i] !== '+' && f[i] !== a[i])) return false;
  }
  return f.length === a.length;
};
class Intermediario {
  assinaturas = []; retidas = new Map();
  assinar(quem, filtro) {
    this.assinaturas.push({ quem, filtro });
    for (const [assunto, m] of this.retidas) if (combina(filtro, assunto)) console.log(`${quem} <- ${assunto}: ${m} (retida)`);
  }
  publicar(assunto, m, reter = false) {
    if (reter) this.retidas.set(assunto, m);
    for (const s of this.assinaturas) if (combina(s.filtro, assunto)) console.log(`${s.quem} <- ${assunto}: ${m}`);
  }
}
const meio = new Intermediario();
meio.assinar('Celeste', 'queijaria/+/alerta');
meio.assinar('contadora', 'queijaria/#');
meio.publicar('queijaria/camara1/temperatura', 11.2, true);
meio.publicar('queijaria/camara1/alerta', 'porta aberta');
meio.assinar('Ravi', 'queijaria/camara1/temperatura');
```
```tela
contadora <- queijaria/camara1/temperatura: 11.2
Celeste <- queijaria/camara1/alerta: porta aberta
contadora <- queijaria/camara1/alerta: porta aberta
Ravi <- queijaria/camara1/temperatura: 11.2 (retida)
```

O intermediário de verdade também recusa filtros malformados e esconde os assuntos que começam com `$`. O Ravi chegou depois da medida e recebeu na hora o último valor, porque ele estava **retido**. Sem isso, a tela dele ficaria vazia até a próxima leitura. Retenha **estado** ("a porta está aberta"). Não retenha **ordem** ("abra a porta"): quem se conectasse amanhã abriria a porta outra vez.

### A repetida
No nível 1, se a confirmação se perde, a mensagem vai de novo quando a conexão volta. Isso só vale se a placa pediu ao intermediário para guardar a sessão. Quem recebe precisa aguentar.

```js
const entregar = (confirmacoesPerdidas) => {
  const chegaram = [];
  for (let tentativa = 0; tentativa <= confirmacoesPerdidas; tentativa++) chegaram.push({ id: 7, texto: 'mais uma caixa' });
  return chegaram;
};
const chegaram = entregar(2);
console.log('somando cada uma:', chegaram.length, 'caixas');
console.log('olhando o número:', new Set(chegaram.map((m) => m.id)).size, 'caixa');
```
```tela
somando cada uma: 3 caixas
olhando o número: 1 caixa
```

Esse número é **nosso**, escrito dentro da mensagem por quem a criou. O MQTT também numera os pacotes, mas reaproveita os números depois da confirmação: não serve para isso.

Há outra saída, melhor quando dá: mandar o **total**, e não o acréscimo. "Há 41 caixas" pode chegar três vezes sem estragar nada.

### O testamento
E se a placa morrer? Ao se conectar, ela deixa com o intermediário uma mensagem para publicar **se a conexão cair sem despedida**. Chama-se *Will*, testamento. A placa publica `queijaria/camara1/estado: ligada`, retida, e deixa no testamento o mesmo assunto com `sumiu`, **também retido**. Sem isso, quem abrir a tela depois ainda verá "ligada". O aviso não é na hora: o intermediário espera uma vez e meia o intervalo combinado de sinal de vida (*keep alive*). Assim, o silêncio vira notícia.

### Como fica em Python

> O bloco abaixo **não foi executado aqui**. Ele usa a biblioteca Paho, na versão 2, que precisa ser instalada. O endereço, o usuário e a variável com a senha são inventados.

```python
import os
import paho.mqtt.client as mqtt

def ao_conectar(cliente, dados, opcoes, codigo, propriedades):
    if codigo.is_failure:
        print("não conectou:", codigo)
        return
    cliente.subscribe("queijaria/+/alerta", qos=1)

def ao_receber(cliente, dados, mensagem):
    print(mensagem.topic, mensagem.payload.decode())

cliente = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2)
cliente.username_pw_set("painel", os.environ["SENHA_MQTT"])
cliente.tls_set()                       # conversa cifrada
cliente.on_connect = ao_conectar
cliente.on_message = ao_receber
cliente.connect("mqtt.example.com", 8883)
cliente.loop_forever()
```

A assinatura fica dentro de `ao_conectar` de propósito: se a rede cair e voltar, ela é refeita.

## Passo a passo: ligar aparelhos por assuntos
1. Escreva a árvore de assuntos: lugar, coisa, medida.
2. Separe três ramos: medida, estado e ordem.
3. Escolha o nível de cada um pela pergunta: e se perder? E se repetir?
4. Retenha estado; nunca retenha ordem.
5. Configure o testamento de cada placa.
6. Exija senha e conversa cifrada, e dê a cada aparelho só os assuntos dele.

## Para fazer hoje
- [ ] Escreva a árvore de assuntos da sua casa, com três cômodos e duas medidas em cada um.
