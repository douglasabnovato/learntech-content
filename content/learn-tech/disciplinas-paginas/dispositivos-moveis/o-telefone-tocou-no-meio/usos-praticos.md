# O telefone tocou no meio: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O vídeo que espera
O guia do Android dá o exemplo de um app de vídeo: quando a pessoa vai para outro app, ele pausa e encerra a conexão. Quando ela volta, ele reconecta e deixa continuar do mesmo ponto.

**O que fazer:** para cada tela, escreva duas listas: o que parar ao sair e o que retomar ao voltar.

**Fonte:** [Android, ciclo de vida da tela](https://developer.android.com/guide/components/activities/activity-lifecycle)
## 2. Uma tela do sistema já conta
O manual do React Native avisa que, no Android, o app passa a “segundo plano” também quando abre por cima dele outra tela, até uma temporária do próprio sistema, como a que preenche senhas.

**O que fazer:** ao receber o aviso de segundo plano, guarde o texto, mas não apague o formulário nem tire a pessoa da tela.

**Fonte:** [React Native, AppState](https://reactnative.dev/docs/appstate)
## 3. O cadastro de cinco telas
**Exemplo nosso:** a clínica tem um cadastro de cinco telas. A recepção percebe que muita gente para na terceira, a que pede o número do cartão do convênio. A pessoa vai buscar o cartão, e o app recomeça do zero.

**O que fazer:** ache a tela em que a pessoa precisa parar para buscar algo. Guarde ali o que já foi preenchido.
