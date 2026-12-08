# Contato por WhatsApp, Design Técnico

## Interface

| Símbolo | Assinatura | Retorno | Observação |
|---------|-----------|---------|------------|
| `normalizarWhatsApp` | `(texto)` | `string \| null` | null se inválido |
| `montarMensagem` | `(diagnostico, limite = 1500)` | `string` | |
| `linkWhatsApp` | `(numero, texto)` | `string \| null` | |

## Fluxo Principal
1. Cada ferramenta grava seu resumo em `diagnostico.<ferramenta>` ao calcular.
2. O painel "Enviar ao escritório" mostra a prévia do texto.
3. O botão abre o link em nova aba (`rel="noopener"`).

## Dependências
- Todas as ferramentas (fornecem resumos).

## Decisões de Design Identificadas

| Decisão | Evidência | Confiança |
|---------|-----------|-----------|
| WhatsApp em vez de formulário | decisão do usuário | 🟢 |
| Sem coleta de dados, sem aviso de cookies | `architecture.md` | 🟢 |

## Riscos e Lacunas
- 🟢 Número do escritório informado: (68) 99233-9449 em `js/config.js`.
