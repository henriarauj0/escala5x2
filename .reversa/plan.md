# Plano de Exploração — escala5x2

> Criado pelo Reversa em 2026-12-08
> Legado analisado: página pública https://www.palazzi.com.br/simulador-de-escala-5x2/#simulador (capturada em 08/12/2026).
> Objetivo: extrair comportamento e fórmulas do simulador de escala 5x2 e reconstruir um simulador próprio, com a identidade "henrique araujo advogado", publicado na Vercel.
> Marque cada tarefa com ✅ quando concluída.

---

## Fase 1: Reconhecimento 🔍

- [x] ✅ **Scout** — Mapeamento da estrutura da página e das tecnologias
- [x] ✅ **Scout** — Análise de dependências externas (scripts, fontes, serviços)
- [x] ✅ **Scout** — Identificação de pontos de entrada (abas, botões, formulário)

## Decisão de organização das specs 🗂️

> Entre o Scout e o Arqueólogo, o Reversa pergunta como organizar as specs. A escolha fica em `.reversa/config.toml`, seção `[specs]`.

## Fase 2: Escavação 🏗️

> Preenchida com os módulos reais após o Scout.

- [x] ✅ **Arqueólogo** — Análise do módulo `cobertura`
- [x] ✅ **Arqueólogo** — Análise do módulo `custo`
- [x] ✅ **Arqueólogo** — Análise do módulo `organizador`
- [x] ✅ **Arqueólogo** — Análise do módulo `cronograma`
- [x] ✅ **Arqueólogo** — Análise do módulo `contato`
- [x] ✅ **Arqueólogo** — Análise do módulo `conteudo`

## Fase 3: Interpretação 🧠

- [x] ✅ **Detetive** — Regras de negócio implícitas e confronto com a EC 141/2026, o Decreto 13.173/2026 e a liminar do STF
- [x] ✅ **Detetive** — Regras específicas da construção civil (CCTs de AC, RO, PB e RN)
- [x] ✅ **Arquiteto** — Arquitetura do simulador novo (site estático na Vercel) e integrações (WhatsApp)

## Fase 4: Geração 📝

- [x] ✅ **Redator** — Specs SDD por feature (requirements, design, tasks)

## Fase 5: Revisão ✅

- [x] ✅ **Revisor** — Revisão cruzada das specs e relatório de confiança
- [x] ✅ **Revisor** — Resolução de lacunas com o usuário (3 perguntas respondidas em `_reversa_sdd/questions.md`)

---

## Construção (ciclo forward)

- [x] ✅ **Coding** — Implementar o simulador a partir das specs (HTML, CSS e JavaScript sem dependências)
- [x] ✅ **Testes** — Testes automatizados das fórmulas e teste visual no navegador
- [x] ✅ **Deploy** — Configuração para a Vercel (`vercel.json`) e instruções de publicação
