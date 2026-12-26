# Três usos práticos e as fontes

As páginas foram lidas em 26/12/2026.

## 1. O site não abre: por onde começar
Siga o caminho do pedido e pare no primeiro passo que falha.

1. Outro site abre? Se nenhum abre, o problema é na sua conexão.
2. O navegador diz que não achou o servidor? Confira o nome e o DNS.
3. Apareceu um código? `404` é o caminho, e `500` é o servidor.
4. A página abre sem estilo? Aperte F12, abra a aba Rede e procure o arquivo que falhou.

No Git Bash, dois comandos mostram os passos separados:
```bash
nslookup example.com
curl -I https://example.com
```
O primeiro pergunta ao DNS. O segundo mostra o código da resposta.

## 2. Ver o rodízio na sua máquina
Abra o Gerenciador de Tarefas (Ctrl + Shift + Esc) e ordene os processos por CPU. São dezenas deles, para poucos núcleos. Abra um vídeo e veja a ordem mudar.

## 3. Um endereço que diz o que é
`/pratos/feijoada` conta a quem lê o que vai abrir. `/p?id=7831` não conta. Um bom caminho também ajuda quem recebe o link numa mensagem.

# Fontes
| Assunto | Fonte |
|---|---|
| Partes da URL | MDN, [What is a URL?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL) |
| Pedido, resposta e falta de memória do HTTP | MDN, [Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) |
| JSON é texto | MDN, [Working with JSON](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON) |
| SPA | MDN, [SPA](https://developer.mozilla.org/en-US/docs/Glossary/SPA) |
| ARPANET em 1969, TCP/IP em 1983 e DNS em 1984 | IETF, [RFC 2235](https://www.rfc-editor.org/rfc/rfc2235.txt) |
| A web em 1989 e 1990 | W3C, [Tim Berners-Lee](https://www.w3.org/People/Berners-Lee/) |
| Red Hat e IBM | Red Hat, [anúncio da compra](https://www.redhat.com/en/about/press-releases/ibm-closes-landmark-acquisition-red-hat-34-billion-defines-open-hybrid-cloud-future) |
| Endereço MAC sorteado | Android, [Implement MAC randomization](https://source.android.com/docs/core/connect/wifi-mac-randomization) |
