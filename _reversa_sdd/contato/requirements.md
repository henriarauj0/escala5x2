# Contato por WhatsApp

> Gerado pelo Redator (Reversa) em 2026-12-08 · nível essencial · origem no legado: formulário de contato (`#pf-quick`), substituído por decisão do usuário.

## Visão Geral
Permite que o cliente envie ao escritório, pelo WhatsApp, o resumo das simulações que fez, sem que o site colete ou armazene dados.

## Responsabilidades
- Reunir os resumos de cada ferramenta usada.
- Montar a mensagem e o link `wa.me`.
- Permitir copiar o resumo quando não houver número configurado.

## Regras de Negócio
- O número fica em `js/config.js`; vazio → botão de WhatsApp oculto e só o botão "copiar resumo" aparece. 🟢
- Número aceito: só dígitos, com DDI 55 e DDD (12 ou 13 dígitos). 🟢
- Mensagem limitada a 1.500 caracteres; excedente cortado com "…". 🟢
- Nenhum dado é enviado sem clique do usuário; nada é gravado. 🟢

## Requisitos Funcionais

| ID | Requisito | Prioridade | Critério de Aceite |
|----|-----------|-----------|-------------------|
| RF-01 | Montar mensagem com cabeçalho e resumos | Must | Texto inclui só as ferramentas usadas |
| RF-02 | Gerar link `https://wa.me/<número>?text=<texto codificado>` | Must | Link correto em teste |
| RF-03 | Ocultar o botão sem número válido | Must | Config vazio → botão ausente |
| RF-04 | Copiar resumo para a área de transferência | Should | Mensagem de confirmação |

## Critérios de Aceitação

```gherkin
Dado número "55 (68) 99999-0000" na configuração
Quando gerar o link
Então o link é https://wa.me/5568999990000?text=...

Dado número vazio
Quando abrir a página
Então o botão de WhatsApp não aparece
```

## Prioridade (MoSCoW)

| Requisito | MoSCoW | Justificativa |
|-----------|--------|---------------|
| RF-01, RF-02, RF-03 | Must | Canal de contato escolhido |
| RF-04 | Should | Alternativa sem número |

## Rastreabilidade de Código

| Arquivo | Função / Classe | Cobertura |
|---------|-----------------|-----------|
| `js/calculos.js` | `normalizarWhatsApp`, `montarMensagem`, `linkWhatsApp` | 🟢 |
| `js/config.js` | `CONFIG.whatsapp` | 🟢 |
