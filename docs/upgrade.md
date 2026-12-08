# Upgrade visual da Alva: Parte 1 (análise e protótipo)

Status: Parte 1 aprovada em 2026-12-08. Parte 2 construída (ver seção 9). O protótipo e a fonte mono como dependência de desenvolvimento continuam no projeto.

## 1. Skills

**Instaladas que se aplicam a este trabalho:**
- impeccable
- frontend-design
- emil-design-eng
- animate
- improve-animations
- review-animations
- find-animation-opportunities
- remove-animations
- choreograph
- animation-performance
- mobile-native
- pick-ui-library
- apple-design
- break-ui

As skills GSAP também estão instaladas, mas não entram: o efeito é um canvas 2D sem biblioteca, como pede o prompt.

**Lidas e seguidas na Parte 1:**
- **impeccable:** contexto do projeto (PRODUCT.md, DESIGN.md, contrato da home), roteiro de trabalho novo e piso de qualidade (craft floor).
- **animation-performance:** custo por quadro, laço `requestAnimationFrame` sem estado do React, pausa fora da tela e orçamento de 8 ms em telas de 120 Hz.

**Ficam para a Parte 2:**
- **animate:** curvas e durações da respiração e da troca de abas.
- **mobile-native:** toque, áreas seguras e `<dialog>` no celular.
- **emil-design-eng:** botão em pílula e estados.
- **pick-ui-library:** confirmar que nenhuma biblioteca se justifica.
- **critique e polish da impeccable:** no fim.

### Onde a skill discorda do prompt (sigo o prompt)

| Regra da impeccable | O que o prompt pede | Como vai ficar |
|---|---|---|
| Rótulo acima do título é proibido | Rótulos pequenos em mono | Uso o rótulo, sempre dizendo algo concreto: nome da figura, categoria ou seção. Não entra mais um rótulo além do que já existe. |
| Numeração de seção só quando a ordem informa algo | "01 / Tratamentos" | Entra, discreta, no lugar do rótulo atual de cada seção. |
| Mono como "fantasia" técnica é recusada | Fonte mono nos rótulos | Mono só em legendas de figura, numeração e rótulos. Nunca em texto corrido. |
| Modal para tarefa que não precisa interromper é recusado | Modal "Por onde quer começar?" | Entra com `<dialog>` nativo e abre só quando a pessoa pede, nunca sozinho. |
| DESIGN.md: não destacar palavra no meio de um título | Marca-texto em pincel atrás de uma palavra | Uma única vez, no título do hero. |
| DESIGN.md: sem biblioteca de animação nem animação de entrada | Fios que respiram e "costuram" ao aparecer | Canvas sem biblioteca. A costura acontece uma vez, no primeiro desenho da figura. |

## 2. Lighthouse do site atual

Medido em 2026-12-08, em modo celular, no site publicado. A API sem chave do PageSpeed estava sem cota, então rodei o Lighthouse direto.

| Página | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Início | 90 | 100 | 100 | 100 | 2,8 s | 250 ms | 0 |
| Contato | 98 | 100 | 100 | 100 | 1,6 s | 140 ms | 0 |

A página inicial já está acima de duas metas: LCP de 2,8 s (meta: 2,5 s) e TBT de 250 ms (meta: 200 ms). A Parte 2 precisa melhorar esses números, não só manter.

## 3. Conceito e efeito de assinatura atuais

- **Conceito:** "O cuidado está no avesso". A frente, em linho claro, é a pele e o resultado discreto. O avesso, em faixas anil de borda a borda, é o trabalho que sustenta o cuidado: avaliação, médica, contraindicações.
- **Linguagem de estado:** alinhavo tracejado quando inativo, costura contínua quando ativo.
- **Efeito de assinatura atual:** o seletor "Onde você quer cuidar?" (Rosto, Pele, Corpo). A opção passa de alinhavo a costura, e a foto se revela como um fio puxado. Uma segunda presença, mais discreta, é a costura que avança nas etapas da avaliação conforme a página rola.

## 4. Protótipo

**Como abrir:**
1. Na pasta do projeto, rode `npm run dev`.
2. Abra `http://localhost:5173/prototipos/fios.html`.

O arquivo precisa do servidor do Vite para carregar as fontes; abrir direto pelo explorador não funciona.

**Arquivos:**
- `prototipos/fios.js`: o motor.
- `prototipos/fios.html`: a página de teste.

O motor já está escrito para ser portado para um componente React.

**O que a página mostra:**

