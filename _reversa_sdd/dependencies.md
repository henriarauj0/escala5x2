# Dependências — legado analisado

> Gerado pelo Scout (Reversa) em 2026-12-08. Fonte: requisições de rede registradas ao carregar a página.

| Dependência | Tipo | Uso | Necessária no simulador novo? | Confiança |
|-------------|------|-----|-------------------------------|-----------|
| WordPress 7.x (tema `palazzi-franceschini`) | Plataforma | Hospeda a página | Não: o novo será site estático na Vercel | 🟢 |
| Google Fonts: Playfair Display, Inter | Fontes | Tipografia | Não: o novo usa a tipografia própria do escritório | 🟢 |
| Google Analytics 4 / gtag (`GT-NBQNXZMP`) | Análise de tráfego | Eventos `generate_lead`, `click_telefone` | Opcional. Fica fora da primeira versão; exigiria aviso de cookies | 🟢 |
| Google Site Kit | Análise de leitura | Eventos de conteúdo | Não | 🟢 |
| Jetpack Stats (`stats.wp.com`, `pixel.wp.com`) | Estatística | Contagem de visitas | Não | 🟢 |
| wp-emoji | Utilitário WordPress | Emojis | Não | 🟢 |
| Formspree (`formspree.io/f/...`) | Serviço externo | Recebe o formulário de contato com o diagnóstico | Não: substituído por botão de WhatsApp com o resumo da simulação, sem armazenar dados | 🟢 |

## Dependências de lógica

Nenhuma biblioteca de cálculo. Todas as fórmulas são aritmética simples em JavaScript. 🟢

## Dependências normativas (fora do código, mas determinantes)

| Norma | Papel | Confiança |
|-------|-------|-----------|
| EC nº 141/2026 (Planalto) | Teto de 42 h e depois 40 h; 2 dias de repouso; prazos | 🟢 |
| Decreto nº 13.173/2026 | Divisores 210 e 200; 12x36 pela média mensal | 🟡 (lido em fonte secundária) |
| Liminar do STF, ADIs 8041 e 8042, de 12/11/2026 | 8h24 em 5 dias sem norma coletiva até 15/12/2027 | 🟡 (lido em fonte secundária; pendente de referendo) |
| Convenções coletivas da construção civil (AC, RO, PB, RN) | Adicional de hora extra, pisos, cláusulas de jornada | 🟢 (lidas na íntegra nesta sessão) |
