# Chamar de longe: usos práticos

A fonte foi lida em 27/12/2026.

## 1. Sem prazo, a espera não tem fim
O gRPC é uma das ferramentas de chamar de longe mais usadas. O guia dele avisa: de fábrica, **não há prazo**, e quem chama pode esperar para sempre. Ponha sempre um, realista.

Quando o prazo passa, quem chamou recebe um erro próprio. Do outro lado, a chamada é cancelada, mas parar o trabalho já começado é tarefa **do seu programa**: ele precisa conferir. Em Java e em Go, o prazo viaja junto quando B chama C. Vai como "faltam tantos segundos", e não como hora, porque os relógios não batem.

**Fonte:** [gRPC, prazos](https://grpc.io/docs/guides/deadlines/), em inglês

## 2. A tela de quarenta viagens
**Exemplo nosso.** A lista de alunos fazia uma chamada por aluno, para buscar a foto. No escritório, abria na hora. Na escola do interior, levava seis segundos. Uma chamada nova recebe os quarenta números de uma vez e devolve as quarenta fotos.

## 3. O campo que quebrou os aplicativos antigos
**Exemplo nosso.** O servidor passou a exigir o campo "bairro". Quem não tinha atualizado o aplicativo parou de conseguir comprar. Voltaram atrás: campo novo é opcional, com um valor combinado para quando falta. Só depois de todos atualizarem ele vira obrigatório.
