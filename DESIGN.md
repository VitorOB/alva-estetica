---
name: Alva Estética Avançada
description: Linho e anil, linha de costura. O cuidado está no avesso.
colors:
  linho: "#eceae4"
  algodao: "#f8f7f3"
  anil: "#1c2541"
  ardosia: "#4e556b"
  trama: "#3a4a78"
  lavado: "#aebbd6"
  crua: "#c9c6bc"
  erro: "#9b2c2c"
typography:
  display:
    fontFamily: "Hedvig Letters Serif Variable, Hedvig Letters Serif, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.5rem, 1.55rem + 3.6vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Hedvig Letters Serif Variable, Hedvig Letters Serif, Georgia, Times New Roman, serif"
    fontSize: "clamp(2rem, 1.45rem + 2.1vw, 3.25rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Hedvig Letters Serif Variable, Hedvig Letters Serif, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.375rem, 1.2rem + 0.6vw, 1.625rem)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  body-large:
    fontFamily: "Albert Sans Variable, Albert Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.05rem + 0.3vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Albert Sans Variable, Albert Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Albert Sans Variable, Albert Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    letterSpacing: "0.01em"
rounded:
  sm: "2px"
  full: "9999px"
spacing:
  gutter: "clamp(1.25rem, 4.5vw, 5rem)"
  header: "4.5rem"
  container: "90rem"
  measure: "38rem"
components:
  button-primary:
    backgroundColor: "{colors.anil}"
    textColor: "{colors.algodao}"
    rounded: "{rounded.sm}"
    padding: "0.75rem 1.375rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.trama}"
    textColor: "{colors.algodao}"
  button-light:
    backgroundColor: "{colors.algodao}"
    textColor: "{colors.anil}"
    rounded: "{rounded.sm}"
    padding: "0.75rem 1.375rem"
    height: "3.25rem"
  button-light-hover:
    backgroundColor: "{colors.linho}"
    textColor: "{colors.anil}"
  input:
    backgroundColor: "{colors.algodao}"
    textColor: "{colors.anil}"
    rounded: "{rounded.sm}"
    padding: "0.75rem 0.875rem"
    height: "3.25rem"
  option-stitch:
    textColor: "{colors.ardosia}"
    padding: "0.75rem 0 0.875rem"
  option-stitch-active:
    textColor: "{colors.anil}"
  marker:
    backgroundColor: "{colors.lavado}"
    textColor: "{colors.anil}"
    rounded: "{rounded.sm}"
    padding: "0 0.2em"
---

# Design System: Alva Estética Avançada

## Overview

**Creative North Star: "O cuidado está no avesso"**

O sistema é um tecido de duas faces. A frente é linho cru acinzentado, calma, com fotos de pele em luz do dia, ambiente claro e texturas; é onde ficam os tratamentos, os depoimentos e o espaço. O avesso é anil, ocupa a largura toda e abriga o trabalho que sustenta o cuidado: as etapas da avaliação, a abordagem da responsável técnica, as contraindicações, o contato e o rodapé. O anil não é detalhe: ele aparece em faixas inteiras, sem moldura, e responde por algo entre 30% e 40% de cada página.

A identidade vem do linho e do tear mineiro, não de um "tema de clínica". O estado de qualquer escolha é uma linha de costura: o que está inativo é alinhavo (tracejado fino), o que está ativo ou atual é costura firme (linha contínua). Essa linguagem se repete no seletor da home, no filtro de tratamentos, no menu, nos links e no fio que liga as etapas da avaliação, de modo que o efeito de assinatura é a própria gramática do site, não um enfeite.

A densidade é baixa e o tom é sóbrio: duas famílias tipográficas, superfícies planas, cantos quase retos, nenhuma sombra decorativa, nenhum degradê. O movimento é todo em CSS, só responde a ações (trocar área, abrir menu, foco) ou acompanha a rolagem de forma contínua no fio das etapas; não há animação de entrada por seção, parallax nem rolagem suave. Recusas confirmadas: rosa-bebê com dourado, rosto de modelo em close no hero, três cartões iguais de serviço.

**Key Characteristics:**
- Duas faces: frente em linho e algodão, avesso em faixas anil de ponta a ponta.
- Estado em linha de costura: alinhavo tracejado = inativo, costura contínua = ativo.
- Serifa de baixo contraste nos títulos (peso 400), sem serifa humana no texto.
- Plano: sem sombras, sem degradês, cantos de 2px.
- Movimento só em CSS (transform, opacity, clip-path), sempre com versão para movimento reduzido.
- Conteúdo a trocar aparece como [marcador] visível, nunca como número inventado.

