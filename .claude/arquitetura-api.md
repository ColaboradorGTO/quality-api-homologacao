# Arquitetura da API — soft-quality

Como ela se divide
1. Papel no sistema: BFF / gateway
A API não tem banco de dados nem regra de negócio pesada. Os dados e a maior parte da lógica ficam no SAP HANA, nos endpoints *.xsjs. A API recebe a chamada do React, valida, repassa ao XSJS e devolve a resposta.

2. Organização das pastas: por domínio (package by feature)
O código é separado por área de negócio, não por tipo de arquivo. Exemplos: src/Financeiro/Malotes, src/Administrativo/Vendas, src/Gerencia/....

3. Dentro de cada módulo: camadas (Controller → Service → Client)

Camada	Papel
routes	Define a URL, mas na prática todas as rotas estão em src/routes.js
controllers	Recebe a requisição HTTP e devolve a resposta
schema	Valida a entrada com Joi
services	Aplica as regras de negócio
client	Faz a chamada HTTP ao XSJS com axios



## 1. Visão geral

A API é um **BFF (Backend for Frontend) em Node.js + Express** que fica entre o frontend React (`../web`) e os serviços **SAP HANA XSJS** (endpoints `*.xsjs`). Ela quase não tem regra de negócio nem banco próprio: recebe a requisição, valida/normaliza parâmetros, repassa para o XSJS via `axios` e devolve a resposta.

| Item | Valor |
|---|---|
| Runtime | Node 24.x, ES Modules (`"type": "module"`) |
| Framework | Express 4 |
| Entrada | [src/server.js](../src/server.js) → [src/app.js](../src/app.js) → [src/routes.js](../src/routes.js) |
| Backend real | SAP HANA XSJS em `process.env.API_URL` (homologação: `API_URL_HML`) |
| Deploy | Vercel (`@vercel/node`, [vercel.json](../vercel.json)); também há [web.config](../web.config) para IIS |
| Validação | Joi (pasta `schema/` de cada módulo) |
| Arquivos | Vercel Blob (anexos), Multer em memória (upload), `node-sped-pdf` (DANFE/DANFCe) |
| Porta local | `PORT` ou `6001` |
| CI/CD | [.github/workflows/sync-producao.yml](../.github/workflows/sync-producao.yml): merge na `develope` → abre/atualiza PR no repositório de produção |

## 2. Camadas

O padrão alvo de cada módulo de domínio é:

```
src/<Dominio>/<SubModulo>/
├── routes/        # Router do Express (ver ponto de atenção 1)
├── controllers/   # Camada HTTP
├── schema/        # Schemas Joi de entrada
├── services/      # Regra de negócio / orquestração
└── client/        # Acesso ao XSJS (axios)
```

Exemplo completo: [src/Administrativo/Vendas/](../src/Administrativo/Vendas/).

| Camada | Responsabilidade | Pode | Não deve |
|---|---|---|---|
| **Bootstrap** (`server.js`, `config/axios.js`) | Subir o servidor e definir `axios.defaults.timeout = 100000` (abaixo do limite de 300 s da Vercel) | Configuração global | Conter rotas ou regra |
| **App** (`app.js`) | Montar middlewares globais: `cors`, `express.json`/`urlencoded` (100 MB), `corsMiddleware`, `body-parser` | Middlewares transversais | Lógica de domínio |
| **Middlewares** (`src/middlewares/`) | `cors.js` (headers + OPTIONS), `authMiddleware.js` (JWT), `uploadAnexo.js` (Multer, PDF/imagem, 10 MB) | Interceptar requisição | Chamar XSJS |
| **Rotas** (`src/routes.js`) | Tabela única (~990 linhas) que liga URL → método do controller | Encadear middleware por rota | Lógica |
| **Controller** | Ler `req.query/params/body`, validar com schema Joi, chamar service (ou client), mapear erro para status HTTP | Formatar resposta | Montar URL XSJS (ainda acontece nos GETs legados) |
| **Schema** (Joi) | Contrato de entrada: tipos, obrigatórios, mensagens em PT-BR | `abortEarly: false`, `stripUnknown: true` | Regra de negócio |
| **Service** | Regras e validações de negócio; recebe o client por injeção no construtor | Lançar `Error` com mensagem de domínio | Conhecer `req/res` |
| **Client** | Instância `axios.create({ baseURL: API_URL, timeout: 80000 })`, um método por endpoint XSJS | Serializar payload (`[{...}]`) | Validar ou decidir |
| **Utils** (`src/utils/`) | Funções puras (ex.: `dataFormatada`) | Ser reutilizado | Ter efeito colateral |

### Domínios (pastas em `src/`)

