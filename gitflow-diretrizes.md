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
