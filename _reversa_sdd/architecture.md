# Arquitetura — Simulador de Escala 5x2 (henrique araujo advogado)

> Gerado pelo Arquiteto (Reversa) em 2026-12-08 · nível essencial (C4 de contexto e modelo de dados embutidos).

Escala: 🟢 CONFIRMADO · 🟡 INFERIDO · 🔴 LACUNA

## 1. Legado × sistema novo

| Aspecto | Legado | Sistema novo | Motivo |
|---|---|---|---|
| Hospedagem | WordPress com tema próprio | Site estático na Vercel | Pedido do usuário; sem servidor, custo zero e publicação por Git 🟢 |
| Lógica | Scripts inline misturando cálculo e HTML | Módulo de cálculo puro (`js/calculos.js`) separado da interface (`js/app.js`) | Permite testar as fórmulas sem navegador 🟢 |
| Normas coletivas | Ausentes | Arquivo de dados (`js/convencoes.js`) com as 4 CCTs da construção civil | Diferencial pedido 🟢 |
| Contato | Formulário enviado a serviço externo | Link `wa.me` com o resumo da simulação | Sem coleta nem armazenamento de dados pessoais 🟢 |
| Analytics | GA4, Jetpack, Site Kit | Nenhum na versão 1 | Evita banner de cookies e tratamento de dados 🟢 |
| Fontes | Google Fonts (requisição externa) | Fontes de sistema na interface; marca nos SVGs do escritório | Sem requisição a terceiros 🟡 (decisão de design, revisável) |
| Testes | Não observáveis | `node --test` sobre o módulo de cálculo | Proteger as fórmulas jurídicas contra regressão 🟢 |

## 2. C4 — Contexto (resumo; diagrama em `c4-context.md`)

- **Cliente do escritório** (empresário, gestor de RH ou de obra): usa o simulador no navegador.
- **Simulador de Escala 5x2** (site estático): calcula tudo no navegador; não envia dados a servidor.
- **WhatsApp** (externo): recebe, por iniciativa do cliente, o resumo da simulação no número do escritório.
- **Vercel** (externo): hospeda e serve os arquivos estáticos.

## 3. Estrutura de arquivos

```
/
├── index.html              página única: hero, simulador (5 abas), orientação, FAQ, rodapé
├── css/estilo.css          tokens da marca e componentes
├── js/config.js            nome do escritório, OAB, WhatsApp, data de revisão
├── js/calculos.js          funções puras (sem DOM): cobertura, custo, escala, cronograma, CSV
├── js/convencoes.js        dados das CCTs (AC, RO, PB, RN) com fonte e vigência
├── js/app.js               interface: abas, leitura de campos, renderização, WhatsApp
├── assets/marca/*.svg      logotipos enviados pelo usuário
├── tests/calculos.test.js  testes das fórmulas (oráculo do legado + regras novas)
├── package.json            "type": "module" e script de teste (sem dependências)
└── vercel.json             cabeçalhos de segurança e cache
```

## 4. Modelo de dados (ERD resumido, < 5 entidades centrais)

```mermaid
erDiagram
  CENARIO ||--o{ RESULTADO : gera
  CONVENCAO ||--o{ CENARIO : "pré-preenche"
  RESULTADO ||--|| DIAGNOSTICO : resume
  CENARIO {
    string ferramenta
    json entradas
  }
  CONVENCAO {
    string uf
    string registro
    date vigenciaInicio
    date vigenciaFim
    number adicionalExtra
    json pisos
  }
  RESULTADO {
    json valores
    string[] alertas
  }
  DIAGNOSTICO {
    string texto
  }
```

Tudo vive em memória na aba do navegador. Nada é persistido. 🟢

## 5. Integrações externas

| Integração | Direção | Formato | Observação |
|---|---|---|---|
| WhatsApp (`https://wa.me/<DDI><DDD><número>?text=<texto>`) | Saída, por clique do usuário | URL com texto codificado | O botão fica oculto se `config.whatsapp` estiver vazio. O texto é limitado a cerca de 1.500 caracteres. 🟢 |
| Download CSV | Local | `text/csv` com BOM, separador `;` | Gerado no navegador 🟢 |

## 6. Requisitos de qualidade

- **Acessibilidade:** rótulos em todos os campos; abas com `role="tablist"` e navegação por teclado; contraste AA (verde #2D4A3A sobre creme #F4EFE6 = 8,5:1). 🟢
- **Responsivo:** grade de 2 colunas que vira 1 abaixo de 720 px; tabela da escala com rolagem horizontal. 🟢
- **Desempenho:** sem framework e sem dependências; página abaixo de 150 KB. 🟡 (meta)
- **Segurança:** todo texto digitado é escapado antes de ir para o HTML; CSV protegido contra fórmulas; CSP restritiva no `vercel.json`. 🟢

## 7. Dívidas técnicas do legado que não serão herdadas

- Cálculo acoplado ao HTML, sem testes. 🟢
- Fórmulas jurídicas sem verificação de limites legais (R5, R6). 🟢
- Dependência de serviço externo de formulário e de analytics. 🟢
