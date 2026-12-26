# Três usos práticos e as fontes

As páginas foram lidas em 26/12/2026.

## 1. Começar um projeto do jeito certo
No Git Bash, com o repositório já criado no GitHub e clonado. Troque o nome da pasta:
```bash
cd /c/projetos/lista-de-tarefas
printf '%s\n' 'node_modules/' '.env' > .gitignore
printf '%s\n' '# Lista de tarefas' '' 'O que faz, em uma frase.' > README.md
git add .gitignore README.md
git commit -m "Começa o projeto"
```
O `.gitignore` vem antes de tudo: assim nenhuma chave entra por engano. O `>` escreve por cima, então use só num projeto novo.

## 2. Guardar uma versão pronta
```bash
git tag -a v1.0 -m "Primeira versão no ar"
git push origin v1.0
```
Para ver essa versão depois: `git switch --detach v1.0`. Para voltar: `git switch -`.

## 3. Um diário de estudo
Um arquivo no repositório, com três linhas por dia: o que fiz, onde travei, o que vou rever. Serve para estudar e, meses depois, para contar a sua história numa entrevista.

# Fontes
| Assunto | Fonte |
|---|---|
| Um currículo de front-end para comparar | [MDN Curriculum](https://developer.mozilla.org/en-US/curriculum/) |
| Ordem topológica | [NIST DADS, topological sort](https://xlinux.nist.gov/dads/HTML/topologicalSort.html) |
| README | [GitHub Docs, About READMEs](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes) |
| Uma branch por tarefa | [GitHub Docs, GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow) |
| Tags | [Pro Git, Tagging](https://git-scm.com/book/en/v2/Git-Basics-Tagging) |
| Chave que foi para o repositório | [GitHub Docs, Removing sensitive data](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository) |
| Configuração no ambiente | [The Twelve-Factor App, Config](https://12factor.net/config) |
| Licença | [GitHub Docs, Licensing a repository](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository) |
| SOLID | [Wikipedia, SOLID](https://en.wikipedia.org/wiki/SOLID) |
| Situação, tarefa, ação, resultado | [National Careers Service, The STAR method](https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method) |
| Seis meses de experiência | [CLT, art. 442-A](https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm) |
| Lembrar sem olhar e espalhar o estudo | [IES, Organizing Instruction and Study to Improve Student Learning](https://ies.ed.gov/ncee/wwc/PracticeGuide/1) |
