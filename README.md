# Simulador de Escala 5x2 · Henrique Araujo Advogado

Site estático (HTML, CSS e JavaScript, sem dependências) que ajuda clientes a medir o impacto da EC 141/2026: cobertura da equipe em 5x2, custo da redução para 42 h e 40 h, sugestão de escala com rodízio de domingos, linha do tempo dos prazos e predefinições das convenções da construção civil (AC, RO, PB e RN). Nenhum dado é coletado; o contato é feito por um link do WhatsApp com o resumo da simulação.

As especificações que deram origem ao código estão em `_reversa_sdd/` (engenharia reversa com o Reversa). As lacunas abertas estão em `_reversa_sdd/gaps.md`.

## Estrutura

| Caminho | Conteúdo |
|---|---|
| `index.html` | Página única |
| `css/estilo.css` | Identidade visual (verde #2D4A3A, creme #F4EFE6, marrom #3B2A20) |
| `js/config.js` | Nome, WhatsApp, OAB e data de revisão |
| `js/calculos.js` | Fórmulas (funções puras, testadas) |
| `js/convencoes.js` | Dados das convenções coletivas |
| `js/app.js` | Interface |
| `tests/` | Testes com `node --test` |
| `vercel.json` | Cabeçalhos de segurança e cache |

## Configurar o WhatsApp

Edite `js/config.js` e preencha `whatsapp` com o número do escritório com DDD, por exemplo `'(68) 99999-0000'`. Enquanto o campo estiver vazio, o botão de WhatsApp fica oculto e só aparece o botão "Copiar resumo".

## Rodar os testes

```bash
npm test
```

## Ver no computador

```bash
npx serve .
```

## Publicar na Vercel

1. Acesse https://vercel.com e entre com a conta do GitHub.
2. Clique em **Add New… → Project** e importe o repositório `escala5x2`.
3. Em **Framework Preset**, escolha **Other**. Deixe **Build Command** vazio e **Output Directory** como `.` (raiz).
4. Clique em **Deploy**. Ao final, a Vercel mostra o endereço público (`*.vercel.app`).
5. Para usar domínio próprio, abra o projeto, vá em **Settings → Domains**, adicione o domínio e siga as instruções de DNS.
6. Cada novo commit no branch configurado como produção publica uma nova versão automaticamente.

Pela linha de comando, como alternativa:

```bash
npx vercel --prod
```

## Manutenção do conteúdo jurídico

Revise `index.html`, `js/calculos.js` (textos dos alertas e marcos) e `js/convencoes.js` sempre que houver decisão do Plenário do STF nas ADIs 8041 e 8042, nova regulamentação ou nova convenção coletiva. Atualize `CONFIG.revisao` em `js/config.js` com a data da revisão.
