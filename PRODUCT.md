# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + TypeScript + Vite + Tailwind CSS + React Router, no padrão dos outros demos do autor (ver ../projeto-09: build com entry-server + scripts/prerender.mjs gerando HTML estático por rota). Deploy na Vercel. Biblioteca de animação escolhida na Parte 2 conforme o efeito de assinatura aprovado.

## Users

Primário: mulheres (e alguns homens), em geral 30–60 anos, de renda alta, em Belo Horizonte e região, que querem cuidar da pele e do rosto sem ficar com aparência artificial. Muitas nunca fizeram injetáveis ou tiveram uma experiência ruim antes. Chegam pelo Instagram, por indicação ou pelo Google, quase sempre no celular, e comparam duas ou três clínicas antes de chamar no WhatsApp.

Secundário (uso do demo): donos de clínicas de estética, dermatologia, harmonização e odontologia estética que hoje só têm Instagram ou página de links, e recebem este demo do autor como proposta.

## Product Purpose

Site institucional da Alva Estética Avançada, clínica fictícia de Belo Horizonte com tratamentos faciais, corporais, injetáveis (toxina, preenchimento, bioestimulador) e laser, sob responsabilidade técnica de uma médica dermatologista. Sucesso: a pessoa entende em segundos que ali há avaliação individual e resultado natural, confia em quem atende e agenda a avaliação pelo WhatsApp já com o nome do tratamento.

Uso real: peça de portfólio do autor (Vitor Otávio) e base entregue a clínicas reais com textos, fotos e contato trocados. A estrutura precisa servir a estética, dermatologia e odontologia estética só trocando conteúdo.

## Positioning

Clínica dirigida por médica dermatologista: todo tratamento começa por uma avaliação individual, e o plano é desenhado para preservar a expressão da pessoa.

## Capabilities and Constraints

- Páginas: Início, Tratamentos (filtro Facial / Corporal / Injetáveis / Laser), 6 páginas de tratamento, A clínica, Como funciona a avaliação, Contato, 404.
- 6 tratamentos: toxina botulínica, preenchimento com ácido hialurônico, bioestimulador de colágeno (injetáveis), 1 facial, 1 corporal, 1 laser.
- Contato só por WhatsApp (5531993628211 no demo): botão por tratamento com o nome na mensagem, botão flutuante no celular, formulário curto (nome, tratamento, melhor horário) que monta a mensagem. Nada é guardado.
- Todo o conteúdo em src/content/siteConfig.ts. Nenhum texto fixo em componente.
- Fotos do Unsplash por URL: pele, texturas, ambiente claro. Sem agulhas, seringas, pele avermelhada ou rostos famosos.
- Um único efeito de assinatura. Pré-renderização estática por rota (meta tags no HTML).
- Rodapé: "Site desenvolvido por Vitor Otávio" com link para https://vitorportfolio-sites.vercel.app

## Brand Commitments

- Nome: Alva Estética Avançada. Cidade: Belo Horizonte, MG (fictícia, escolhida pelo autor).
- Idioma: português do Brasil. Tom acolhedor, seguro, sem promessa de resultado.
- Sofisticado e sem cara de site feito por IA. Evitar rosa-bebê com dourado.

## Evidence on Hand

Nenhuma. Clínica, equipe, depoimentos e textos são fictícios e marcados como tal no siteConfig.ts e no rodapé. Proibido inventar: nota no Google, número de atendimentos, prêmios, preços, número de sessões, tempo de resultado, fotos de antes e depois. Usar marcadores visíveis ([nota no Google], [valor sob avaliação], [nº de sessões indicado na avaliação], [Nome], [CRM nº / RQE nº]).

## Product Principles

1. Avaliação antes de procedimento: o site vende a consulta, nunca o resultado.
2. Quem cuida aparece: a responsável técnica, com registro, está visível desde a primeira tela.
3. Discrição é o luxo: pouco texto, nada de promoção, fotos calmas.
4. O caminho até o WhatsApp é curto em qualquer página.
5. Fácil de entregar: trocar conteúdo não exige mexer em componente.

## Accessibility & Inclusion

WCAG AA de contraste, foco visível, navegação por teclado, prefers-reduced-motion respeitado, fluido em celulares fracos (Lighthouse mobile 90+ nas quatro notas).