`Administrativo`, `Auth`, `Cadastro`, `CategoriaReceita`, `Comercial`, `Compras`, `ConferenciaCega`, `ConfiguracaoPIX`, `ContaBanco`, `Contabilidade`, `Danfe`, `DashBoard`, `DepositoLoja`, `Despesas`, `DetalheFaturas`, `Empresas`, `Expedicao`, `Financeiro`, `Funcionarios`, `Gerencia`, `Informatica`, `ListaPreco`, `LogsUsuario`, `Marketing`, `Modulos`, `Permissoes`, `Produtos`, `Promocao`, `RecursosHumanos`, `ResumoVoucher`, `ServiceLayer`, `Vendas`.

Os XSJS seguem o mesmo agrupamento: `/api/administrativo/...`, `/api/financeiro/...`, `/api/venda/...`, `/api/service-layer/...`, `/api/informatica/...`.

## 3. Fluxos

### 3.1 Escrita (POST/PUT) — padrão novo, com camadas

1. `routes.js` direciona para o método do controller (ex.: `PUT /atualiza-recebimento-venda/:id`).
2. Controller valida `req.body` com o schema Joi (`abortEarly: false`, `stripUnknown: true`).
3. Se inválido → `400 { message: 'Dados inválidos', errors: [{ field, message }] }`.
4. Controller chama o service com os campos de `value` (já limpos).
5. Service aplica regras (ex.: `IDVENDA` obrigatório) e chama o client.
6. Client faz `PUT ${API_URL}/api/administrativo/atualiza-recebimento-venda.xsjs` com o corpo em array.
7. Resposta do XSJS volta ao controller → `200` com o JSON. Exceção → `500 { error: 'Erro no servidor' }`.

### 3.2 Leitura (GET) — padrão legado, ainda majoritário

Controller lê `req.query`, troca `undefined` por `''`, valida datas com `dataFormatada`, monta a URL do XSJS com query string e chama `axios.get` direto, devolvendo `response.data`. Não passa por service nem client.

### 3.3 Login

`POST /login` → `Auth.login` repassa `usuario`, `senha`, `modulo`, `empusuario` para `/api/login-tst.xsjs`; o token gerado pelo XSJS volta ao frontend. `POST /hash-senha` gera hash argon2id. Há uma versão nova (comentada) que verifica o hash argon2 na API e migra senhas em texto puro.

### 3.4 Upload de anexo

`POST /upload-anexo-adiantamento` → `uploadAnexo.single('arquivo')` (Multer em memória, valida MIME e tamanho) → controller grava no Vercel Blob (`put`) → devolve `{ data: { path } }`.

### 3.5 DANFE

`POST /gerar-danfe` → `Danfe.gerarDanfeLocal` gera o PDF com `node-sped-pdf` a partir do XML.

## 4. Diagramas

### 4.1 Contexto

```mermaid
flowchart LR
    U[Usuário] --> W[Frontend React<br/>quality-tau.vercel.app]
    W -- HTTPS/JSON --> A[API Express<br/>soft-quality · Vercel]
    A -- axios · *.xsjs --> X[SAP HANA XSJS<br/>API_URL]
    X --> DB[(SAP HANA DB)]
    X --> SL[SAP Service Layer]
    A -- put/get --> B[(Vercel Blob<br/>anexos)]
    A -- node-sped-pdf --> P[PDF DANFE]
```

### 4.2 Camadas dentro da API

```mermaid
flowchart TB
    S[server.js<br/>+ config/axios.js] --> APP[app.js<br/>cors · json · corsMiddleware]
    APP --> R[routes.js]
    R --> MW{{middlewares<br/>uploadAnexo · authMiddleware*}}
    MW --> C[Controller]
    R --> C
    C -->|validate| SC[Schema Joi]
    C --> SV[Service]
    SV --> CL[Client axios]
    C -. GET legado .-> AX[axios direto]
    CL --> XSJS[(XSJS)]
    AX --> XSJS
```
\* `authMiddleware` existe mas está comentado em `routes.js`.

### 4.3 Sequência de uma escrita

```mermaid
sequenceDiagram
    participant F as Frontend
    participant R as routes.js
    participant C as Controller
    participant J as Schema Joi
    participant S as Service
    participant K as Client
    participant X as XSJS
    F->>R: PUT /atualiza-recebimento-venda/:id
    R->>C: putAlterarVendaRecebimento(req, res)
    C->>J: validate(req.body)
    alt inválido
        J-->>C: error.details
        C-->>F: 400 {message, errors[]}
    else válido
        J-->>C: value
        C->>S: updateVendaRecebimento(...)
        S->>K: atualizarVendaRecebimento(...)
        K->>X: PUT .../atualiza-recebimento-venda.xsjs [{...}]
        X-->>K: data
        K-->>S: data
        S-->>C: data
        C-->>F: 200 data
    end
```

