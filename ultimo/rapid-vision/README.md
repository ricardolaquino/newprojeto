# Rapid Vision

Editor visual de projetos de CFTV — Portal das Câmeras.

Este projeto é a migração do editor original (construído no Lovable) para uma
arquitetura própria, sem dependência de plataformas externas de scaffolding.

## Status da migração

Estratégia: mudanças mínimas para desacoplar do Lovable e entregar valor
(app rodando, publicado, com dados) o quanto antes. Refatoração maior (ex.:
trazer `components/ui`/shadcn de volta, quebrar o `PlantaEditor.tsx` em
módulos menores) só quando houver um ganho claro e for pedida — não faz
parte do caminho crítico.

- [x] **Etapa 1** — Esqueleto do projeto (Vite + React + TanStack Router, SPA
      estática, sem `@lovable.dev/*`, sem SSR/Nitro)
- [x] **Etapa 2** — Estilos/tokens de tema migrados (`styles.css`, idêntico ao
      original). `components/ui` (shadcn) e `lib/utils.ts` (`cn()`) **não**
      migrados — confirmado que nenhum arquivo do app os usa; recriar sob
      demanda via shadcn CLI se algum dia for necessário
- [x] **Etapa 3** — Lib de domínio puro migrada (`planta.ts`, `intelbras.ts`) —
      cópia byte-idêntica ao original, validada com type-check isolado
- [x] **Etapa 4** — `PlantaEditor.tsx` migrado — cópia byte-idêntica (1591
      linhas), sem nenhuma alteração de lógica. A rota `/` agora renderiza o
      editor real (antes era só um placeholder de validação)
- [x] **Etapa 5** — Deploy: publicado na Vercel para testes rápidos (GitHub →
      deploy automático). AWS Amplify segue como plano para a versão final
      (é o mesmo Amplify que entra na Etapa 6, então o deploy definitivo
      migra pra lá quando essa etapa for ativada de verdade)
- [~] **Etapa 6** — Autenticação + banco de dados (Cognito + Amplify Data),
      lista de projetos, salvar/carregar, autosave a cada 30s + botão manual,
      um projeto por URL (`/projeto/:id`) — abrir vários ao mesmo tempo é
      abrir várias abas do navegador, sem sistema de abas dentro do app.
      **Orçamento comercial** (`/projeto/:id/orcamento`): puxa os itens do
      projeto automaticamente (câmeras agrupadas por modelo, gravador e
      central de alarme recomendados, cabo de vídeo/alarme, perímetro de
      parede), preço e mão de obra editáveis, busca num catálogo de
      acessórios (CFTV, controle de acesso, alarme, telefonia, interfonia)
      ou adiciona item avulso digitado, forma/condições de pagamento,
      validade calculada automaticamente. Cabeçalho/rodapé do orçamento vêm
      do cadastro da empresa (`/empresa`, tela nova: logo, nome, endereço,
      contato, textos do painel de vantagens e do rodapé, valores padrão de
      pagamento/validade, número inicial do projeto — definido uma vez só,
      depois só incrementa sozinho). Código escrito; falta rodar
      `npx ampx sandbox` (ou deploy) numa conta AWS de verdade — não dá pra
      provisionar isso a partir deste ambiente
- [ ] **Etapa 7** — Substituir telemetria específica do Lovable
      (`lovable-error-reporting.ts`) por algo próprio
- [ ] **Etapa 8** — Melhorias mapeadas na análise original (undo real, BOM
      estruturado, formato do `data`/`itemsJson` mais robusto, catálogo de
      acessórios maior/editável pela própria empresa, etc.) — só quando
      houver pedido/ganho claro

## Autenticação e banco de dados (Etapa 6)

Cada usuário pertence a uma empresa (`custom:companyId`, atributo do
Cognito) — é o que isola os projetos de cada empresa que assinar o
Rapid Vision (multi-tenant). Antes de rodar pela primeira vez:

```sh
npx ampx sandbox
```

Isso provisiona os recursos AWS (Cognito + banco + armazenamento) na sua
conta e gera o `amplify_outputs.json` (gitignored — cada ambiente tem o
seu). Depois disso, `npm run dev` funciona com login/salvar/carregar de
verdade. Pra criar o primeiro usuário com uma empresa vinculada, defina o
atributo `custom:companyId` ao cadastrar (via console do Cognito, por
enquanto — uma tela própria de "criar empresa" é um próximo passo natural).

**Ressalva conhecida:** o banco de dados (`Project`, `Company`, `Quote`) já
isola por empresa de verdade (`custom:companyId`). O **armazenamento do
logo** (S3) hoje só exige estar logado, sem checar a empresa — ou seja,
tecnicamente um usuário logado poderia adivinhar o caminho do logo de
outra empresa. Não é um risco grave (é só o logo, nada sensível), mas é
uma lacuna de isolamento real que vale fechar antes de vender pra várias
empresas de verdade — fica registrado como próximo ajuste de segurança.

## Stack

- React 19 + TanStack Router (roteamento por código, sem geração de arquivo)
- Vite 6 + `@vitejs/plugin-react`
- Tailwind CSS v4
- TypeScript (strict)
- ESLint (flat config) + Prettier

## Como validar localmente

Neste ambiente de migração não há acesso à internet, então a validação foi
feita com checagem de tipos isolada (arquivos de domínio) e checagem de
sintaxe TS/JSX de todo o código migrado — sem rodar o app de fato. Antes de
seguir para o deploy (Etapa 5), rode localmente para confirmar que sobe
idêntico ao original:

```sh
npm install
npm run dev
```

## Desenvolvimento

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```
