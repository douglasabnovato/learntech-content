# Três usos práticos e as fontes

As páginas foram lidas em 26/12/2026.

## 1. Quem mudou esta linha, e por quê?
```bash
git log --oneline -- index.html
git blame index.html
git show <código>
```
O primeiro lista os commits daquele arquivo. O segundo mostra, linha a linha, o último commit que mexeu nela. O terceiro abre um commit.

## 2. Em que commit quebrou?
```bash
git bisect start
git bisect bad
git bisect good <código de quando funcionava>
```
O Git leva você a um commit do meio. Teste e responda `git bisect good` ou `git bisect bad`. Em 100 commits, bastam cerca de 7 testes. No fim, `git bisect reset`.

## 3. Conferir antes de gravar
```bash
git add -p
```
Mostra cada trecho e pergunta se ele entra. Ajuda a não gravar um teste esquecido.

# Fontes
| Assunto | Fonte |
|---|---|
| O que é o Git, e os três lugares | [Pro Git, 1.3](https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F) |
| Os quatro estados | [Pro Git, 2.2](https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository) |
| Instalar no Windows | [git-scm.com](https://git-scm.com/install/windows) |
| `config` | [git-config](https://git-scm.com/docs/git-config) |
| `switch` e `restore` | [git-switch](https://git-scm.com/docs/git-switch) e [git-restore](https://git-scm.com/docs/git-restore) |
| `reset` e `revert` | [git-reset](https://git-scm.com/docs/git-reset) e [git-revert](https://git-scm.com/docs/git-revert) |
| `merge` e `rebase` | [git-merge](https://git-scm.com/docs/git-merge) e [git-rebase](https://git-scm.com/docs/git-rebase) |
| `stash` | [git-stash](https://git-scm.com/docs/git-stash) |
| `reflog` | [git-reflog](https://git-scm.com/docs/git-reflog) |
| `.gitignore` | [gitignore](https://git-scm.com/docs/gitignore) |
| Gitflow, com a nota de 2020 | [o artigo original](https://nvie.com/posts/a-successful-git-branching-model/) |
| Pull requests | [GitHub Docs](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests) |
| GitHub Pages | [GitHub Docs](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) |
| E-mail nos commits | [GitHub Docs](https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-email-preferences/setting-your-commit-email-address) |
| Senha num commit | [GitHub Docs](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository) |

Os conselhos sobre qual jeito serve a cada time são nossos.