## Colors

Paleta comprometida de tecidos frios: linho e algodão claros, anil profundo em blocos inteiros; o calor vem só das fotos de pele.

### Primary
- **Anil** (`anil`): texto principal sobre a frente e fundo das faixas de avesso, do fechamento com formulário, do rodapé e do menu do celular. É também o fundo do botão principal e a cor da costura firme no estado ativo.

### Secondary
- **Trama** (`trama`): links sobre a frente, hover do botão anil, ícones de apoio (pino do mapa), anel de foco e cursor de digitação no claro.
- **Anil lavado** (`lavado`): o texto secundário, o fio das etapas e o anel de foco quando o fundo é anil; também a seleção de texto e, em mistura translúcida, o fundo do [marcador].

### Neutral
- **Linho** (`linho`): fundo de página e cor da barra do navegador no celular. Linho cru acinzentado, nunca creme.
- **Algodão** (`algodao`): superfícies que se apoiam sobre o linho ou o anil: depoimentos, cartão da responsável, formulário, campos, botão claro.
- **Ardósia** (`ardosia`): texto secundário, legendas, rótulos, opção de costura inativa, borda dos campos.
- **Linha crua** (`crua`): só o alinhavo tracejado e os filetes entre itens de lista. Nunca texto.
- **Erro** (`erro`): borda do campo inválido e mensagem de erro do formulário. Uso estritamente funcional.

### Named Rules
**A Regra das Duas Faces.** Seções de frente são linho (ou algodão); seções de avesso são anil e vão de borda a borda, sem moldura nem cartão. Nunca um bloco anil "flutuando" dentro da coluna.

**A Regra da Linha Crua.** A linha crua existe para o alinhavo e para os filetes. Se ela aparecer como cor de texto, está errado.

**A Regra do Calor nas Fotos.** Nenhuma cor quente na interface: nada de rosa, dourado ou bege creme. O calor é da pele nas fotografias.

## Typography

**Display Font:** Hedvig Letters Serif (com Georgia, Times New Roman, serif)
**Body Font:** Albert Sans (com ui-sans-serif, system-ui, sans-serif)

**Character:** uma serifa de baixo contraste, calorosa e levemente irregular, com cara de letra desenhada à mão, contra uma sem serifa clara e humana que se lê bem pequena no celular. Duas famílias, variáveis e hospedadas no próprio site (Fontsource), sem nenhuma fonte de sistema fazendo papel de título.

### Hierarchy
- **Display** (400, `display`): o H1 de cada página, alinhado à esquerda, com medida curta (até cerca de 12 caracteres por linha no hero).
- **Headline** (400, `headline`): títulos de seção (H2), inclusive dentro das faixas anil.
- **Title** (400, `title`): nomes de tratamento nas listas, títulos das etapas, H3.
- **Citação** (Hedvig 400, 1.5rem a 2.375rem, entrelinha folgada, -0.01em a -0.015em): depoimento principal e citação da responsável; a serifa é a voz de quem fala.
- **Body large** (400, `body-large`): o parágrafo de abertura de cada seção, em ardósia (ou anil lavado no avesso), com medida de até 38rem.
- **Body** (400, `body`): texto corrido; 500 para links e botões, 600 disponível para ênfase pontual.
- **Label** (500, `label`): rótulos curtos em caixa normal, sem caixa-alta espaçada: categoria do tratamento, títulos pequenos de bloco ("Quem cuida", "Depoimentos", "Outros tratamentos").

### Named Rules
**A Regra do Peso Único.** Títulos em Hedvig sempre no peso 400. O contraste vem do tamanho e do espaço, nunca de negrito, itálico ou palavra colorida no meio do título.

**A Regra do Rótulo que Diz Algo.** O rótulo pequeno só existe quando carrega informação (categoria, área, etapa, nome do bloco). Nunca em caixa-alta espaçada, nunca como enfeite acima de todo título.

## Layout

Grade de 12 colunas a partir de 768px, dentro de um contêiner de até 90rem com margem lateral fluida (`gutter`). As composições são assimétricas de propósito: hero com texto em 5 colunas e foto em 7 sangrando até a borda direita e o topo (o hero sobe por trás do cabeçalho de 4.5rem); seletor em 6 + 6; quem cuida com retrato em 5 colunas e cartão de algodão sobreposto nas 7 seguintes; o espaço com duas fotos em proporções diferentes (4:5 e 3:4) deslocadas; depoimento principal em 9 colunas a partir da segunda.

