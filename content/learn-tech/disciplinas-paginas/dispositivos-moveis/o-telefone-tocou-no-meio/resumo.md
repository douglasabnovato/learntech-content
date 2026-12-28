# O telefone tocou no meio

A Dona Lina digitou por dez minutos a descrição de uma ave rara. O filho ligou. Ela atendeu, falou, abriu a câmera, voltou. A tela estava vazia. "Ele esqueceu tudo", disse. O Téo jurou que não havia erro de conta. Não havia mesmo. O programa tinha **morrido**, outro igual nasceu no lugar, e ninguém tinha guardado o texto.

**Para quem é.** Quem faz telas em que alguém digita, grava ou espera. **Para ir mais fundo:** o estado e a sua tabela, em [A primeira tela](/disciplinas/dispositivos-moveis/a-primeira-tela); processos, em Sistemas Operacionais.

## A ideia central: o app não decide quando termina
No computador, o programa fica aberto até alguém fechar. No celular, quem manda é o sistema. Ele tira o app da frente para uma ligação, congela para poupar bateria e **encerra** quando falta memória. Muitas vezes, sem avisar no fim.

| Situação | O que está acontecendo | O que fazer |
|---|---|---|
| **ativo** | na frente, a pessoa usa | trabalhar |
| **em segundo plano** | há outro app na frente, ou a tela inicial | guardar o que importa e parar o que gasta |
| **encerrado** | não existe mais | nada: já é tarde |

A linha do meio é a **última chance segura**. Se você deixar para guardar "ao fechar", um dia não vai guardar.

## Exemplo completo: a descrição que sobrevive
O aparelho aqui é de mentira: ele muda de situação e, às vezes, mata o app.

```js
const disco = new Map();                     // fica depois que o app morre
function abrirApp() {
  let digitado = disco.get('digitado') ?? '';   // memória: some com o app
  return {
    digitar(t) { digitado += t; },
    aoMudar(situacao) { if (situacao !== 'active') disco.set('digitado', digitado); },
    enviar(servidor) {
      const texto = digitado;
      if (!servidor(texto)) return 'sem resposta: a cópia fica';
      digitado = ''; disco.delete('digitado');      // só depois de confirmado
      return `enviado: ${texto}`;
    },
    ver: () => digitado || '(vazio)',
  };
}
let app = abrirApp();
app.digitar('peito laranja');
app.aoMudar('background');                   // o telefone tocou
app = abrirApp();                            // o sistema encerrou; a pessoa voltou
console.log('depois da ligação:', app.ver());
app.digitar(', bico curto');
app = abrirApp();                            // morreu sem passar pelo segundo plano
console.log('depois da queda  :', app.ver());
app.digitar(', bico curto');
app.aoMudar('background');
console.log(app.enviar(() => false), '| sobrou:', app.ver());
console.log(app.enviar(() => true), '| sobrou:', abrirApp().ver());
```
```tela
depois da ligação: peito laranja
depois da queda  : peito laranja
sem resposta: a cópia fica | sobrou: peito laranja, bico curto
enviado: peito laranja, bico curto | sobrou: (vazio)
```

Na ligação, nada se perdeu. Na queda, perdeu-se só o que veio **depois** da última gravação. Para diminuir essa perda, grave também enquanto a pessoa digita, com uma pausa curta: alguns instantes depois da última tecla.

No React Native, quem avisa a mudança é o [`AppState`](https://reactnative.dev/docs/appstate):

> **React Native não executado aqui.**

```jsx
useEffect(() => {
  const escuta = AppState.addEventListener('change', (situacao) => {
    if (situacao !== 'active') guardarTexto(texto);
  });
  return () => escuta.remove();
}, [texto]);
```

O `return` importa. O efeito roda de novo a cada mudança do texto. Sem ele, cada letra deixaria mais um ouvinte, e na hora de sair todos gravariam, inclusive os que guardam o texto antigo.

O iPhone tem ainda o *inactive*, um meio-termo durante a troca de aplicativos ou uma ligação que chega. No Android, abrir uma tela temporária do sistema já pode contar como segundo plano. Por isso a pergunta segura é "**não** está ativo?".

## Virar o celular também conta
No Android nativo, girar o aparelho costuma **destruir e recriar** a tela, com outro tamanho. Quem guardou dados só na tela os perde. Há recursos próprios para isso, como o `ViewModel`, que sobrevive ao giro. Ele **não** sobrevive ao encerramento do app: são dois problemas, com duas soluções.

## O que parar em segundo plano
- **Vídeo e animação.** Ninguém está vendo.
- **Pedido repetido ao servidor.** Volte a pedir quando a pessoa voltar.
- **Câmera e microfone.** Outro app pode precisar deles, e a pessoa tem o direito de saber que foram soltos.
- **GPS**, a não ser que a tarefa seja gravar o caminho. Nesse caso, diga isso à pessoa e use o recurso próprio do sistema.

E o que fazer **ao voltar**? Conferir se os dados envelheceram. "Atualizado às 6h10" é honesto. Uma lista velha sem data engana.

## Passo a passo: sobreviver à ligação
1. Para cada tela, pergunte: o que a pessoa perderia agora?
2. Guarde ao sair da frente e, se for texto, durante a digitação.
3. Ao abrir, procure o texto guardado **antes** de mostrar a tela vazia.
4. Apague a cópia quando enviar, e só depois de confirmado.
5. Liste o que roda sozinho. Pare tudo o que não precisa.
6. Teste de propósito: mande o app para trás, encerre pelo sistema, abra.
7. Teste também girando o aparelho.

## Para fazer hoje
- [ ] Escreva uma mensagem pela metade num app, feche-o pelo sistema e abra de novo. Ele lembrou?
