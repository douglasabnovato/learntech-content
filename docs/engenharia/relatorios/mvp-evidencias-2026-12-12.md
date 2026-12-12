# Evidências do MVP (critérios 3, 6, 7, 8 e 11), geradas em 2026-12-12

Gerado por `npm run mvp:evidencias` a partir de `e2e/relatorios/` (learntech-content#40). A data é a da rodada que gerou cada relatório, não a de hoje.

| Critério                      | Comando                                                                                     | Data da rodada | Resultado                                                       |
| ----------------------------- | ------------------------------------------------------------------------------------------- | -------------- | --------------------------------------------------------------- |
| 3 Fluxo principal completo    | `npm run e2e` (projetos fluxos e estabilidade)                                              | 2026-12-12     | 27 de 27 passaram                                               |
| 6 Falhas tratadas             | `npm run e2e` (projeto estados)                                                             | 2026-12-12     | 24 de 24 passaram                                               |
| 7 Desempenho aceitável        | `npm run ux:lcp -- <url>`                                                                   | —              | sem relatório: rode `npm run ux:lcp -- <url>`                   |
| 8 Acessibilidade básica       | `npm run e2e` (projeto acessibilidade, axe-core)                                            | 2026-12-12     | 78 de 78 passaram; 0 violações critical ou serious em 9 páginas |
| 11 Testes dos fluxos críticos | `npm run e2e` (projetos da rodada: acessibilidade, capturas, estabilidade, estados, fluxos) | 2026-12-12     | 165 de 165 passaram                                             |
