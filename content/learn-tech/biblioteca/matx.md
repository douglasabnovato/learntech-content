# MatX: o que um modelo de painel resolve, e a trava que só parece existir

**O que é.** A ficha do MatX, um modelo gratuito de painel em React, e a lição mais útil do código: rota protegida não é dado protegido.

**Para quem.** Quem vai começar um painel por um modelo pronto.

**O que foi lido.** As rotas, a entrada, os três contextos de sessão, o menu, o servidor de mentira e o README de um projeto de estudo. As 67 telas de demonstração de componentes foram só contadas. **O painel não foi instalado nem aberto:** o que está aqui vem da leitura do código.

## Ficha
| \ | |
|---|---|
| O que é | modelo de painel com menu, tema, gráficos, tabelas e telas de entrada |
| Feito por | UI Lib |
| Licença | MIT: mantenha o arquivo `LICENSE` e o aviso de autoria |
| Usa | React 18, Material UI 6, Vite, ECharts, Formik |
| Origem | [página oficial](https://ui-lib.com/downloads/matx-free-react-admin-template/) e [código](https://github.com/uilibrary/matx-react) |
| Bom para | não gastar semanas com menu, tema e gráficos |
| Cuidado com | o que é demonstração e parece pronto |

## A ideia central: modelo é casca
Um modelo entrega a aparência de um sistema. Os números, as pessoas e a entrada são de mentira, para a tela não ficar vazia. O risco é esquecer quais partes são de mentira.

No MatX, o servidor é simulado dentro do navegador. No arquivo de entrada dele, **a senha nem é lida**: basta o e-mail existir. Está certo para uma demonstração, e o código avisa que o servidor é por sua conta.

## A trava que não trava
As rotas do modelo trazem uma etiqueta de papel: a tela inicial é marcada para administradores, e a dos gráficos, para editores. Parece controle de acesso. Procurei no código quem lê essa etiqueta: **ninguém**. O guarda só pergunta "entrou?", e nunca "pode?".

Resultado: qualquer pessoa que criar uma conta vê tudo. O mesmo guarda está na versão pública do modelo.

O projeto de estudo melhorou uma parte: enquanto a sessão ainda está sendo conferida, o guarda mostra "carregando" em vez de mandar para a entrada. Sem isso, quem atualiza a página estando logado vê a tela de entrada piscar.

## Os quatro estados de uma rota
| Estado | O que mostrar |
|---|---|
| ainda não sei quem é | carregando |
| ninguém entrou | a tela de entrada, guardando para onde a pessoa ia |
| entrou e não pode | "você não tem acesso", sem mandar para a entrada |
| entrou e pode | a tela |

O terceiro é o que falta em quase todo modelo. Mandar para a entrada quem **já** entrou cria um vaivém sem fim.

## Exemplo completo: o guarda de uma clínica
Três telas: agenda, prontuário e financeiro.

```js
const TELAS = {
  '/agenda': ['recepcao', 'saude', 'gestao'],
  '/prontuario': ['saude'],
  '/financeiro': ['gestao'],
};

function decidir(caminho, sessao) {
  if (!Object.hasOwn(TELAS, caminho)) return { mostrar: 'não encontrada' };
  if (!sessao.conferida) return { mostrar: 'carregando' };
  if (!sessao.pessoa) return { mostrar: 'entrada', depois: caminho };
  const pode = TELAS[caminho].includes(sessao.pessoa.papel);
  return { mostrar: pode ? caminho : 'sem acesso' };
}

function menu(sessao) {
  return Object.keys(TELAS).filter((caminho) => decidir(caminho, sessao).mostrar === caminho);
}
```

Três cuidados que valem a leitura:

- **O menu usa a mesma regra da rota.** Se fossem duas listas, uma hora elas discordariam, e o menu mostraria um link que leva a "sem acesso".
- **Tela nova sem papel não existe.** Ela só entra em `TELAS` com a lista de quem pode.
- **A gestão não vê o prontuário.** Ser chefe não dá acesso a dado de saúde.

## Por que isso ainda não protege
O guarda roda no navegador da pessoa, que pode mudar o que quiser ali. A OWASP, referência em segurança na web, é direta: a checagem no navegador serve para o conforto, e quem decide é o servidor, em todo pedido.

| Camada | Para quê |
|---|---|
| guarda da rota | não mostrar tela inútil |
| menu | não oferecer o que será negado |
| **servidor, em cada pedido** | **proteger o dado** |

O teste é simples. Entre como recepção, copie um pedido na aba de rede e troque o endereço para o do prontuário. Se vier dado, a proteção era só aparência.

## A sessão guardada no navegador
O modelo guarda o passe de entrada no `localStorage` e o reaproveita na volta. Dois pontos:

- **Qualquer script da página lê o `localStorage`.** Um pacote mal-intencionado leva o passe. Um cookie com `HttpOnly` não pode ser lido por script.
- **O passe tem validade, e a conferência está desligada.** O modelo só vê se há um `id` dentro. O servidor recusaria o passe vencido, mas a tela abriria antes, vazia.

## Passo a passo para adotar um modelo
1. Leia a licença e guarde o arquivo dela no projeto.
2. Rode e liste o que é de mentira: números, pessoas, entrada, notificações.
3. Escolha **uma** forma de entrada. O MatX traz três; apague as outras duas.
4. Apague as telas de demonstração, começando pelas rotas e pelo menu.
5. Escreva a tabela de telas e papéis.
6. Ligue o servidor de verdade e repita a checagem lá.
7. Tente entrar onde não pode, com cada papel.

## Exercícios resolvidos
### 1. A recepção abre `/prontuario`. O que `decidir` devolve?

<details>
<summary>Resposta do exercício 1</summary>

`{ mostrar: 'sem acesso' }`.

</details>

### 2. Ninguém entrou, e o endereço é `/agenda`

<details>
<summary>Resposta do exercício 2</summary>

`{ mostrar: 'entrada', depois: '/agenda' }`. Depois de entrar, a pessoa volta para onde ia.

</details>

### 3. A sessão ainda não foi conferida, e o endereço é `/financeiro`

<details>
<summary>Resposta do exercício 3</summary>

Carregando. Decidir antes de saber mostraria a entrada a quem já entrou.

</details>

### 4. Quais links a saúde vê no menu?

<details>
<summary>Resposta do exercício 4</summary>

`/agenda` e `/prontuario`.

</details>

### 5. O endereço `depois` veio da URL e diz `https://outro-site.com`. Uso?

<details>
<summary>Resposta do exercício 5</summary>

Não. Aceite só caminhos do próprio site: começa com uma barra, e não com duas. Senão, a sua tela de entrada leva a pessoa para um site falso.

</details>

### 6. A tela esconde o botão "excluir" de quem não pode. Basta?

<details>
<summary>Resposta do exercício 6</summary>

Não. O pedido de exclusão pode ser feito sem o botão. O servidor confere.

</details>

### 7. Um modelo tem 67 telas de demonstração, e o projeto usa 6. Vale apagar as outras?

<details>
<summary>Resposta do exercício 7</summary>

Vale: são 61 telas a menos para atualizar, traduzir e proteger. Como carregam sob demanda, elas não pesam na primeira visita, mas pesam na manutenção.

</details>

### 8. Posso tirar o arquivo `LICENSE`, já que é gratuito?

<details>
<summary>Resposta do exercício 8</summary>

Não. A MIT permite quase tudo, com uma condição: manter o aviso de autoria e o texto da licença.

</details>

### 9. O passe venceu às 14h, e a pessoa abre o painel às 14h05. O que é bom acontecer?

<details>
<summary>Resposta do exercício 9</summary>

O servidor responde 401, e a tela leva à entrada, guardando o caminho. O que ela digitou não deve se perder.

</details>

## Para fazer hoje
- [ ] Listei o que é de mentira no modelo.
- [ ] O menu e a rota usam a mesma regra.
- [ ] Testei um pedido proibido direto no servidor.