O ritmo vertical é generoso e varia por seção: 5rem no celular, 6rem a 7rem no desktop (py-20, md:py-24, md:py-28). Intervalos internos em degraus de 0.5rem a 1rem (mt-2, mt-4, mt-6, mt-8, mt-10, mt-14, mt-16). Texto corrido com medida máxima de 38rem; listas de resumo até 34rem.

No celular tudo vira uma coluna, com o botão principal em largura total, opções do seletor em três abas iguais de pelo menos 48px de altura, a foto do hero em 4:5 começando na dobra, e o fio das etapas na vertical. O menu do celular é um `dialog` anil que entra pela direita. Áreas seguras (`env(safe-area-inset-*)`) são respeitadas no menu e no botão flutuante. Pontos de quebra: 640px (sm), 768px (md, grade de 12), 1024px (lg, etapas lado a lado).

## Elevation & Depth

O sistema é plano. A profundidade vem da troca de superfície (algodão sobre linho, algodão sobre foto, anil de ponta a ponta) e da sobreposição de blocos: o cartão da responsável sobre a base da foto do hero, o cartão de texto sobre o retrato em "Quem cuida". Separações são filetes de 1px em linha crua, nunca sombra. A única sombra presente no build é a do botão flutuante de WhatsApp no celular, que flutua sobre conteúdo arbitrário; ela não faz parte do vocabulário do sistema e não deve ser copiada para outros elementos.

### Named Rules
**A Regra do Tecido Plano.** Nenhuma sombra, nenhum degradê, nenhum desfoque de fundo. Profundidade é camada de tecido: uma superfície sobre a outra.

## Shapes

Cantos quase retos, como etiqueta de tecido: 2px em botões, campos, marcadores e no anel de foco. O círculo aparece só em três lugares, sempre com função: retrato pequeno da responsável, nó das etapas (anel de 1.5rem com ponto central) e botão flutuante. Bordas de 1px: ardósia nos campos e nas opções de horário, linha crua nos filetes de lista e na borda do formulário sobre o linho. Fotos são retângulos sem canto arredondado, em proporções fixas (4:5, 3:2, 1:1, 3:4), recortadas por `object-position` definido no conteúdo. O alinhavo é um tracejado de 7px de traço e 5px de vão; a costura firme é a mesma linha, contínua.

## Components

### Buttons
Etiqueta de tecido: retangular, firme, sem enfeite.
- **Shape:** cantos de 2px (`rounded.sm`), altura mínima de 52px (44px no cabeçalho), texto Albert Sans 500 em 1rem, ícone à esquerda com 0.625rem de espaço.
- **Primary:** fundo anil, texto algodão (`button-primary`). É o "Agendar avaliação" em toda página.
- **Hover / Focus:** hover só em ponteiro fino, troca o anil pela trama em 200ms; foco com anel de 2px em trama (anil lavado sobre o anil) e 3px de afastamento. Ao pressionar, encolhe para 0.97 em 160ms com `ease-out`; com movimento reduzido, não encolhe.
- **Claro:** fundo algodão, texto anil, hover em linho (`button-light`). Usado sobre o anil (menu do celular).
- **Contorno:** fundo transparente com contorno interno de 1px na cor do texto e hover com 8% da cor atual.

### Links em alinhavo
- **Repouso:** sublinhado tracejado a 55% da cor do texto, peso 500, afastamento de 0.28em.
- **Hover / Foco:** o tracejado vira linha contínua na cor cheia. É o mesmo gesto do seletor, em escala de texto.
- **Cor:** trama ou anil sobre a frente; algodão ou anil lavado sobre o avesso.

### Opção em linha de costura (signature)
O componente que define o sistema. Serve ao seletor "Onde você quer cuidar?", ao filtro de tratamentos e ao menu do cabeçalho.
- **Inativa:** texto em ardósia sobre um alinhavo tracejado de 2px em linha crua.
- **Ativa / atual:** texto em anil e uma costura firme de 2px em anil que se desenha da esquerda para a direita (`scaleX` 0 a 1, 220ms, `ease-out`). O estado vem só dos atributos de acessibilidade (`aria-checked`, `aria-pressed`, `aria-current="page"`).
- **Menu do cabeçalho:** o alinhavo fica escondido em repouso e só aparece no hover e no foco; apenas a página atual mostra a costura. Assim o menu não vira uma fileira de tracejados.
- **Seletor:** grupo de opções com setas, Home e End. Ao trocar, a foto nova se revela como fio puxado (`clip-path` da esquerda para a direita, 420ms, `ease-in-out`) e os itens da lista sobem 6px com 45ms, 80ms e 110ms de intervalo. Fotos e listas ficam empilhadas na mesma célula, então nada pula. No celular, só troca de opacidade (200ms); com movimento reduzido, esmaecimento de 150ms.

