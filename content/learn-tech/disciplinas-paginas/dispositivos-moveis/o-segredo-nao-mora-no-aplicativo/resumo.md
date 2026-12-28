# O segredo não mora no aplicativo

O Téo pôs no app a chave do serviço de mapas. Estava "escondida" num arquivo do projeto. Um rapaz do grupo baixou o app, abriu o pacote com uma ferramenta gratuita e procurou por "chave". Achou em dois minutos. No fim do mês, a conta do mapa veio de um uso que ninguém do grupo fez.

**Para quem é.** Quem vai fazer o app falar com um servidor ou guardar algo de alguém. **Para ir mais fundo:** as defesas do lado do servidor, em [Desenvolvimento de Software Seguro](/disciplinas/desenvolvimento-de-software-seguro); o que é cifrar e assinar, em [O cadeado e a assinatura](/disciplinas/seguranca-da-informacao/o-cadeado-e-a-assinatura).

## A ideia central: o app está na mão de qualquer um
Um programa no servidor fica na sua casa. Um app instalado fica na casa **dos outros**. Quem o tem pode abrir, ler e mudar. Daí:

- O que vai **dentro** do app é público, mesmo embaralhado.
- O que o app **confere** pode ser pulado. Quem decide é o servidor.
- O que o app **guarda** deve ser pouco, e no lugar certo.

O [manual de segurança do React Native](https://reactnative.dev/docs/security) é direto: nunca guarde chaves sensíveis no código do app, porque o que está ali pode ser lido por quem abrir o pacote. Arquivos de variáveis de ambiente não mudam isso: o valor vai junto no pacote.

## Exemplo completo: achar o segredo antes do vizinho
Esta busca imita o que o rapaz fez. As chaves são inventadas:

```js
const pacote = {
  'config.js': 'const mapa = "chave_mapa_7Qx2mPz9LrT4vWb8"; const tema = "escuro";',
  'rede.js': 'fetch("http://passaros.example/anotacoes")',
  'tela.js': 'const titulo = "Nenhuma chave aqui, só a palavra";',
  'dados.js': 'fetch("https://passaros.example/anotacoes", { headers })',
};
const regras = [
  ['segredo no código', /["'][\w-]*(chave|key|token|senha)[\w-]*_[A-Za-z0-9]{12,}["']/i],
  ['conversa sem HTTPS', /["']http:\/\/(?!localhost)/],
];
for (const [arquivo, texto] of Object.entries(pacote))
  for (const [nome, regra] of regras)
    if (regra.test(texto)) console.log(`${arquivo}: ${nome}`);
```
```tela
config.js: segredo no código
rede.js: conversa sem HTTPS
```

A busca não acha tudo. Ela mostra que procurar é fácil, e que o embaralhado só atrasa.

**A saída:** o app pede ao **seu** servidor, e o servidor, com a chave, pede ao serviço de mapas. Peça a sessão e limite os pedidos de cada pessoa. Senão, um estranho usa a chave através do seu servidor. Quando o serviço exige uma chave no app, use uma própria para isso, **limitada** ao seu aplicativo e com teto de uso. E se uma chave já saiu, apagar do código não basta: **troque-a**.

## O que o app precisa guardar
| Dado | Onde | Por quê |
|---|---|---|
| senha da pessoa | **em lugar nenhum** | peça, troque por um código de sessão e esqueça |
| código de sessão | cofre do sistema | quem o tem entra como a pessoa |
| anotações | banco do app | são dados, e não chaves |
| tema escuro | chave e valor | não é segredo |

O `AsyncStorage` **não é cifrado**. O manual o recomenda para o que não é sensível, e nunca para códigos de sessão.

O cofre tem nome em cada sistema: *Keychain* no iPhone, *Keystore* no Android. No Android, as chaves guardadas ali [podem ser usadas, mas não exportadas](https://developer.android.com/privacy-and-security/keystore). O [SecureStore, do Expo](https://docs.expo.dev/versions/latest/sdk/securestore/), usa os dois por baixo.

Um detalhe que pega: no iPhone, o que está no cofre pode **continuar lá** depois de desinstalar. No Android, não. Ao abrir pela primeira vez, confira se há uma sessão velha.

O código de sessão deve ter **prazo** e poder ser cancelado no servidor. Assim, o celular perdido não vale para sempre.

## A conversa com o servidor
Sem HTTPS, quem está na mesma rede pode ler e mudar o que passa. O Wi-Fi do quiosque é uma rede de estranhos.

Os sistemas já ajudam. A partir do [Android 9](https://developer.android.com/privacy-and-security/security-config), a conversa sem proteção vem desligada para os apps feitos para essa versão ou mais nova. O iPhone também [exige HTTPS](https://reactnative.dev/docs/network) por padrão. Quando o teste falha por causa disso, a tentação é desligar a proteção **para tudo**. Abra exceção só para o endereço de teste, e só na versão de teste.

HTTPS protege o **caminho**. Não protege o que já chegou, nem diz se o pedido é honesto.

## Quem decide é o servidor
```js
const anotacoes = new Map([['g1', { dona: 'iara', ave: 'garça' }]]);
const sessoes = new Map([['s-77', { pessoa: 'bete', vence: 200 }]]);
function apagar({ sessao, id }, agora) {
  const s = sessoes.get(sessao);
  if (!s || s.vence <= agora) return 401;
  const a = anotacoes.get(id);
  if (!a || a.dona !== s.pessoa) return 404;
  anotacoes.delete(id);
  return 204;
}
console.log('Bete apaga a da Iara  :', apagar({ sessao: 's-77', id: 'g1', souDona: true }, 100));
console.log('sessão vencida        :', apagar({ sessao: 's-77', id: 'g1' }, 300));
sessoes.set('s-90', { pessoa: 'iara', vence: 200 });
console.log('Iara apaga a dela     :', apagar({ sessao: 's-90', id: 'g1' }, 100));
```
```tela
Bete apaga a da Iara  : 404
sessão vencida        : 401
Iara apaga a dela     : 204
```

O app da Bete nem mostra o botão "apagar" nas anotações dos outros. Mas o pedido pode ser feito sem o app. O `souDona: true` que veio junto foi ignorado: quem é a dona sai da **sessão**, e não do que o pedido afirma.

## Passo a passo: a revisão de uma hora
1. Procure por chaves e senhas no código **e** no pacote pronto.
2. Tire as que achar, e troque-as.
3. Liste o que o app guarda. Mude de lugar pela tabela.
4. Procure `http://`.
5. Para cada regra da tela, ache a mesma regra no servidor.
6. Veja o que vai para os registros.
7. Cancele uma sessão no servidor. O app percebe?

## Para fazer hoje
- [ ] Procure `http://`, `key` e `token` num projeto seu. Anote onde estão, e troque o que não devia estar ali.