1. **Fig. 01, Perfil (hero):**
   - rosto de perfil, pescoço e ombros, com cerca de 1.250 fios;
   - o corpo sai pela base do quadro, como na foto atual;
   - sem olhos nem boca desenhados: o perfil aparece pela direção dos fios, o que evita a "cara de boneco".
2. **Fig. 02, Corporal:**
   - uma superfície abstrata, uma curva longa de pele ou de linho, com 720 fios;
   - o botão "fundo do painel" mostra a mesma figura sobre o anil, como ficaria em Injetáveis.

**Como o motor funciona:**
- Cada parte do corpo é um volume com espinha Catmull-Rom em 3D. Largura, profundidade da frente e profundidade de trás variam ao longo dela, e há relevos estreitos para nariz, lábios e queixo.
- Os fios são sorteados com semente fixa, então o desenho é sempre igual.
- Perspectiva leve num canvas 2D, sem biblioteca. O lado de trás fica oculto.
- Os fios ficam em 3 níveis de espessura e opacidade, e cada nível sai num único `stroke()` por quadro.
- A figura respira devagar (ciclos de 11, 14 e 17 s) e acompanha o mouse com suavização.

**Regras de desempenho do prompt, já implementadas:**
- pausa fora da tela (IntersectionObserver) e com a aba escondida;
- devicePixelRatio limitado a 1,65;
- no toque, não segue o dedo, só respira;
- com `prefers-reduced-motion`, desenha a figura uma vez, parada. Testado: nenhum quadro de animação, figura completa na tela.
- extra: num canvas pequeno, a quantidade de fios cai proporcionalmente, para o desenho não empastar no celular.

**Medições:**
- 1,3 a 2,7 ms por quadro num computador, sem limitar a CPU. Num celular médio, estimo de 4 a 4,5 vezes isso: de 6 a 11 ms, dentro dos 16 ms de 60 Hz.
- No celular, como a figura só respira, a Parte 2 vai desenhar a 30 quadros por segundo.

**Capturas:**
- `docs/upgrade/prototipo-hero-1440.png`
- `docs/upgrade/prototipo-hero-375.png`
- `docs/upgrade/prototipo-corporal-1440.png`
- `docs/upgrade/prototipo-corporal-anil.png`: feita antes de corrigir o contraste dos rótulos sobre o anil; o arquivo já está corrigido.

**O que aprendi testando:**
- Fios em anéis horizontais deixam o rosto em degraus e o corpo com cara de manequim. Fios longos, descendo pela superfície, lêem como pele e cabelo.
- O corpo inteiro visto de costas virou "roupa no cabide", mesmo com fios em diagonal. Por isso as categorias usam superfícies abstratas, como o prompt prevê, e a figura humana fica só no hero, onde funciona.

## 5. Decisão: os fios viram o efeito de assinatura

Sim. Só pode haver um, e o atual sai do papel de assinatura.

**Reforça a mensagem da clínica?** Sim, mais que o seletor atual:
- "Fio" já é o material da marca: costura, alinhavo, linho e o avesso.
- Conversa com a pele e com os fios de sustentação.
- Um rosto feito só de fios, sem traços de modelo, diz o que o título promete: o cuidado segue a forma de quem já é a pessoa, sem desenhar outra por cima.

**O efeito atual fica discreto:**
- A linguagem de costura (tracejado inativo, contínuo ativo) continua como sistema de estado, agora nas abas.
- A costura das etapas que avança com a rolagem fica.
- A revelação da foto por fio puxado sai junto com o seletor Rosto, Pele e Corpo, que dá lugar às abas.

**Como fica no celular:**
- A figura vem depois do botão, abaixo da primeira dobra, em proporção 4:5.
- Só respira; não segue o dedo.
- Menos fios, a 30 quadros por segundo.
- O HTML pré-renderizado já traz uma imagem estática da mesma figura, então nada pula e a página não depende do JavaScript para ter imagem.

**Atrasa o acesso ao botão de agendar?** Não:
- O título, o texto e o botão continuam antes da figura no HTML e na tela, em 375 e em 1440.
- O canvas carrega depois que a página fica interativa (em segundo plano, quando o navegador está livre) e só quando a figura está na tela.
- O LCP passa a ser o título ou a imagem estática leve, no lugar da foto atual de 120 KB, o que deve baixar o LCP de 2,8 s.

## 6. O que entra, onde, e o que fica de fora

### Item 2: seletor de tratamentos em abas (página inicial)

**Onde:** substitui "Onde você quer cuidar?". As abas são Facial, Corporal, Injetáveis e Laser, as mesmas categorias de /tratamentos. Isso acaba com as duas classificações diferentes que a crítica anterior apontou.