### Fio das etapas (signature)
As quatro etapas da avaliação, na faixa anil, ligadas por um fio de 1px: horizontal a partir de 1024px, vertical abaixo. O alinhavo (anil lavado a 60%) fica sempre por baixo; a costura firme (anil lavado cheio) avança com a rolagem pela página (`animation-timeline: view()`, só `transform`). Sem suporte ao recurso ou com movimento reduzido, a costura já aparece pronta. Cada etapa tem um nó circular e o número em Hedvig.

### Cards / Containers
Não há grade de cartões. Os únicos contêineres são superfícies de algodão sobrepostas (cartão da responsável, formulário), sem sombra, sem canto arredondado, com 1.25rem a 3rem de respiro interno, e as faixas anil de largura total.

### Inputs / Fields
- **Style:** fundo algodão, borda de 1px em ardósia, cantos de 2px, altura mínima de 52px, texto em 16px para não disparar zoom no iPhone.
- **Focus:** anel de 2px em trama com 1px de afastamento.
- **Error:** borda e mensagem em vermelho de erro, mensagem com `role="alert"`.
- **Escolha de horário:** três caixas de 48px com borda ardósia; a marcada vira bloco anil com texto algodão.

### Navigation
Cabeçalho de 4.5rem sobre o linho: logotipo em Hedvig 1.75rem com a assinatura pequena em ardósia, menu de opções em linha de costura (0.9375rem, 500) e o botão anil "Agendar avaliação" sempre visível. No celular, o menu abre um painel anil pela direita com os itens em Hedvig 1.875rem e o botão claro no pé. O botão flutuante de WhatsApp só aparece no celular quando o botão principal e as zonas de contato estão fora da tela.

### Marcador de conteúdo
Todo dado que a clínica real precisa fornecer aparece entre colchetes e destacado: fundo de anil lavado a 45% (22% sobre o anil), cantos de 2px, com dica ao passar o mouse. Ele é parte do sistema: denuncia o que falta trocar em vez de esconder com um número inventado.

## Do's and Don'ts

### Do:
- **Do** alternar frente (linho, algodão) e avesso (anil de borda a borda) para separar o que é cuidado visível do trabalho que o sustenta.
- **Do** expressar qualquer estado de escolha com a linha de costura: alinhavo tracejado inativo, costura contínua ativa, estado lido de `aria-checked`, `aria-pressed` ou `aria-current`.
- **Do** manter títulos em Hedvig Letters Serif 400 alinhados à esquerda e o texto em Albert Sans; só essas duas famílias, hospedadas no próprio site.
- **Do** animar apenas `transform`, `opacity` e `clip-path`, em CSS, e dar a cada animação uma versão com `prefers-reduced-motion` (esmaecimento curto ou estado final pronto).
- **Do** mostrar dados ausentes como [marcador] visível.
- **Do** trocar textos, fotos, contatos e áreas apenas em `src/content/siteConfig.ts`; o mesmo sistema serve a outra clínica (estética, dermatologia, odontologia estética) sem tocar em componente.
- **Do** escolher fotos pela regra do conteúdo: pele de pessoas de 35 anos ou mais, luz do dia, recorte parcial (bochecha, mandíbula, perfil), ambientes claros e frios, texturas de tecido.

### Don't:
- **Don't** usar rosa-bebê, dourado, degradê ou sombra decorativa.
- **Don't** colocar rosto de modelo em close no hero nem montar três cartões iguais de serviço.
- **Don't** usar agulhas, seringas, pele avermelhada ou antes e depois nas fotos.
- **Don't** pôr rótulo em caixa-alta espaçada acima dos títulos, nem rótulo que não diga categoria, área, etapa ou nome do bloco.
- **Don't** destacar palavra em itálico, negrito ou cor no meio de um título.
- **Don't** adicionar biblioteca de animação, parallax, rolagem suave ou animação de entrada por seção.
- **Don't** usar a linha crua como cor de texto.
- **Don't** escrever texto, número ou preço fixo dentro de componente.
