# Da tela ao banco

O programa da brinquedoteca foi para a internet, para as famílias reservarem de casa. O Davi fez uma página por tarefa. Todas conferiam a senha, todas abriam o banco, todas montavam o HTML. Em quinze delas, ele lembrou da senha. Na décima sexta, a que apaga reservas, não lembrou.

**Para quem é.** Quem vai montar, ou ler, um sistema web em Java e quer saber por que ele tem tantas peças. **Para ir mais fundo:** os quatro papéis, com PHP, em [Uma porta só](/disciplinas/linguagem-de-programacao/uma-porta-so); objetos em tabelas, e o JPA, em [Objetos no banco de dados](/disciplinas/orientacao-a-objetos/objetos-no-banco-de-dados).

## A ideia central: cada camada sabe pouco
| Camada | Sabe | Não sabe |
|---|---|---|
| **controlador frontal** (*front controller*) | qual endereço chama quem, e o que vale para **todos** | as regras |
| **controlador** | que serviço chamar, que tela mostrar | como se calcula, como se grava |
| **serviço** (o **modelo**) | as regras da brinquedoteca | que existe uma página |
| **repositório** | como guardar e achar | por que alguém quer aquilo |
| **tela** (*view*) | como mostrar | de onde veio |

**MVC** é o trio modelo, tela (*view*) e controlador. No fundo dele está uma ideia que Martin Fowler chama de [apresentação separada](https://martinfowler.com/eaaDev/uiArchs.html): as regras funcionam sem saber que há uma tela. O teste é simples. Dá para usar as regras por uma linha de comando, sem mudar nada nelas?

## Exemplo completo: a página de reservas, inteira
Primeiro, as camadas de dentro, que não sabem da web:

```js
const repositorio = () => {
  const linhas = [];
  return { guardar: (r) => { linhas.push(r); }, doBrinquedo: (b) => linhas.find((r) => r.brinquedo === b), todas: () => [...linhas] };
};
const servicoDeReservas = (repo) => ({
  reservar(crianca, brinquedo) {
    if (!brinquedo) return { erro: 'diga qual brinquedo' };
    if (repo.doBrinquedo(brinquedo)) return { erro: `${brinquedo} já está reservado` };
    repo.guardar({ crianca, brinquedo });
    return { ok: `${brinquedo} reservado para ${crianca}` };
  },
  listar: () => repo.todas(),
});
const servico = servicoDeReservas(repositorio());
console.log(servico.reservar('Rui', 'pipa'), servico.reservar('Bia', 'pipa'));
```
```tela
{ ok: 'pipa reservado para Rui' } { erro: 'pipa já está reservado' }
```

Funcionou sem página nenhuma. Agora, a porta:

```js
const seguro = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const telas = {
  lista: (rs) => `<ul>${rs.map((r) => `<li>${seguro(r.brinquedo)}: ${seguro(r.crianca)}</li>`).join('')}</ul>`,
  recado: (t) => `<p>${seguro(t)}</p>`,
};
const rotas = {
  'GET /reservas': () => ({ status: 200, corpo: telas.lista(servico.listar()) }),
  'POST /reservas': (p) => {
    const r = servico.reservar(p.pessoa, p.dados?.brinquedo);
    return r.erro ? { status: 409, corpo: telas.recado(r.erro) } : { status: 201, corpo: telas.recado(r.ok) };
  },
};
const registro = [];
const anotar = (proximo) => (p) => { const r = proximo(p); registro.push(`${p.metodo} ${p.caminho} ${r.status}`); return r; };
const exigirEntrada = (proximo) => (p) => (p.pessoa ? proximo(p) : { status: 401, corpo: telas.recado('entre primeiro') });
const despachar = (p) => {
  const chave = `${p.metodo} ${p.caminho}`;
  return Object.hasOwn(rotas, chave) ? rotas[chave](p) : { status: 404, corpo: telas.recado('não achei') };
};
const porta = anotar(exigirEntrada(despachar));

console.log(porta({ metodo: 'POST', caminho: '/reservas', dados: { brinquedo: 'urso' } }));
console.log(porta({ metodo: 'POST', caminho: '/reservas', pessoa: 'Bia', dados: { brinquedo: 'urso' } }));
console.log(porta({ metodo: 'GET', caminho: '/reservas', pessoa: 'Bia' }).corpo);
console.log(porta({ metodo: 'GET', caminho: '/segredos', pessoa: 'Bia' }).status);
console.log(registro);
```
```tela
{ status: 401, corpo: '<p>entre primeiro</p>' }
{ status: 201, corpo: '<p>urso reservado para Bia</p>' }
<ul><li>pipa: Rui</li><li>urso: Bia</li></ul>
404
[
  'POST /reservas 401',
  'POST /reservas 201',
  'GET /reservas 200',
  'GET /segredos 404'
]
```

A conferência da entrada está em **um** lugar, antes de qualquer rota. A décima sexta página nasce protegida de quem não entrou. Saber se a reserva é **daquela família** é outra conferência, e fica no serviço. Quem quiser uma página aberta precisa dizer isso, e não o contrário.

Conte os padrões. A `porta` é a entrada única. `anotar` e `exigirEntrada` são elos de uma [cadeia](/disciplinas/padroes-de-projeto-em-java/o-pedido-vira-objeto), e `despachar`, no fim dela, é o controlador frontal. Cada função em `rotas` é um controlador. O serviço funciona como [fachada](/disciplinas/padroes-de-projeto-em-java/um-balcao-na-frente) para as regras; o repositório é uma [invenção pura](/disciplinas/padroes-de-projeto-em-java/de-quem-e-esta-tarefa).

Dois cuidados. Se uma rota lançar um erro, `anotar` não registra nada: num sistema de verdade, a porta também trata o erro. E o `409` serviu aqui para as duas recusas. Num sistema de verdade, dado faltando costuma ser `400`, e o conflito, `409`.

## Os nomes em Java
| No exemplo | No mundo Java |
|---|---|
| `despachar` | um *servlet* que recebe tudo; no Spring, o `DispatcherServlet` |
| `anotar`, `exigirEntrada` | filtros, que ficam em volta do *servlet*: agem na ida, na volta ou nas duas |
| `servicoDeReservas` | um EJB de sessão, ou um componente do Spring |
| `repositorio` | uma classe que usa o JPA |
| `telas` | páginas JSP ou outro modelo de HTML |

Um ***servlet*** é uma classe Java que o servidor chama a cada pedido.

> **Java não compilado aqui.** A rota do exemplo ficou dentro de um `switch` para caber na página.

```java
@WebServlet("/app/*")
public class Porta extends HttpServlet {
    @EJB private ServicoDeReservas servico;

    @Override
    protected void service(HttpServletRequest p, HttpServletResponse r)
            throws ServletException, IOException {
        String caminho = p.getPathInfo() == null ? "" : p.getPathInfo();
        switch (p.getMethod() + " " + caminho) {
            case "GET /reservas" -> {
                p.setAttribute("reservas", servico.listar());
                p.getRequestDispatcher("/WEB-INF/lista.jsp").forward(p, r);
            }
            default -> r.sendError(HttpServletResponse.SC_NOT_FOUND);
        }
    }
}
```

O ***EJB*** (*Enterprise JavaBeans*) é um componente que [guarda a regra de negócio no servidor](https://jakarta.ee/learn/docs/jakartaee-tutorial/current/entbeans/ejb-intro/ejb-intro.html). O servidor cuida, em volta dele, de transação e de permissão:

> **Java não compilado aqui.**

```java
// cada classe pública fica no seu próprio arquivo
@Stateless
public class ServicoDeReservas {
    @EJB private RepositorioDeReservas repositorio;

    public List<Reserva> listar() { return repositorio.todas(); }
}

@Stateless
public class RepositorioDeReservas {
    @PersistenceContext private EntityManager banco;

    public void guardar(Reserva r) { banco.persist(r); }

    public List<Reserva> todas() {
        return banco.createQuery("select r from Reserva r", Reserva.class).getResultList();
    }
}
```

O de sessão pode ser **sem estado** (`@Stateless`, sem lembrar de quem chamou: cada pedido pode cair numa cópia diferente), **com estado** (`@Stateful`, lembra de um cliente) ou **único** (`@Singleton`). O que se chamava Java EE hoje se chama **Jakarta EE**, e, desde a versão 9, os pacotes dele passaram de `javax` para `jakarta` (`javax.servlet` virou `jakarta.servlet`). Os do próprio Java, como `javax.sql`, não mudaram. Se um exemplo antigo não compila, comece por aí.

Projetos novos em Java usam muito o Spring, que resolve o mesmo com outras peças. A divisão em camadas é a mesma, e é ela que vale aprender.

## Passo a passo: separar um sistema que nasceu junto
1. Escolha **uma** tarefa, a mais usada.
2. Leve a regra para uma função que não conhece a página. Teste-a.
3. Leve o que fala com o banco para outra função.
4. O que sobrou é o controlador: ele lê o pedido, chama e escolhe a tela.
5. Junte numa porta o que vale para todas: entrada, registro, erro.
6. Mude uma página por vez.
7. Teste a porta: um pedido **sem** entrada é recusado em todas as rotas, menos nas que você abriu de propósito, como a de entrar?

## Para fazer hoje
- [ ] Pegue uma página sua e marque com três cores: o que é tela, o que é regra e o que é banco.
