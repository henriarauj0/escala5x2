# Inventário — Simulador de Escala 5x2 (legado analisado)

> Gerado pelo Scout (Reversa) em 2026-12-08.
> Fonte: https://www.palazzi.com.br/simulador-de-escala-5x2/#simulador, capturada com navegador sem interface (Chromium/Playwright) em 08/12/2026.
> O legado é uma página web pública de terceiros. Não há repositório de código: a análise parte do HTML renderizado e dos scripts embutidos. O código e os textos de terceiros **não** são copiados para este repositório; apenas o comportamento é descrito.

Escala de confiança: 🟢 CONFIRMADO (lido no código capturado) · 🟡 INFERIDO · 🔴 LACUNA

## 1. Natureza do sistema

| Item | Valor | Confiança |
|------|-------|-----------|
| Tipo | Página de captação (landing page) com 4 ferramentas de simulação no navegador | 🟢 |
| Plataforma | WordPress, tema próprio, modelo de página "template-simulador-escala" | 🟢 |
| Execução da lógica | 100% no navegador, JavaScript puro embutido na página (sem framework, sem chamadas de API para calcular) | 🟢 |
| Persistência | Nenhuma. Resultados ficam em memória (`window.pfEscDiag`) e só saem pelo formulário de contato ou pelo download CSV | 🟢 |
| Última revisão declarada pelo legado | 04/12/2026 (EC nº 141/2026 e Decreto nº 13.173/2026) | 🟢 |

## 2. Estrutura da página (ordem de exibição)

| # | Seção | Função | Confiança |
|---|-------|--------|-----------|
| 1 | Modal "Aviso aos clientes" | Alerta antifraude; abre 1,8 s após o carregamento, uma vez por sessão (`sessionStorage`) | 🟢 |
| 2 | Cabeçalho | Logo, menu móvel, redes sociais, idioma PT/EN | 🟢 |
| 3 | Hero | Título, chamada para simular, nota de atualização | 🟢 |
| 4 | Simulador (`#simulador`) | Quatro abas: Cobertura, Custo, Organizador de escala, Cronograma | 🟢 |
| 5 | Contato (`#contato`) | Formulário de lead (nome, telefone, e-mail, empresa, mensagem, LGPD, anexar diagnóstico) | 🟢 |
| 6 | "O que muda" | 8 cartões de pontos de adequação + alerta | 🟢 |
| 7 | Situação atual | Linha do tempo 44 h → 42 h (16/12/2026) → 40 h (16/12/2027), com fontes | 🟢 |
| 8 | Perguntas frequentes | 5 perguntas | 🟢 |
| 9 | Notícias, links internos, banner, aviso final, rodapé | Conteúdo institucional | 🟢 |
| 10 | Barra fixa móvel | "Ligar" e "Falar com advogado" | 🟢 |

## 3. Módulos funcionais identificados

| Módulo | Elementos de entrada | Saída | Confiança |
|--------|----------------------|-------|-----------|
| `cobertura` | tipo de negócio, dias de funcionamento (1–7), abertura, fechamento, nº de funcionários CLT, pessoas no pico, escala atual (6x1, 5x2, 12x36, turnos, não sei) | Nível de impacto (Alto/Moderado/Baixo), turnos necessários × capacidade, déficit ou folga, contratações estimadas, alertas | 🟢 |
| `custo` | nº de empregados, salário médio, jornada atual (≤ 44 h), adicional de hora extra (%), encargos (%) | Por fase (42 h e 40 h): capacidade perdida, hora normal antes e depois, custo com horas extras × custo de contratar, menor custo anual | 🟢 |
| `organizador` | nº de colaboradores, nomes, modo (por dia ou por turnos), abertura, fechamento, jornada diária (8 h ou 8h24), dias de funcionamento e cobertura mínima por dia | Grade semanal Trabalho/Folga por pessoa, cobertura por dia, contratações faltantes, alertas sobre domingo, exportação CSV | 🟢 |
| `cronograma` | data de publicação da emenda (padrão 16/10/2026) | Linha do tempo com 4 marcos e contagem de dias | 🟢 |
| `contato` | formulário de lead | Envio JSON ao Formspree; eventos de conversão no Google Analytics | 🟢 |
| `conteudo` | estático | Orientação jurídica, FAQ, fontes | 🟢 |

## 4. Pontos de entrada (interação)

| Elemento | Ação | Confiança |
|----------|------|-----------|
| Abas `.pf-esc-tab[data-tab]` | Troca o painel ativo | 🟢 |
| `#pf-esc-btn-cob` | Calcula a cobertura | 🟢 |
| `#pf-esc-btn-custo` | Calcula o custo | 🟢 |
| `#pf-esc-btn-escala` | Monta a escala 5x2 | 🟢 |
| `#pf-esc-btn-prazos` | Gera o cronograma | 🟢 |
| Botões do resultado de cobertura | Levam à aba de custo ou ao organizador (passando o nº de funcionários) | 🟢 |
| Botão "Baixar escala (CSV)" | Gera arquivo `escala-5x2.csv` (separador `;`, BOM UTF-8, proteção contra injeção de fórmula) | 🟢 |
| Formulário `#pf-quick` | Validação, armadilha anti-robô (campo oculto), envio | 🟢 |

## 5. Tecnologias de apresentação

| Item | Valor | Confiança |
|------|-------|-----------|
| Fontes | Playfair Display (títulos) e Inter (texto), via Google Fonts | 🟢 |
| Paleta do legado | Preto/grafite nos botões, dourado nos detalhes, fundo branco e bege | 🟢 |
| Responsividade | Grade de 2 colunas que vira 1 no celular; barra fixa no rodapé móvel | 🟡 |

## 6. Banco de dados

Ausente. 🟢

## 7. Testes

Nenhum teste observável (página de produção). 🔴 Não é possível saber se o legado tem testes internos.

## 8. Observações do Scout para as próximas fases

- A regra jurídica está espalhada entre textos e fórmulas. O Detetive precisa confrontar cada fórmula com a EC 141/2026 e com a liminar do STF de 12/11/2026, que ainda depende de julgamento do Plenário.
- O modo "por turnos" do organizador sobrepõe turnos e não trata trabalho noturno (após 22 h), intervalo para refeição nem descanso de 11 h entre jornadas.
- O legado não trata convenções coletivas específicas. Esse é o diferencial pedido para o novo simulador (construção civil).