**Acessibilidade:** `role="tablist"`, setas, Home e End. O estado ativo usa a linha de costura.

**Fundo e figura por aba** (variáveis CSS por `data-atual`, só com a paleta da Alva):

| Aba | Fundo | Figura |
|---|---|---|
| Facial | algodão | close do perfil do hero, no rosto inferior |
| Corporal | lavado bem claro | a curva longa do protótipo |
| Injetáveis | anil, fios em lavado | superfície com um volume suave |
| Laser | linho mais escuro, puxado para o tom cru | superfície lisa atravessada por uma faixa de fios paralelos, como um feixe |

**Conteúdo:** a figura, o texto e a lista de tratamentos da aba trocam juntos e vêm do siteConfig.ts.

**WhatsApp:**
- Cada tratamento mantém o próprio "Agendar avaliação", com o nome do tratamento na mensagem.
- O painel ganha "Agendar avaliação" com a categoria na mensagem, por exemplo: "Olá! Gostaria de agendar uma avaliação para tratamentos faciais."

### Item 3: acabamento editorial

| Ideia | Entra? | Onde |
|---|---|---|
| Rótulos em mono ("FIG. 01 / Perfil") | Sim | Legendas das figuras e rótulos de seção |
| Numeração de seção ("01 / Tratamentos") | Sim, discreta | No lugar do rótulo atual de cada seção da home |
| Marcas de registro "+" nos cantos | Sim | Só nos quadros das figuras em fios |
| Divisórias finas | Já existem | As linhas cruas continuam |
| Marca-texto em pincel atrás de uma palavra | Sim, uma vez | "outra pessoa", no título do hero, em lavado translúcido, com `clip-path` irregular |
| Botão em pílula com círculo e seta que gira no hover | Sim | Só nos links de navegação, como "Ver tratamentos" e "Conheça a clínica". Os botões de WhatsApp ficam como estão, com o ícone reconhecível. |
| Frase gigante no rodapé | Sim | "O cuidado está no avesso." em Hedvig, no rodapé anil |
| Textura de papel com grão | Sim, só no fundo das seções | Imagem de ruído pequena (cerca de 3 KB) repetida, sem camada fixa por cima da página. Testo a rolagem no celular. |
| Relógio ao vivo no cabeçalho | Não | Pedido seu: não agrega |

### Item 4: modal "Por onde quer começar?"

- `<dialog>` nativo, aberto pelo link "Não sabe por onde começar?" no hero e no painel das abas.
- Os botões de WhatsApp atuais continuam abrindo o WhatsApp direto, sem passar pelo modal.
- Opções em blocos de escolha: Facial, Corporal, Injetáveis, Laser e "Ainda estou em dúvida".
- Ao enviar, monta a mensagem ("Olá! Gostaria de começar por tratamentos faciais.", ou a mensagem de dúvida) e abre o WhatsApp com `encodeURIComponent`, em nova aba, com `rel="noopener"`.
- Esc fecha. O foco volta para o link que abriu.
- Embaixo do botão: "Seus dados vão direto para a conversa no WhatsApp e não ficam guardados no site."

### Fica de fora

- As cores da referência (verde-sálvia e verde-limão). A paleta continua linho, algodão, anil, trama, lavado e cru.
- O relógio ao vivo.
- Seguir o dedo no toque.
- Figuras humanas inteiras nas categorias, que viravam manequim.
- Qualquer biblioteca de animação ou de 3D.

## 7. Fontes

**Proposta:** Fragment Mono, peso 400, só para rótulos e legendas.

- **Peso:** o arquivo latino inteiro tem 25 KB. Reduzido aos caracteres usados (maiúsculas com acento, números, `.`, `/` e espaço), deve ficar entre 4 e 6 KB.
- **Carregamento:** sem preload, com `font-display: swap`.
- **Por que essa:** desenho neutro, sem cara de terminal. Combina com a Albert Sans, e não é uma das mono que todo site gerado por IA usa.

**Limite de famílias:** é a terceira família. Justifico pelo prompt: peso único, só os caracteres usados, só para rótulos.

**Limite de pesos:** o site hoje usa 3 pesos (Hedvig 400, Albert 400 e 500). Com a mono em 400 ficam 4, dentro do limite.

**Alternativa sem fonte nova:** rótulos em Albert Sans maiúscula com números tabulares, custo zero. O efeito editorial fica mais fraco.

## 8. Plano técnico da Parte 2

