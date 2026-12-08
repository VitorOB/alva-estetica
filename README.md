# Alva Estética Avançada (site de demonstração)

Site de clínica de estética e dermatologia, feito para servir de base a clínicas reais
(estética, dermatologia, odontologia estética) trocando só o conteúdo.
A clínica, a equipe, os depoimentos e os textos são **fictícios**.

React + TypeScript + Vite + Tailwind CSS + React Router. Cada página é gerada como HTML
estático no build (título, descrição, Open Graph e dados estruturados já no arquivo), para
o preview do WhatsApp e do Instagram funcionar.

## Rodar no computador

```bash
npm install
npm run dev        # desenvolvimento: http://localhost:5173
npm run build      # gera a pasta dist/ (confere H1, alt das imagens e links de WhatsApp)
npm run preview    # serve a dist/ como a Vercel serve: http://127.0.0.1:4310
```

## Trocar o conteúdo

**Tudo fica em um arquivo só: `src/content/siteConfig.ts`.** Nenhum texto está dentro dos componentes.

- `site.url`: o endereço final do site (usado na URL canônica, no sitemap e no Open Graph).
- `demo.isDemo`: mude para `false` na clínica real (some o aviso de "fictício" do rodapé).
- `business`: nome, cidade, endereço, e-mail, Instagram, link do mapa, horários.
  `schemaType` define o tipo do Google: `MedicalClinic` (médica), `HealthAndBeautyBusiness`
  (biomédica, esteticista) ou `Dentist` (odontologia).
- `responsible`: nome, registro (CRM/RQE, CRBM ou CRO), foto, frase e formação.
- `proof`: nota e número de avaliações do Google. **Use só números reais.**
- `treatments`: cada tratamento com resumo, indicações, contraindicações, sessão, cuidados,
  dúvidas e foto. Para incluir um novo, copie um bloco inteiro e mude o `slug` (vira o endereço
  `/tratamentos/slug`). A página, o filtro, o seletor da home, o sitemap e o formulário se
  atualizam sozinhos.
- `areas`: as opções do seletor "Onde você quer cuidar?" da home.
- `testimonials`: só depoimentos autorizados por escrito, sobre o atendimento.
- `beforeAfter`: desligado. Leia o comentário antes de usar.

Tudo o que está entre `[colchetes]` aparece destacado no site: é um marcador para trocar.

## Trocar o WhatsApp

Em `business.whatsapp`, coloque só números, com 55 e o DDD (ex.: `5531999998888`),
e ajuste `business.whatsappDisplay` (o número como aparece escrito).
As mensagens prontas ficam em `whatsappMessages`.

## Trocar as fotos

**Opção 1: Unsplash.** Em `photos`, troque o `src` pelo endereço da foto
(`https://images.unsplash.com/photo-...`, sem nada depois do `?`), o `alt` (descrição em
português) e `width`/`height` (proporção original). O tamanho e o formato WebP são
pedidos pela própria URL.

**Opção 2: fotos da clínica (recomendado para a entrega).**

1. Coloque as fotos originais em `fotos-originais/` (jpg, png, webp...).
2. Rode:
   ```bash
   npm run otimizar-imagens
   ```
   O script (sharp) gera em `public/fotos/` as versões de 480, 960 e 1600 px em WebP e AVIF,
   cada uma com até ~200 KB, e uma versão 1200x630 para compartilhamento. No fim ele mostra o
   trecho pronto para colar no `siteConfig.ts`, com largura e altura.
3. No `siteConfig.ts`, use o caminho sem extensão: `src: "/fotos/recepcao"`.

Dica: o `focus` de cada foto (ex.: `"50% 30%"`) diz qual parte fica visível quando ela é recortada.

## Figuras em fios

As ilustrações em fios (perfil do início e figuras das abas) são desenhadas por código, sem biblioteca:

- `src/lib/fios.ts`: o motor (formas, sorteio dos fios e desenho no canvas);
- `src/lib/fios-worker.ts`: monta a figura fora da linha principal, para não travar a página;
- `src/components/Fios.tsx`: mostra a imagem estática e, depois que a pessoa mexe na página, liga o canvas por cima dela.

A imagem estática de cada figura fica em `public/figuras/` e é gerada pelo mesmo motor, na mesma pose. `npm run build` gera de novo; para gerar só as figuras e a textura de grão, rode:

```bash
npm run figuras
```

Com "reduzir movimento" ligado no aparelho, o canvas não carrega e fica só a imagem.

## Fonte dos rótulos (Fragment Mono)

Legendas ("FIG. 01 / Perfil") e numeração de seção usam a Fragment Mono 400, reduzida aos caracteres do português (12 KB), em `src/assets/fonts/fragment-mono-sub.woff2`. Para gerar de novo (precisa de Python com `pip install fonttools brotli`):

```bash
python -m fontTools.subset node_modules/@fontsource/fragment-mono/files/fragment-mono-latin-400-normal.woff2 --unicodes="U+0020-007E,U+00A0,U+00B7,U+00C0-00FF,U+2013,U+2014,U+2019,U+201C,U+201D,U+2192,U+00D7" --layout-features=kern --flavor=woff2 --output-file=src/assets/fonts/fragment-mono-sub.woff2
```

## Favicon

Troque `public/favicon.svg` e rode `npm run icones` para gerar o PNG de 32 px e o ícone de 180 px do iPhone.

## Publicar na Vercel

1. Suba o projeto para o GitHub e importe na Vercel (ela detecta o Vite sozinha).
2. Comando de build: `npm run build`. Pasta de saída: `dist`.
3. Depois de publicar, ajuste `site.url` no `siteConfig.ts` para o endereço final e publique de novo.

O `vercel.json` já cuida de endereços sem `.html`, da página 404 e do cache dos arquivos.

## Regras da área da saúde (lembrete)

- Sem promessa de resultado, sem preço chamariz, sem antes e depois sem autorização.
- Site médico: nome da responsável, CRM e RQE visíveis (normas de publicidade do CFM).
- Depoimentos: só reais, autorizados e sobre o atendimento.
