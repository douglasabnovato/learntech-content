# Proposta: o e2e de geometria dos chips no job semanal (11/12/2026)

**Para o autor**, que é quem muda `.github/workflows/` (R12). Nada aqui foi aplicado.

## O problema

O `e2e/chips-estabilidade.spec.mjs` (learntech-content#104) é a guarda da reserva de altura dos chips da home do bootcamps (bootcamps#108 e #112). Ele falha se a troca do fallback pela Raleway voltar a mudar a altura dos chips em alguma largura, por exemplo quando um rótulo ou uma contagem nova abrir uma faixa nova.

Hoje ele não roda em lugar nenhum de forma automática. O job `producao` do `e2e.yml` roda `fluxos`, `acessibilidade`, `capturas` e `estados`, e deixa o grupo `estabilidade` de fora de propósito: o CLS com rede lenta depende do tempo de rede do runner e daria falso alarme. A QA marcou isso como sev 2 na R19 do #104.

## Por que este teste pode entrar

Ele não mede tempo nem rede. A mesma página é varrida 2 vezes, de 1 em 1 px de 320 a 1440: uma vez com a fonte bloqueada e outra com a Raleway carregada. Em cada largura, ele só compara a altura dos grupos de chips. Não depende de rede lenta nem de CLS. As guardas (as 1121 larguras, os 2 grupos e a fonte ausente e depois presente) evitam o passe vazio.

O tempo medido foi de 24 a 32 s contra a produção e contra o preview local, no Chromium. A QA o rodou também no Firefox e no WebKit.

## O diff proposto

Um passo à parte, depois do passo dos fluxos, só com esta spec:

```diff
       - name: Fluxos, acessibilidade e capturas
         run: npx playwright test -c e2e/playwright.config.mjs --project=fluxos --project=acessibilidade --project=capturas --project=estados
+      # Geometria dos chips da home do bootcamps na troca da fonte (bootcamps#108). Não mede rede nem CLS, só a altura
+      # com o fallback e com a Raleway; por isso entra, ao contrário do resto do grupo "estabilidade". ~30 s.
+      - name: Geometria dos chips (bootcamps)
+        if: always()
+        run: npx playwright test -c e2e/playwright.config.mjs --project=estabilidade e2e/chips-estabilidade.spec.mjs
```

O `if: always()` faz o passo rodar mesmo quando os fluxos falham, porque são guardas independentes. O `timeout-minutes: 20` do job comporta os 30 s a mais.

## Antes de ligar

1. **Uma rodada à mão no ubuntu** (`workflow_dispatch`). O runner não tem Arial: o `Raleway Fallback` cai no `local("Liberation Sans")`, se o pacote de fontes estiver presente, ou no `sans-serif` do sistema. As faixas medidas no Windows (Arial) podem não ser as do runner. Se a rodada achar diferenças, elas são reais para quem não tem Arial, e o bootcamps precisa cobri-las.
2. **O `PENDENTE`** da spec vale até a reserva (bootcamps#112) chegar à `main`. Enquanto ele valer, o `test.fail` também esconde uma falha das guardas de fonte na produção (sev 1 da QA). Quando o autor levar o bootcamps à `main`, o Playwright marca "passou, mas devia falhar": aí é só trocar `PENDENTE` para `false`.

## O que não cobre

- O Android (Roboto) e o iOS (San Francisco) usam outros fallbacks, e as faixas deles não foram medidas (issue à parte).
- O cabeçalho da home também se mexe na troca da fonte, em 345–350, 477–480 e 937–938 px (nota 0 da UX na R19 do #112, issue à parte).