**Componente `Fios`:**
- Roda só no navegador e é importado sob demanda, quando a figura entra na tela e o navegador está livre.
- No HTML pré-renderizado vai uma imagem WebP da mesma figura, na pose de repouso. Ela é gerada no build pelo mesmo motor, com um script que monta um SVG e o converte com sharp.
- A imagem tem as mesmas proporções do canvas: sem salto de layout e com fallback sem JavaScript.

**Conteúdo no siteConfig.ts:** textos das abas, legendas "FIG.", textos do modal e a frase do rodapé.

**Metas de desempenho:**
- Hero sem a foto pesada, para baixar o LCP.
- Divisão do JavaScript por página e motor fora do pacote inicial, para baixar o TBT.
- O motor deve pesar uns 4 KB comprimido.

**Testes no fim, com o bloco 6 completo:**
- Lighthouse antes e depois, lado a lado;
- rolagem do grão no celular;
- crítica e polimento da impeccable.

## 9. Parte 2: o que foi construído

### Arquivos novos
- `src/lib/fios.ts`: o motor, portado do protótipo para TypeScript.
- `src/lib/fios-meta.ts`: proporção e cor de cada figura, sem carregar o motor.
- `src/lib/fios-worker.ts`: monta a figura num Web Worker. A do perfil leva cerca de 90 ms num computador e travaria o celular.
- `src/lib/fios-cliente.ts`: a parte do navegador, carregada sob demanda.
- `src/components/Fios.tsx`: a figura (imagem estática, canvas por cima, marcas "+" e legenda).
- `src/components/CareTabs.tsx`: os tratamentos em abas.
- `src/components/StarterDialog.tsx`: a janela "Por onde quer começar?".
- `src/components/PillLink.tsx`: o link em pílula.
- `scripts/gerar-figuras.mjs`: gera as imagens estáticas (AVIF e WebP) e a textura de grão.
- `src/assets/fonts/fragment-mono-sub.woff2`: a Fragment Mono reduzida (12 KB).

### Saíram
- O seletor Rosto, Pele e Corpo (`CareSelector.tsx`), o CSS e as animações dele.
- A lista `areas` e o filtro `?area=` de /tratamentos. O campo `areas` de cada tratamento continua, porque define os "relacionados".
- A foto do hero.

### Como a figura carrega
1. O HTML já vem com a imagem estática da figura, na mesma pose do canvas. Nada pula e a página funciona sem JavaScript.
2. O motor só liga depois da primeira interação (mouse, toque, rolagem ou tecla), quando a figura está perto da tela e o navegador está livre. Até lá a imagem é idêntica.
3. O canvas desenha a pose de repouso, troca de lugar com a imagem e começa a respirar aos poucos, em 3 s.
4. Fora da tela ou com a aba escondida, para.
5. No toque, desenha a 30 quadros por segundo e não segue o dedo.
6. Com movimento reduzido, nada disso carrega e fica a imagem.

### Lighthouse, celular: antes e depois

| Página | Medição | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| Início | Antes (publicado) | 90 | 100 | 100 | 100 | 2,8 s | 250 ms | 0 |
| Início | Depois (local) | 98 | 100 | 100 | 100 | 1,75 s | 140 ms | 0 |
| Contato | Antes (publicado) | 98 | 100 | 100 | 100 | 1,6 s | 140 ms | 0 |
| Contato | Depois (local) | 98 | 100 | 100 | 100 | 1,65 s | 121 ms | 0 |

Os números "depois" são a mediana de 5 rodadas contra o build servido localmente, porque a nova versão ainda não está publicada. A página de contato não mudou e serve de controle: os resultados locais dela variam de 79 a 241 ms de TBT. Medir de novo depois de publicar.

O que baixou o TBT:
- A figura é montada no Web Worker.
- O canvas só liga depois da primeira interação.
- `content-visibility: auto` nas seções abaixo da dobra.
- `text-wrap: balance` só em h1 e h2.

### Peso da página inicial
- Carga inicial: 269 KB em 375 px e 384 KB em 1440 px.
- Página inteira rolada: 362 KB em 375 px e 591 KB em 1440 px.
- Maior imagem: 89 KB, a foto do tecido na seção "Um lugar calmo", em 1440 px.
- A figura do hero tem 80 KB em AVIF no computador; no celular, 24 a 42 KB.
- O motor soma uns 9 KB comprimidos e só chega depois da interação.

### Capturas
- `final-home-1440.png`
- `final-home-375.png`
- `final-home-inteira-1440.png`
- `final-aba-injetaveis.png`
- `final-janela-375.png`
