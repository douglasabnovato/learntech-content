# App móvel, nível seguinte: seis ideias que aparecem no trabalho

**O que é.** Seis assuntos que vêm depois do primeiro aplicativo: segredo, dados, estado, teste, memória e rapidez, cada um com o mínimo para entender e usar.

**Para quem.** Quem já fez uma tela em React Native, ou em React, e quer saber o que estudar depois.

**O que foi lido.** Um questionário de dez questões sobre React Native, lido inteiro. Os temas vêm de lá. As explicações, o código e os exercícios são nossos.

**De qual site é.** Este texto é do [Tools](https://douglasabnovato.github.io/tools), o site de ferramentas do LearnTech, e mora aqui na Biblioteca.

## A ideia central: o app roda no aparelho dos outros
No seu computador, você controla tudo. No celular de outra pessoa, não: a rede cai, a memória é pouca, e qualquer um pode abrir o aplicativo e olhar dentro. As seis ideias respondem a isso.

## Exemplo completo: guardar com segredo
Três coisas parecidas, que não são a mesma:

| Nome | O que faz | Dá para voltar? |
|---|---|---|
| **Base64** | escreve bytes como texto | sim, e sem chave |
| **Resumo** (hash) | tira uma marca do conteúdo | não |
| **Criptografia simétrica** | fecha e abre com a mesma chave | sim, com a chave |

O código abaixo é para o Node, e serve para ver a ideia funcionando:

```js
import { randomBytes, createCipheriv, createDecipheriv } from 'node:crypto';

function fechar(texto, chave) {
  const iv = randomBytes(12);
  const c = createCipheriv('aes-256-gcm', chave, iv);
  const dados = Buffer.concat([c.update(texto, 'utf8'), c.final()]);
  return [iv, c.getAuthTag(), dados].map((b) => b.toString('base64')).join('.');
}

function abrir(pacote, chave) {
  const [iv, marca, dados] = pacote.split('.').map((p) => Buffer.from(p, 'base64'));
  const d = createDecipheriv('aes-256-gcm', chave, iv, { authTagLength: 16 });
  d.setAuthTag(marca);
  return Buffer.concat([d.update(dados), d.final()]).toString('utf8');
}

const chave = randomBytes(32);
console.log(abrir(fechar('a senha do sarau', chave), chave));
```

O `iv` é novo a cada vez, e a marca denuncia qualquer alteração.

**A parte difícil é a chave.** Escrita no código do app, qualquer pessoa a encontra. No celular, use o cofre do sistema. E senha de usuário não se cifra: o servidor guarda um resumo próprio para senhas. A teoria está em [Criptografia e segurança de redes](/biblioteca/criptografia-e-seguranca-de-redes).

## Acesso a dados num lugar só
O padrão **DAO** junta as consultas de cada tabela. A tela pede `livros.listar()` e não conhece SQL. Listar é `SELECT`; incluir é `INSERT`; alterar é `UPDATE`; excluir é `DELETE`. Use sempre parâmetros, e nunca junte texto do usuário ao comando.

## Estado em um só sentido
Tela → ação → redutor → loja → tela. O **redutor** recebe o estado e a ação e devolve um estado **novo**:

```js
function contador(estado = { total: 0 }, acao) {
  if (acao.type === 'somar') return { ...estado, total: estado.total + acao.valor };
  return estado;
}
```

Materiais antigos criam a loja com `createStore`. Hoje, a [documentação do Redux](https://redux.js.org/introduction/why-rtk-is-redux-today) recomenda o Redux Toolkit, com `configureStore`.

## Testar sem a rede
Um **simulado** (mock) responde no lugar do servidor. Ele prova que a sua tela lida com a resposta; não prova que o servidor responde assim. Simule também a falha e a lentidão.

Cuidado ao ler: `expect(soma).toBeGreaterThan(4)` passa com 5 e falha com 4.

## Memória que vaza
Um cronômetro ligado e nunca desligado continua vivo depois que a tela fecha. No React, o efeito devolve a limpeza. O trecho é de dentro de um componente, e `atualizar` é a sua função:

```jsx
useEffect(() => {
  const id = setInterval(atualizar, 1000);
  return () => clearInterval(id);
}, []);
```

## Rapidez
Meça antes de mudar. Depois, procure nesta ordem:

- listas que só desenham o que está visível;
- imagens no tamanho certo e em formato comprimido;
- menos mensagens no console em produção.

O motor Hermes já é o [padrão do React Native](https://reactnative.dev/docs/hermes).

## Exercícios resolvidos
### 1. Alguém guardou a senha como `c2VuaGExMjM=` e disse que está protegida. Está?

<details>
<summary>Resposta do exercício 1</summary>

**Não.** É Base64, e uma linha desfaz:

```js
const aberto = Buffer.from('c2VuaGExMjM=', 'base64').toString('utf8');
```

Dá **"senha123"**. Não precisou de chave nenhuma.

</details>

### 2. Fechei o mesmo texto duas vezes, com a mesma chave. Os pacotes são iguais?

<details>
<summary>Resposta do exercício 2</summary>

**Não**, porque o `iv` é sorteado de novo. É de propósito: se fossem iguais, quem olha saberia que o texto se repetiu. Com esse método, repetir o `iv` com a mesma chave quebra a proteção.

</details>

### 3. Mudei uma letra do pacote e chamei `abrir`. O que acontece?

<details>
<summary>Resposta do exercício 3</summary>

Dá **erro**, e nenhum texto sai. A marca não confere com os dados. Receber um erro é melhor que receber um texto trocado e acreditar nele.

</details>

### 4. O app precisa da chave de um serviço pago. Posso pôr no código e "esconder" com Base64?

<details>
<summary>Resposta do exercício 4</summary>

**Não.** O app vai inteiro para o celular dos outros, e a chave vai junto. Deixe a chave no seu servidor: o app pede a ele, e ele chama o serviço. Se a chave já foi publicada, troque.

</details>

### 5. O que há de errado em `"SELECT * FROM livros WHERE titulo = '" + busca + "'"`?

<details>
<summary>Resposta do exercício 5</summary>

Se alguém digitar `' OR '1'='1`, a condição vale sempre, e a tabela inteira aparece. Com parâmetro, o que a pessoa digita é só um valor:

```js
const consulta = { texto: 'SELECT * FROM livros WHERE titulo = ?', valores: [busca] };
```

</details>

### 6. O estado é `{ total: 5 }`, e chega `{ type: 'somar', valor: 3 }`. Quanto fica? E o estado antigo?

<details>
<summary>Resposta do exercício 6</summary>

O novo tem total **8**. O antigo continua com **5**, porque o redutor cria outro objeto. É assim que a tela percebe a mudança: o objeto é outro.

</details>

### 7. Um redutor pode buscar dados na rede?

<details>
<summary>Resposta do exercício 7</summary>

**Não.** Ele só calcula: com a mesma entrada, dá sempre a mesma saída. Busque fora dele e mande a resposta numa ação. Assim dá para testar sem rede.

</details>

### 8. O teste com o simulado passou. O servidor está certo?

<details>
<summary>Resposta do exercício 8</summary>

**Não se sabe.** O simulado responde o que você escreveu. Se o servidor mudar o nome de um campo, o teste continua verde e o app quebra. Tenha também alguns testes com o servidor de verdade.

</details>

### 9. Uma tela liga um cronômetro de 1 segundo e não desliga. A pessoa abre e fecha a tela 3 vezes. Quantas chamadas acontecem em 10 segundos?

<details>
<summary>Resposta do exercício 9</summary>

Três cronômetros vivos × 10 = **30**, sem nenhuma tela aberta. Com a limpeza, zero. O gasto aparece na bateria antes de aparecer no código.

</details>

### 10. Uma foto de 4000 × 3000 aparece num espaço de 400 × 300. Quanto se desperdiça?

<details>
<summary>Resposta do exercício 10</summary>

São 12 milhões de pontos onde cabem 120 mil: **100 vezes** mais. Aberta na memória, a 4 bytes por ponto, a grande ocupa **48 MB**, e a pequena, 0,48 MB. Numa tela de alta densidade, use o dobro ou o triplo da medida, e não dez vezes.

</details>

## Para fazer hoje
- [ ] Rodei `fechar` e `abrir`, mudei uma letra do pacote e vi o erro.
- [ ] Procurei no meu app um cronômetro sem limpeza.
- [ ] Simulei a rede caindo em uma tela.
