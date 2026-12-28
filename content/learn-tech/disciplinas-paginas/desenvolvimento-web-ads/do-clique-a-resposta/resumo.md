# Do clique à resposta

Alguém perdeu um guarda-chuva azul e abre o **mural de achados e perdidos** do bairro. Clica em "Procurar", e a lista aparece. Entre o clique e a lista, dois computadores conversaram. Este capítulo escuta a conversa.

Nesta disciplina, o mural cresce capítulo a capítulo, até guardar avisos de verdade.

## A ideia central: um pede, o outro responde

| \ | Cliente | Servidor |
|---|---|---|
| Quem é | o navegador, no aparelho da pessoa | um programa que fica esperando pedidos |
| Faz | pede, desenha a página, reage ao toque | confere, busca no banco, monta a resposta |
| Linguagens | HTML, CSS, JavaScript | PHP, JavaScript, Python, Java e outras |
| Quem controla | a pessoa. Ela pode mudar tudo | você |

A última linha é a que mais importa: **o que chega do cliente pode ter sido alterado.** O servidor confere sempre.

## Exemplo completo: a conversa por escrito
O endereço diz quase tudo:

```js
const endereco = new URL('https://mural.exemplo/procurar.php?q=guarda-chuva&dia=2026-05-10');
console.log(endereco.hostname);
console.log(endereco.pathname);
console.log(endereco.searchParams.get('q'), endereco.searchParams.get('dia'));
```
```tela
mural.exemplo
/procurar.php
guarda-chuva 2026-05-10
```

O navegador acha o computador pelo nome e manda um **pedido**, em texto:

```
GET /procurar.php?q=guarda-chuva&dia=2026-05-10 HTTP/1.1
Host: mural.exemplo
```

A primeira palavra é o **método**. Ela diz a intenção:

| Método | Pede para |
|---|---|
| GET | ler |
| POST | mandar algo novo |
| PUT, PATCH | trocar inteiro, ou só uma parte |
| DELETE | apagar |
| HEAD | ler só as informações, sem o conteúdo |

Um formulário de HTML só manda GET e POST. Os outros saem do JavaScript ou de um programa.

O servidor devolve uma **resposta**: um número, algumas informações, uma linha em branco e o conteúdo.

```
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8

<!doctype html>
<html lang="pt-BR"> …
```

| Número | Quer dizer | No mural |
|---|---|---|
| 200 | deu certo | aqui está a lista |
| 303 | vá para outro endereço | aviso gravado, volte ao mural |
| 404 | não existe | este aviso não existe |
| 422 | entendi, mas os dados não servem | faltou o nome do objeto |
| 500 | o erro foi meu | o banco caiu |

Ao ler a página, o navegador descobre o CSS, o JavaScript e as fotos, e faz **um pedido para cada um**.

**Página estática ou dinâmica?** Na estática, o servidor entrega um arquivo pronto. Na dinâmica, um programa monta a página na hora. O mural precisa da segunda; a página "como funciona o mural", não.

## As camadas

| Camadas | Quem faz o quê | O problema que resolveu |
|---|---|---|
| duas | o programa instalado fala direto com o banco | — |
| três | um servidor no meio guarda as regras | mudar uma regra sem reinstalar em todo mundo |
| quatro | a tela também vem de um servidor, e basta um navegador | não instalar nada |

Camada é divisão de trabalho, e não de máquinas. No começo, tudo cabe num computador só.

## Passo a passo: siga um pedido
1. Abra um site e aperte F12. Escolha **Rede**.
2. Recarregue a página e clique na primeira linha.
3. Ache o método, o número e o `Content-Type`.
4. Conte quantos pedidos a página fez.
5. Procure algo no site e veja se a busca foi para o endereço.

## Para fazer hoje
- [ ] Abri a aba Rede de um site e achei o método e o número do primeiro pedido.
