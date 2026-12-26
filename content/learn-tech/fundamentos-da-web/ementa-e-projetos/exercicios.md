# Exercícios resolvidos

> As respostas em JavaScript são lidas desta página e executadas em testes automáticos. As contas da 1, 2 e 3 também estão nos testes. As outras foram conferidas à mão.

# Planejar

## 1. O caminho até o SQL
**Enunciado.** Pelo mapa, o que ver antes da aula de Banco de dados e SQL?

**Resposta.** Sistemas e aplicações, e depois Linguagens e algoritmos.

## 2. Quando termino?
**Enunciado.** Começo em 04/01/2027, com 6 horas por semana, e cada aula leva 6 horas. Quando termino a terceira?

**Resposta.** Uma aula por semana, três semanas. A terceira acaba em 24/01/2027.

## 3. E se eu tiver menos tempo?
**Enunciado.** O mesmo plano, com 3 horas por semana.

**Resposta.** O dobro do tempo: seis semanas, até 14/02/2027.

## 4. Achar o círculo
**Enunciado.** Escreva uma função que diga se uma lista de dependências tem um círculo.

**Resposta.** Vá tirando o que não depende de nada. Se sobrar algo e nada puder sair, há um círculo:
```js
function temCirculo(precisa) {
  let faltam = Object.keys(precisa);
  while (faltam.length) {
    const presos = faltam.filter((id) => precisa[id].some((antes) => faltam.includes(antes)));
    if (presos.length === faltam.length) return true;
    faltam = presos;
  }
  return false;
}
```

# Projetos

## 5. Escreva uma história
**Enunciado.** Transforme "tela de login" em história, com o que a deixa pronta.

**Resposta.** "Quem já tem conta entra e vê as suas tarefas." Pronta quando: com a senha certa, a lista aparece; com a errada, a mensagem não diz se o erro foi no e-mail ou na senha; depois de várias tentativas, é preciso esperar.

## 6. Conserte o README
**Enunciado.** O README diz: "Projeto final do módulo 3. Rodar com npm start." O que falta?

**Resposta.** O que o projeto faz e para quem, o link no ar, uma imagem, o `npm install` antes do `npm start`, a versão do Node, o que foi atendido e como, e os créditos.

## 7. Quanto falta?
**Enunciado.** Conte quantos itens de uma lista em Markdown estão marcados.

**Resposta.**
```js
function progresso(markdown) {
  const itens = [...markdown.matchAll(/^[-*] \[([ xX])\] /gm)];
  return { feitos: itens.filter((i) => i[1] !== " ").length, total: itens.length };
}
```

## 8. Branch ou tag?
**Enunciado.** a) uma correção de hoje; b) a versão entregue ao cliente em maio; c) um segundo design, que ainda recebe mudanças.

**Resposta.** a) uma branch curta; b) uma tag; c) uma branch que fica. Se as duas versões forem viver muito tempo, talvez sejam dois projetos.

## 9. Procurar chaves esquecidas
**Enunciado.** Escreva uma função que aponte as linhas em que uma senha ou chave parece estar escrita no código.

**Resposta.**
```js
function suspeitas(codigo) {
  const padrao = /(senha|password|secret|token|chave|api_?key)\w*["']?\s*[:=]\s*["'][^"']{6,}["']/i;
  return codigo.split("\n").flatMap((linha, i) => (padrao.test(linha) ? [i + 1] : []));
}
```
Ela ajuda e não garante. O GitHub tem uma busca própria, mais completa.

# Carreira

## 10. O que mais se repete
**Enunciado.** Dadas várias vagas, cada uma com a sua lista de tecnologias, diga em quantas vagas cada tecnologia aparece, da mais pedida para a menos.

**Resposta.**
```js
function maisPedidas(vagas) {
  const contagem = new Map();
  for (const vaga of vagas) for (const t of new Set(vaga)) contagem.set(t, (contagem.get(t) ?? 0) + 1);
  return [...contagem].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}
```
O `Set` evita contar duas vezes a mesma vaga.

## 11. Situação, tarefa, ação, resultado
**Enunciado.** Melhore: "A gente fez um site e ficou muito bom."

**Resposta.** Um exemplo: "A biblioteca da escola anotava empréstimos em papel (situação). Eu cuidei da busca (tarefa). Fiz a tela e a consulta ao banco, e testei com duas pessoas da biblioteca (ação). Elas passaram a achar um livro sem levantar da mesa (resultado)." Conte só o que aconteceu com você.

## 12. Vale se candidatar?
**Enunciado.** Júnior, front-end. Requisitos: HTML, CSS, JavaScript, React. Diferencial: TypeScript, inglês. Você tem os três primeiros e começou React.

**Resposta.** Sim. Falta um requisito, já em andamento. Diga isso na carta, com o link do projeto em React, mesmo pequeno.
