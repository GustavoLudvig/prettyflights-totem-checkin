# GitFlow — Diretrizes do Projeto

**Projeto:** PrettyFlights — Totem de Check-in  
**Versão atual:** 1.0.0  
**Estratégia de versionamento:** [Semantic Versioning 2.0.0](https://semver.org/)  
**Padrão de commits:** [Conventional Commits 1.0.0](https://www.conventionalcommits.org/)

---

## O que é GitFlow?

GitFlow é uma estratégia de ramificação (branching) para Git criada por Vincent Driessen. Ela define um modelo rígido e explícito de branches com papéis bem definidos, facilitando o trabalho em equipe, a entrega de versões e a correção de bugs em produção.

---

## Estrutura de Branches

### Branches Permanentes

| Branch    | Propósito |
|-----------|-----------|
| `main`    | Código em produção. Toda alteração aqui representa uma versão lançada. Nunca recebe commits diretos. |
| `develop` | Base de integração. Todas as features completas são mergeadas aqui antes de ir para produção. |

### Branches Temporárias

| Prefixo        | Origem    | Destino            | Propósito |
|----------------|-----------|--------------------|-----------|
| `feature/*`    | `develop` | `develop`          | Desenvolvimento de novas funcionalidades |
| `release/*`    | `develop` | `main` + `develop` | Preparação de uma nova versão para lançamento |
| `hotfix/*`     | `main`    | `main` + `develop` | Correção emergencial de bugs em produção |

---

## Semantic Versioning

O versionamento segue o padrão `MAJOR.MINOR.PATCH`:

- **MAJOR** — mudanças incompatíveis com versões anteriores
- **MINOR** — novas funcionalidades compatíveis com versões anteriores
- **PATCH** — correções de bugs compatíveis com versões anteriores

Exemplo: `1.0.0` → `1.0.1` (hotfix) → `1.1.0` (nova feature)

---

## Conventional Commits

As mensagens de commit seguem o padrão:

```
<tipo>[escopo opcional]: <descrição curta>

[corpo opcional]

[rodapé opcional]
```

### Tipos utilizados neste projeto

| Tipo       | Quando usar |
|------------|-------------|
| `feat`     | Nova funcionalidade |
| `fix`      | Correção de bug |
| `chore`    | Tarefa de manutenção (configuração, build) |
| `docs`     | Alterações em documentação |
| `refactor` | Refatoração sem mudança de comportamento |
| `test`     | Adição ou correção de testes |
| `release`  | Commit de preparação/fechamento de release |

---

## Histórico de Atividades

### Atividade 1 — Inicialização do Repositório

**Branch:** `main`

Criação da estrutura inicial do projeto com os arquivos:
- `README.md` — descrição do projeto e instruções de uso
- `package.json` — metadados e dependências do módulo Node.js
- `git-comandos.md` — referência dos 20 comandos Git essenciais
- `src/totem.js` — módulo principal do totem
- `src/boarding.js` — módulo de emissão de boarding pass
- `.gitignore` — arquivos ignorados pelo Git

**Commit:** `chore: inicializa projeto Totem de Check-in PrettyFlights`

---

### Atividade 2 — Criação da Branch Develop

**Branch:** `develop` (criada a partir de `main`)

A branch `develop` é a base de integração do projeto. Todo desenvolvimento novo parte daqui e retorna para cá antes de ser promovido à produção. A criação desta branch marca o início formal do ciclo de desenvolvimento GitFlow.

**Comando executado:**
```bash
git switch -c develop
```

---

### Atividade 3 — Desenvolvimento de Feature

**Branch:** `feature/checkin-tela` (criada a partir de `develop`)

Desenvolvimento da funcionalidade principal do totem: a tela de check-in. Esta branch agrupa todos os commits relacionados a esta feature antes de integrá-la ao fluxo principal.

Arquivos criados:
- `src/checkin.js` — leitura de código de reserva e validação de documento do passageiro
- `src/assento.js` — seleção e listagem de assentos disponíveis por classe

**Commits realizados:**
```
feat(checkin): adiciona leitura e validacao de reserva no totem
feat(assento): adiciona selecao e listagem de assentos disponiveis
```

**Comandos executados:**
```bash
git switch -c feature/checkin-tela
# ... desenvolvimento ...
git add src/checkin.js
git commit -m "feat(checkin): adiciona leitura e validacao de reserva no totem"
git add src/assento.js
git commit -m "feat(assento): adiciona selecao e listagem de assentos disponiveis"
```

---

### Atividade 4 — Integração da Feature na Develop

**Branch:** `develop`

Após a conclusão da feature, ela é integrada de volta à branch `develop` via merge sem fast-forward (`--no-ff`), preservando o histórico da branch de feature como uma unidade coesa.

**Comandos executados:**
```bash
git switch develop
git merge --no-ff feature/checkin-tela -m "feat: integra feature/checkin-tela na develop"
git branch -d feature/checkin-tela
```

---

### Atividade 5 — Criação da Release 1.0.0

**Branch:** `release/1.0.0` (criada a partir de `develop`)

A branch de release é usada para estabilizar a versão antes de ir para produção. Nela são feitos apenas ajustes finais: bump de versão, correções de última hora, atualização de changelogs. Nenhuma nova feature é adicionada aqui.

Ajustes realizados:
- Versão do `package.json` confirmada como `1.0.0`
- Atualização do `README.md` com informações finais da versão

**Comandos executados:**
```bash
git switch -c release/1.0.0
# ajustes finais...
git commit -m "release: prepara versao 1.0.0 para lancamento"
```

Após estabilização, a release é mergeada tanto na `main` quanto na `develop`:

```bash
# Merge na main (produção) com tag de versão
git switch main
git merge --no-ff release/1.0.0 -m "release: lanca versao 1.0.0 do Totem de Check-in"
git tag -a v1.0.0 -m "release: versao 1.0.0 do Totem de Check-in PrettyFlights"

# Merge de volta na develop para sincronizar ajustes
git switch develop
git merge --no-ff release/1.0.0 -m "chore: sincroniza ajustes da release/1.0.0 na develop"
git branch -d release/1.0.0
```

---

### Atividade 6 — Correção Emergencial (Hotfix)

**Branch:** `hotfix/1.0.1` (criada a partir de `main`)

Após o lançamento da v1.0.0, foi identificado um bug crítico em produção: códigos de reserva digitados com espaços em branco causavam erro de "reserva não encontrada", impedindo o check-in do passageiro.

O hotfix é criado diretamente da `main` (código em produção) para garantir que a correção não carregue código ainda em desenvolvimento que esteja na `develop`.

**Bug corrigido:** `src/checkin.js` — `lerReserva()` não normalizava espaços antes de processar o código.

**Commit realizado:**
```
fix(checkin): corrige falha ao processar codigo de reserva com espacos
```

**Comandos executados:**
```bash
git switch main
git switch -c hotfix/1.0.1
# correção aplicada em src/checkin.js
git add src/checkin.js
git commit -m "fix(checkin): corrige falha ao processar codigo de reserva com espacos"
```

---

### Atividade 7 — Integração do Hotfix

**Branch:** `main` e `develop`

O hotfix é integrado em **ambas** as branches permanentes:

1. **`main`** — para corrigir imediatamente o código em produção, com nova tag de versão `v1.0.1`
2. **`develop`** — para garantir que o bug não reapareça nas próximas versões

O PATCH version é incrementado de `1.0.0` para `1.0.1` de acordo com o Semantic Versioning.

**Comandos executados:**
```bash
# Merge na main com nova tag
git switch main
git merge --no-ff hotfix/1.0.1 -m "fix: integra hotfix/1.0.1 na main — correcao critica de check-in"
git tag -a v1.0.1 -m "fix: versao 1.0.1 — correcao critica no processamento de reservas"

# Merge na develop para sincronizar a correção
git switch develop
git merge --no-ff hotfix/1.0.1 -m "fix: integra hotfix/1.0.1 na develop"
git branch -d hotfix/1.0.1
```
