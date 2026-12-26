# Exercícios resolvidos

> Os comandos das respostas 3 a 9 são lidos desta página e executados no simulador, em testes automáticos. As outras foram conferidas à mão.
>
> Treine numa pasta de teste, ou na [demonstração da aula](/fundamentos-da-web/git-e-github/demonstracao). Nunca num projeto que importa.

# Ideias

## 1. Verdadeiro ou falso?
**Enunciado.** a) Git e GitHub são a mesma coisa. b) O commit leva tudo o que mudou na pasta. c) Uma branch é uma cópia da pasta. d) `git push` envia, e `git pull` traz. e) Um pull request é um comando do Git. f) O `.gitignore` tira do repositório um arquivo já gravado.

**Resposta.** a) falso: o GitHub hospeda repositórios Git; b) falso: só o que está preparado; c) falso: é um nome que aponta para um commit; d) verdadeiro; e) falso: é um recurso do site; f) falso: só vale para arquivos que o Git ainda não conhece.

## 2. Em que estado está?
**Enunciado.** Dê o estado de cada um: a) acabou de ser criado; b) está igual ao último commit; c) foi editado; d) foi editado e passou por `git add`.

**Resposta.** a) *untracked*; b) *unmodified*; c) *modified*; d) *staged*.

# Gravar e juntar

## 3. Um commit para cada coisa
**Enunciado.** Você criou `menu.html` e mudou `index.html`. São dois assuntos. Grave em dois commits.
```bash
echo "Início" > menu.html
echo "Oi" > index.html
```
**Resposta.** Prepare um de cada vez:
```bash
git add menu.html
git commit -m "Cria o menu"
git add index.html
git commit -m "Muda a saudação"
```

## 4. A branch da correção
**Enunciado.** Corrija a saudação numa branch chamada `corrige`, junte em `main` e apague a branch.

**Resposta.**
```bash
git switch -c corrige
echo "Olá, visitante" > index.html
git add index.html
git commit -m "Corrige a saudação"
git switch main
git merge corrige
git branch -d corrige
```
Foi um avanço direto: `main` não tinha andado.

## 5. O conflito
**Enunciado.** `main` e `festa` mudaram a mesma linha. Junte as duas.
```bash
git switch -c festa
echo "Feliz ano novo" > index.html
git add .
git commit -m "Saudação de festa"
git switch main
echo "Oi" > index.html
git add .
git commit -m "Saudação curta"
```
**Resposta.**
```bash
git merge festa
echo "Oi e feliz ano novo" > index.html
git add index.html
git commit -m "Junta as saudações"
```
Na vida real, abra o arquivo no editor, escolha o texto e apague as marcas.

# Desfazer

## 6. Preparei o arquivo errado
**Enunciado.** Você preparou `rascunho.txt` sem querer. Tire do preparo, sem apagar o arquivo.
```bash
echo "ideias" > rascunho.txt
git add .
```
**Resposta.**
```bash
git restore --staged rascunho.txt
```

## 7. O commit saiu cedo demais
**Enunciado.** Faltou um arquivo no último commit, que ainda não foi enviado. Refaça.
```bash
echo "Oi" > index.html
git add .
git commit -m "Muda a saudação e cria o rodapé"
```
**Resposta.**
```bash
git reset --soft HEAD~1
echo "Rodapé" > rodape.html
git add rodape.html
git commit -m "Muda a saudação e cria o rodapé"
```
O caminho curto é preparar o que faltou e usar `git commit --amend`.

## 8. O erro já foi enviado
**Enunciado.** O último commit quebrou o site, e já está no remoto. Desfaça sem atrapalhar ninguém.
```bash
echo "quebrado" > index.html
git add .
git commit -m "Muda a página inicial"
git push -u origin main
```
**Resposta.**
```bash
git revert HEAD
git push
```
Fora do simulador, o `revert` abre o editor para você confirmar a mensagem.

## 9. Surgiu uma urgência
**Enunciado.** Você está no meio do menu, sem nada pronto para gravar, e precisa corrigir `main` agora.
```bash
git switch -c menu
echo "pela metade" > menu.html
```
**Resposta.** O arquivo é novo, então o stash precisa do `-u`:
```bash
git stash -u
git switch main
echo "Olá, visitante" > index.html
git add .
git commit -m "Corrige a saudação"
git switch menu
git stash pop
```

# Em grupo

## 10. Merge ou rebase?
**Enunciado.** a) Sua branch, que só você usa, está atrasada em relação a `main`. b) Outra pessoa também trabalha na sua branch. c) O time quer ver na história quando cada recurso entrou.

**Resposta.** a) rebase deixa a história simples; b) merge, porque o rebase trocaria commits que a outra pessoa já tem; c) merge com `--no-ff`, que cria o commit de junção mesmo quando bastaria avançar.

## 11. O arquivo de senhas
**Enunciado.** O `.env`, com uma senha, entrou num commit e foi enviado. O que fazer, em ordem?

**Resposta.**
1. **Troque a senha.** Quem viu pode ter copiado.
2. Ponha `.env` no `.gitignore`.
3. Rode `git rm --cached .env` e grave.
4. Se for preciso limpar a história, siga o guia do GitHub e avise o time. Isso não dispensa o passo 1.

## 12. O repositório de estudos
**Enunciado.** Crie um repositório com as suas anotações e envie ao GitHub.

**Resposta.** No site, crie um repositório **vazio**, sem README. No Git Bash:
```bash
mkdir estudos
cd estudos
git init
echo "# Meus estudos" > README.md
git add README.md
git commit -m "Começa as anotações"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/estudos.git
git push -u origin main
```
Na primeira vez, o GitHub pede para entrar pelo navegador. Se você criou o repositório com README, o envio é recusado: nesse caso, use `git clone` e ponha os arquivos na pasta clonada.
