# Git — 20 Comandos Essenciais

> Referência rápida com exemplos práticos, organizada por categoria.

---

## 1. Configuração

### `git config`
Define opções de configuração do Git (nome, e-mail, editor, etc.) em nível local, global ou de sistema.

```bash
# Definir nome e e-mail globalmente
git config --global user.name "Gustavo Ludvig"
git config --global user.email "gu.ludvigg@gmail.com"

# Listar todas as configurações ativas
git config --list
```

---

## 2. Inicialização e Clonagem

### `git init`
Inicializa um novo repositório Git no diretório atual, criando a pasta `.git`.

```bash
# Inicializar repositório na pasta atual
git init

# Inicializar com branch principal chamada "main"
git init --initial-branch=main
```

---

### `git clone`
Copia um repositório remoto existente para a máquina local.

```bash
# Clonar repositório pelo HTTPS
git clone https://github.com/usuario/repositorio.git

# Clonar em uma pasta com nome personalizado
git clone https://github.com/usuario/repositorio.git meu-projeto
```

---

## 3. Rastreamento e Status

### `git status`
Exibe o estado atual da área de trabalho e da staging area (arquivos modificados, novos ou deletados).

```bash
# Ver status detalhado
git status

# Ver status resumido
git status -s
```

---

### `git log`
Exibe o histórico de commits do repositório.

```bash
# Histórico completo
git log

# Histórico resumido em uma linha por commit
git log --oneline --graph --all
```

---

### `git diff`
Mostra as diferenças entre arquivos modificados que ainda não foram adicionados ao stage.

```bash
# Diferenças no working directory (não staged)
git diff

# Diferenças entre dois commits específicos
git diff abc1234 def5678
```

---

## 4. Staging e Commits

### `git add`
Adiciona arquivos à staging area (prepara para commit).

```bash
# Adicionar um arquivo específico
git add src/checkin.js

# Adicionar todos os arquivos modificados/novos
git add .
```

---

### `git commit`
Registra as mudanças da staging area no histórico do repositório.

```bash
# Commit com mensagem seguindo Conventional Commits
git commit -m "feat: adiciona tela de check-in do totem"

# Commit adicionando automaticamente arquivos rastreados
git commit -am "fix: corrige validação do número do voo"
```

---

### `git stash`
Salva temporariamente mudanças não commitadas para limpar o working directory.

```bash
# Guardar mudanças com descrição
git stash push -m "WIP: tela de confirmação"

# Listar stashes e restaurar o mais recente
git stash list
git stash pop
```

---

## 5. Branches

### `git branch`
Lista, cria ou deleta branches no repositório.

```bash
# Listar todas as branches (locais e remotas)
git branch -a

# Criar uma nova branch
git branch feature/checkin-tela
```

---

### `git switch`
Troca para outra branch (comando moderno, substitui `git checkout` para navegar entre branches).

```bash
# Trocar para uma branch existente
git switch develop

# Criar e já trocar para uma nova branch
git switch -c feature/impressao-boarding-pass
```

---

### `git checkout`
Navega entre branches, restaura arquivos ou cria branches (comando clássico e multipropósito).

```bash
# Voltar para a branch main
git checkout main

# Restaurar um arquivo específico ao estado do último commit
git checkout -- src/totem.js
```

---

### `git merge`
Integra o histórico de uma branch em outra.

```bash
# Merge de feature na develop (estando na develop)
git merge feature/checkin-tela

# Merge sem fast-forward para preservar o histórico da branch
git merge --no-ff feature/checkin-tela
```

---

## 6. Repositório Remoto

### `git remote`
Gerencia as conexões com repositórios remotos.

```bash
# Adicionar um remoto chamado "origin"
git remote add origin https://github.com/usuario/prettyflights-totem-checkin.git

# Listar remotos com URLs
git remote -v
```

---

### `git push`
Envia commits locais para o repositório remoto.

```bash
# Enviar branch atual para o origin e definir upstream
git push -u origin develop

# Enviar uma tag para o remoto
git push origin v1.0.0
```

---

### `git pull`
Busca e integra mudanças do repositório remoto na branch local atual.

```bash
# Atualizar branch local com o remoto
git pull origin develop

# Pull com rebase em vez de merge
git pull --rebase origin develop
```

---

### `git fetch`
Baixa mudanças do repositório remoto sem integrá-las ao working directory.

```bash
# Buscar todas as atualizações do remoto
git fetch origin

# Buscar uma branch específica
git fetch origin release/1.0.0
```

---

## 7. Histórico e Desfazimento

### `git rebase`
Reaplica commits de uma branch sobre outra, criando um histórico linear.

```bash
# Fazer rebase da feature sobre a develop
git rebase develop

# Rebase interativo para reorganizar os últimos 3 commits
git rebase -i HEAD~3
```

---

### `git reset`
Move o ponteiro HEAD (e opcionalmente o índice/working directory) para um commit anterior.

```bash
# Desfazer último commit mantendo arquivos no stage
git reset --soft HEAD~1

# Desfazer último commit descartando todas as mudanças (cuidado!)
git reset --hard HEAD~1
```

---

### `git revert`
Cria um novo commit que desfaz as mudanças de um commit anterior, sem reescrever o histórico.

```bash
# Reverter um commit específico pelo hash
git revert abc1234

# Reverter sem abrir o editor de mensagem
git revert abc1234 --no-edit
```

---

## 8. Tags e Utilitários

### `git tag`
Marca commits específicos com identificadores (útil para versões de release).

```bash
# Criar tag anotada para a versão 1.0.0
git tag -a v1.0.0 -m "release: versão 1.0.0 do Totem de Check-in"

# Listar todas as tags
git tag -l
```

---

### `git cherry-pick`
Aplica o conteúdo de um commit específico na branch atual.

```bash
# Aplicar um commit de outra branch na branch atual
git cherry-pick abc1234

# Aplicar sem fazer commit automático (para revisar antes)
git cherry-pick abc1234 --no-commit
```

---

*Documento gerado como referência para a atividade de GitFlow — PrettyFlights Totem Check-in v1.0.0*
