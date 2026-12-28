# Git e GitHub

## A aula em cinco linhas
- O Git guarda **versões** da pasta inteira. Cada versão é um **commit**.
- Para gravar: mude, prepare com `git add`, grave com `git commit`.
- Uma **branch** é um nome que aponta para um commit. Criar uma é instantâneo.
- `merge` junta duas linhas e guarda as duas. `rebase` refaz a sua em cima da outra.
- O que tem commit quase sempre se recupera. O que não tem pode se perder.

# Começar

## Para que serve
Sem controle de versão, a pasta enche de `projeto-final`, `projeto-final-2` e `agora-vai`. Com ele:
- dá para voltar a qualquer versão gravada;
- cada mudança tem autor, data e motivo;
- várias pessoas trabalham ao mesmo tempo, e o Git junta.

O **Git** roda na sua máquina, até sem internet. O **GitHub**, o GitLab e o Bitbucket são sites que hospedam repositórios Git e acrescentam revisão, tarefas e publicação.

## Instalar no Windows
Baixe em [git-scm.com](https://git-scm.com/install/windows) e aceite as opções sugeridas. Três merecem atenção:

| Tela | Escolha |
|---|---|
| editor padrão | o que você já usa, como o VS Code |
| nome da primeira branch | `main` |
| fim de linha dos arquivos | a sugerida |

Vem junto o **Git Bash**, um terminal com os comandos do Linux. No VS Code: Terminal, Novo Terminal e, na seta ao lado do `+`, Git Bash.

## Dizer quem é você
```bash
git config --global user.name "Seu Nome"
git config --global user.email "voce@example.com"
git config --global init.defaultBranch main
```
São **dois** traços em `--global`. O e-mail fica gravado em cada commit, à vista de todos num repositório público. O GitHub oferece um endereço que esconde o seu, nas configurações de e-mail.

## Criar ou copiar
```bash
git init                  # começa um repositório nesta pasta
git clone <endereço>      # copia um que já existe, com a história
```

# Gravar

## Três lugares
| Lugar | O que tem | Entra com |
|---|---|---|
| pasta de trabalho | os arquivos que você edita | o editor |
| área de preparo (*staging*) | o que vai no próximo commit | `git add` |
| repositório | os commits | `git commit` |

## Quatro estados de um arquivo
| Estado | Quer dizer |
|---|---|
| *untracked* | novo: o Git ainda não o conhece |
| *unmodified* | igual ao último commit |
| *modified* | mudou, e a mudança não está preparada |
| *staged* | preparado para o próximo commit |

Um arquivo pode estar *staged* e *modified* ao mesmo tempo, se você mexer nele depois do `git add`.

## O dia a dia
```bash
git status                        # o que mudou?
git diff                          # o que mudou por dentro?
git add index.html
git diff --staged                 # o que vai no commit?
git commit -m "Corrige o telefone do rodapé"
git log --oneline --graph --all   # a história, desenhada
```
Um bom commit faz **uma coisa** e diz o motivo. "ajustes" não ajuda ninguém daqui a três meses.

## O que não gravar
O arquivo `.gitignore` lista o que o Git deve deixar de fora:
```
node_modules/
.env
*.log
```
Ele só vale para arquivos que o Git **ainda não conhece**. Se já entrou num commit, use `git rm --cached arquivo`.

Senha ou chave que foi parar num commit enviado deve ser **trocada**. Apagar num commit novo não resolve: ela continua na história.

# Branches
```bash
git switch -c menu    # cria e vai para ela
git switch main       # volta
git branch            # lista
git branch -d menu    # apaga o nome, se já foi juntada
```
A branch é só um nome. `HEAD` marca onde você está. A cada commit, a branch atual avança.

`git checkout` faz o papel de `switch` e de `restore`. Continua valendo, e aparece em muitos tutoriais.

## Juntar com merge
```bash
git switch main
git merge menu
```
Se `main` não andou desde a separação, ela só avança: é o **fast-forward**. Se as duas andaram, nasce um commit com dois pais.

## Juntar com rebase
```bash
git switch menu
git rebase main
```
Os seus commits são **refeitos** em cima de `main`, com códigos novos. A história fica numa linha só.

| \ | merge | rebase |
|---|---|---|
| Commits antigos | ficam como estão | são trocados por novos |
| História | mostra as duas linhas | uma linha só |
| Quando evitar | se a história ficar difícil de ler | **no que outras pessoas já baixaram** |

O rebase não junta nada em `main`: ele prepara `menu`. Depois, um merge avança `main`.

## Conflitos
Acontecem quando os dois lados mudam o mesmo trecho de formas diferentes. O Git marca o arquivo:
```
<<<<<<< HEAD
Oi
=======
Feliz ano novo
>>>>>>> festa
```
1. Escreva o texto final e apague as três marcas.
2. `git add index.html`
3. No merge, `git commit`. No rebase, `git rebase --continue`.

Para desistir: `git merge --abort` ou `git rebase --abort`.

No rebase os lados se invertem: `HEAD` é a linha de destino, e o outro lado é o seu commit.

# Desfazer
| Quero | Comando | Perde algo? |
|---|---|---|
| tirar do preparo | `git restore --staged arquivo` | não |
| jogar fora a mudança da pasta | `git restore arquivo` | **sim** |
| refazer o último commit | `git commit --amend` | troca o commit |
| voltar um commit e manter tudo preparado | `git reset --soft HEAD~1` | não |
| voltar um commit e manter só na pasta | `git reset HEAD~1` | não |
| voltar tudo | `git reset --hard HEAD~1` | **sim**, o que não tem commit |
| desfazer um commit já enviado | `git revert <código>` | não: cria outro commit |

Regra prática: **`reset` no que é só seu, `revert` no que já foi enviado.**

## O commit que sumiu
```bash
git reflog
git reset --hard <código>
```
O `reflog` anota por onde você passou, só na sua máquina. Os commits sem nome ficam ali por algumas semanas.

## Guardar pela metade
```bash
git stash        # guarda e limpa a pasta
git stash -u     # leva também os arquivos novos
git stash list
git stash pop    # devolve e tira do guardado
```
`git stash apply` devolve e mantém a cópia. `git stash drop` joga fora um guardado. `git stash clear` joga fora **todos**.

# Trabalhar com outras pessoas

## O remoto
```bash
git remote add origin <endereço>
git push -u origin main   # a primeira vez
git push                  # as seguintes
git fetch                 # traz as novidades, sem mudar a sua pasta
git pull --rebase         # traz e refaz os seus commits em cima
```
`origin/main` é a sua **lembrança** do remoto. Ela só se atualiza quando você fala com ele.

Se o envio for recusado, alguém enviou antes: traga e envie de novo. Não force o envio (`--force`) numa branch de todos, porque isso apaga o trabalho dos outros. Na sua branch, depois de um rebase, a opção mais segura é `--force-with-lease`: ela recusa se o remoto não estiver como você o viu pela última vez.

## Pull request
É o **pedido** para juntar uma branch em outra. É do site, e não do Git. Nele, outras pessoas leem a mudança, comentam e aprovam.
1. `git switch -c corrige-rodape`
2. Mude, prepare e grave.
3. `git push -u origin corrige-rodape`
4. Abra o pull request no site e explique o motivo.
5. Depois da revisão, junte, e apague a branch.

## Três jeitos de organizar
| Jeito | Como é | Serve para |
|---|---|---|
| centralizado | todos gravam em `main` | uma pessoa, ou duas |
| uma branch por tarefa | cada mudança tem a sua e entra por pull request | a maioria dos times |
| Gitflow | `main`, `develop`, e branches de recurso, versão e correção | programas com várias versões em uso |

Quem criou o Gitflow recomenda, desde 2020, algo mais simples para sites que se atualizam o tempo todo.

## Publicar um site
No GitHub: **Settings**, **Pages**, escolha a branch e a pasta. O endereço fica `usuario.github.io/repositorio`. No plano gratuito, o repositório precisa ser público. O site também é: não ponha nele nada que não possa ser visto.

## O primeiro repositório
Um bom começo é guardar ali as anotações e os exercícios dos estudos. Escreva um `README.md` que diga o que há dentro, e atualize aos poucos. O [exercício 12](#exercicios-12-o-repositorio-de-estudos) faz isso passo a passo.

# Enganos comuns
| Costuma-se ler | O certo |
|---|---|
| `git config -global` | `--global`, com dois traços |
| branches reduzem a quantidade de conflitos | elas só adiam o encontro. O que reduz conflitos é juntar cedo e em partes pequenas |
| merge e rebase servem para unir branches | o rebase refaz commits. Quem une é o merge que vem depois |
| `git stash clear` limpa **uma** alteração | limpa todas. Para uma, `git stash drop` |
| há instalador de 32 bits | a página de hoje só oferece x64 e ARM64. O último de 32 bits foi o da versão 2.48.1 |

As fontes estão em [Usos práticos e fontes](#usos-praticos-e-fontes).

## Para conferir se entendeu
1. Você editou, fez `git add` e editou de novo. O que vai no commit?
2. O erro já está no remoto. `reset` ou `revert`?
3. `git fetch` mudou algum arquivo da sua pasta?

<details>
<summary>Respostas</summary>

1. O texto da hora do `git add`. Para levar o novo, prepare de novo.
2. `revert`: desfaz sem apagar o que outras pessoas já baixaram.
3. Não. Ele só atualiza a sua lembrança do remoto, como `origin/main`.

</details>