### 4.4 Promoção para produção

```mermaid
flowchart LR
    D[PR mergeado em develope<br/>repo homologação] --> GA[GitHub Action<br/>sync-producao.yml]
    GA -->|rsync sem .env, *.pem, certs/| BR[branch sync/homologacao-para-producao<br/>repo produção]
    BR --> PR[PR para develope<br/>revisão manual]
```

## 5. Como criar um endpoint novo

1. Crie (ou use) `src/<Dominio>/<SubModulo>/` com `schema/`, `services/`, `client/`, `controllers/`.
2. **Client**: um método por endpoint XSJS, só HTTP.
3. **Service**: recebe o client no construtor; regras e erros de domínio.
4. **Schema**: Joi com mensagens em PT-BR.
5. **Controller**: `validate` → service → `res.status(...)`. Log com `console.error("Classe.metodo:", error.code || '', error.message)`.
6. **Rota**: registre em [src/routes.js](../src/routes.js) (é o único arquivo de rotas montado no `app`).
7. Variáveis novas vão no `.env` (nunca no código) e na Vercel.

## 6. Pontos de atenção (estado atual)

1. **Routers modulares não estão montados.** Os arquivos `*/routes/*.js` e [src/Routes/routes.js](../src/Routes/routes.js) não são importados por `app.js` nem por `routes.js`. Só valem as rotas de `src/routes.js`. Decidir: montar `Routes/routes.js` (e remover duplicatas) ou apagar os routers modulares.
2. **Sem autenticação nas rotas.** `authMiddleware` está comentado; todas as rotas são públicas para quem conhece a URL. A variável `JWT_SECRET` também não está no `.env`.
3. **CORS contraditório.** `app.js` restringe `origin`, mas `corsMiddleware` sobrescreve com `Access-Control-Allow-Origin: *`.
4. **Body parser duplicado** (`express.json` duas vezes + `body-parser`) e limite de 100 MB global.
5. **GETs montam query string por concatenação**, sem `encodeURIComponent`/`params` do axios.
6. **Login repassa senha em texto ao XSJS**; a versão com argon2 está comentada.
7. **Erros 500 às vezes devolvem `error.message`** do axios, expondo detalhes internos.
8. **Sem testes** (Jest instalado, nenhum `*.test.js`) e sem logger estruturado em uso (winston instalado, não usado).
9. Dependências instaladas e não usadas: `mysql2`, `passport`, `soap`, `swagger-*`, `rxjs`, `moment` (já existe `date-fns`), `bcrypt` (já existe `argon2`).
10. `.env` está no `.gitignore` — manter assim. Certificados (`*.pem`, `certs/`) também não devem ir para o repositório.

## 7. Fontes de boas práticas

**Express / Node.js**
- Express — Security best practices: https://expressjs.com/en/advanced/best-practice-security.html
- Express — Performance best practices: https://expressjs.com/en/advanced/best-practice-performance.html
- Express — Error handling: https://expressjs.com/en/guide/error-handling.html
- Node.js Best Practices (Goldberg et al.): https://github.com/goldbergyoni/nodebestpractices
- Node.js — Security best practices: https://nodejs.org/en/learn/getting-started/security-best-practices

**Segurança de API**
- OWASP API Security Top 10 (2023): https://owasp.org/API-Security/editions/2023/en/0x11-t10/
- OWASP Cheat Sheet — Node.js Security: https://cheatsheetseries.owasp.org/cheatsheets/Nodejs_Security_Cheat_Sheet.html
- OWASP Cheat Sheet — Password Storage (argon2id): https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
- OWASP Cheat Sheet — JWT: https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html

**Arquitetura e design**
- The Twelve-Factor App (config em variáveis de ambiente, logs, paridade de ambientes): https://12factor.net/pt_br/
- Sam Newman — Backends For Frontends: https://samnewman.io/patterns/architectural/bff/
- Martin Fowler — Service Layer: https://martinfowler.com/eaaCatalog/serviceLayer.html
- Microsoft — Web API design best practices: https://learn.microsoft.com/azure/architecture/best-practices/api-design

**Bibliotecas usadas**
- Joi: https://joi.dev/api/
- Axios (instâncias, timeout, params): https://axios-http.com/docs/instance
- Multer: https://github.com/expressjs/multer
- Vercel Functions (limites de duração): https://vercel.com/docs/functions/limitations
- Vercel Blob: https://vercel.com/docs/storage/vercel-blob
