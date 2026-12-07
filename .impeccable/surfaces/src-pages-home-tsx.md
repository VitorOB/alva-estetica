---
version: 1
slug: "src-pages-home-tsx"
primary_target: "src/pages/Home.tsx"
related_targets: []
---

# Página inicial da Alva Estética Avançada

Modo: Persuade. Público: mulheres de 30 a 60 anos em BH, no celular, comparando clínicas. Ação: agendar avaliação pelo WhatsApp com o nome do tratamento. Prova: só marcadores ([nota no Google], responsável técnica com [CRM nº / RQE nº]); nada inventado. Restrições: PRODUCT.md e docs/design.md (aprovado pelo usuário em 2026-12-07).

## Direction contract

THESIS: "O cuidado está no avesso." A frente (pele, linho claro) parece natural; o avesso (avaliação, médica, contraindicações) é anil e ocupa a largura toda. Recusa o padrão da categoria: rosa e dourado, rosto de modelo em close no hero, três cartões de serviço.

OWN-WORLD: linho #ECEAE4 de fundo, algodão #F8F7F3 em superfícies, anil #1C2541 no texto e em blocos inteiros (30–40% da página), trama #3A4A78 em links e estados, anil lavado #AEBBD6 sobre o anil, linha crua #C9C6BC só no alinhavo. Hedvig Letters Serif 400 nos títulos, Albert Sans 400/500/600 no texto. Estado em linha de costura: o inativo é alinhavo tracejado, o ativo é costura contínua. Sem sombras, degradês nem cartões iguais.

STORY: em segundos a pessoa lê o desejo (se cuidar sem parecer outra pessoa), a abordagem (avaliação com dermatologista) e quem atende (Dra. [Nome], [CRM nº / RQE nº]); escolhe onde quer cuidar; abre o WhatsApp com o tratamento.

FIRST VIEWPORT: desktop 1440: texto em 5 de 12 colunas à esquerda, H1 Hedvig de cerca de 72px, botão "Agendar avaliação" anil e a prova logo abaixo; foto do braço com creme sobre linho em 7 colunas, sangrando até a borda direita e o topo; cartão da responsável sobreposto à base da foto; a faixa do seletor "Onde você quer cuidar?" aparece na dobra. Celular 375: H1 em 40px, texto, botão de largura total acima da dobra, linha da responsável, foto começando na dobra.

FORM: grounded candidate 6 of 7 (linho e tear mineiro), seed:28c84dccf0dc1098. Assinatura: seletor Rosto/Pele/Corpo com linha de costura e revelação da foto por clip-path; CSS puro, só transform, opacity e clip-path.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
