# Mais memória do que existe: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Encerrado por passar do limite
No Kubernetes, um contêiner não pode usar mais memória do que o seu limite. Se insiste, é encerrado, e o motivo aparece como `OOMKilled`.

**O que fazer:** o serviço reinicia sozinho, sem erro no registro dele? Procure essa palavra no estado do contêiner. Depois, meça o pico de uso antes de aumentar o limite.

**Fonte:** [Kubernetes, limites de memória (em inglês)](https://kubernetes.io/docs/tasks/configure-pod-container/assign-memory-resource/)
## 2. A aba que o navegador jogou fora
Para poupar memória, o navegador pode descartar uma aba que ficou de lado. Nenhum aviso chega à página na hora. Quando a pessoa volta, a página carrega de novo.

**O que fazer:** se o seu site tem um formulário longo, guarde o que a pessoa já escreveu quando a página deixa de ser vista. Não espere pelo momento de fechar.

**Fonte:** [Chrome, ciclo de vida da página (em inglês)](https://developer.chrome.com/docs/web-platform/page-lifecycle-api)
## 3. Quarenta abas e um vídeo
**Exemplo nosso, inventado:** o computador da secretaria travava toda tarde. Com o monitor de tarefas aberto, viram a memória cheia e o disco sem parar. Fecharam as abas da semana anterior, e ele voltou a andar.

**O que fazer:** antes de pedir memória nova, anote quanto está em uso na hora ruim e o que está aberto. Feche um programa por vez e veja qual resolve.
