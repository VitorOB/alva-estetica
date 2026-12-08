/**
 * ┌──────────────────────────────────────────────────────────────────────┐
 * │  TODO O CONTEÚDO DO SITE ESTÁ NESTE ARQUIVO.                         │
 * │  Textos, contato, fotos, tratamentos, etapas e mensagens de WhatsApp. │
 * │  Para entregar a uma clínica real, troque os valores abaixo.          │
 * │                                                                       │
 * │  DEMONSTRAÇÃO: a clínica, a equipe, os depoimentos e os textos são    │
 * │  fictícios. Tudo o que está entre [colchetes] é um marcador e aparece │
 * │  destacado no site até ser trocado pelo dado real.                    │
 * └──────────────────────────────────────────────────────────────────────┘
 */

/* ───────────────────────── Tipos ───────────────────────── */

/**
 * Regra das fotos: o público tem 30 a 60 anos e desconfia de "pele de filtro".
 * Rostos de 35 anos ou mais, luz do dia, sem maquiagem marcada, de preferência recorte
 * parcial (bochecha, mandíbula, perfil), nunca modelo de frente em estúdio.
 * Ambientes claros e frios, com luz natural. Nunca agulhas, seringas ou pele avermelhada.
 */
export interface Photo {
  /** URL do Unsplash (sem parâmetros) ou caminho local sem extensão, ex.: "/fotos/recepcao" (ver README) */
  src: string;
  /** Texto alternativo em português: descreva o que aparece na foto */
  alt: string;
  /** Proporção original da foto (largura e altura em pixels, ou só a proporção) */
  width: number;
  height: number;
  /** Ponto da foto que deve ficar visível quando ela é recortada (CSS object-position) */
  focus?: string;
  /** Crédito da foto (fotógrafo e origem) */
  credit?: string;
}

export interface PageSeo {
  title: string;
  description: string;
  /** Imagem de compartilhamento (vira um recorte de 1200x630) */
  ogImage: Photo;
}

export type CategoryId = "facial" | "corporal" | "injetaveis" | "laser";
export type AreaId = "rosto" | "pele" | "corpo";

export interface Faq {
  q: string;
  a: string;
}

export interface Treatment {
  slug: string;
  name: string;
  category: CategoryId;
  /** Áreas do corpo que ele trata: definem os "tratamentos relacionados" da página de cada um */
  areas: AreaId[];
  /** Uma ou duas frases: aparece nas listas */
  summary: string;
  keyword: string;
  seo: { title: string; description: string };
  photo: Photo;
  whatIs: string[];
  indications: string[];
  /** Quando não é indicado ou exige avaliação médica antes. Sempre visível na página. */
  notIndicated: string[];
  session: {
    description: string[];
    duration: string;
    sessions: string;
    price: string;
  };
  careBefore: string[];
  careAfter: string[];
  faq: Faq[];
}

/* ───────────────────────── Site ───────────────────────── */

export const site = {
  /** Endereço final do site, sem barra no fim. Troque ao publicar. */
  url: "https://alva-estetica.vercel.app",
  lang: "pt-BR",
  locale: "pt_BR",
  /** Cor da barra do navegador no celular (igual ao fundo do topo) */
  themeColor: "#ECEAE4",
};

/** Aviso de demonstração. Para a clínica real, troque `isDemo` para false. */
export const demo = {
  isDemo: true,
  notice: "Clínica, equipe, depoimentos e textos fictícios, criados para demonstração.",
};

/* ───────────────────────── Clínica ───────────────────────── */

export const business = {
  name: "Alva Estética Avançada",
  shortName: "Alva",
  description:
    "Clínica de estética e dermatologia em Belo Horizonte. Tratamentos faciais, corporais, injetáveis e laser, sempre a partir de uma avaliação individual com médica dermatologista.",
  /**
   * Tipo do schema.org. "MedicalClinic" quando a responsável é médica e há procedimentos médicos.
   * Para clínica de biomédica, esteticista ou dentista, use "HealthAndBeautyBusiness" (ou "Dentist").
   */
  schemaType: "MedicalClinic" as "MedicalClinic" | "HealthAndBeautyBusiness" | "Dentist",
  medicalSpecialty: "Dermatology",
  city: "Belo Horizonte",
  state: "MG",
  neighborhood: "[bairro]",
  street: "[rua e número]",
  postalCode: "[CEP]",
  /** Só números, com DDI e DDD. É para este número que todos os botões abrem o WhatsApp. */
  whatsapp: "5531993628211",
  whatsappDisplay: "(31) 99362-8211",
  email: "[e-mail da clínica]",
  /** CNPJ ou CPF. Vazio ("") não aparece no rodapé. */
  cnpj: "",
  instagram: "https://www.instagram.com/",
  instagramHandle: "[@perfil da clínica]",
  /** Link do Google Maps. Troque pelo link "Compartilhar" do endereço real. */
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Belo+Horizonte%2C+MG",
  hours: ["[dias e horário de atendimento]"],
};

/** Responsável técnica. Em site médico, nome, CRM e RQE precisam aparecer (regras do CFM). */
export const responsible = {
  name: "Dra. [Nome]",
  role: "Médica dermatologista",
  registry: "CRM-MG [nº] | RQE [nº]",
  photo: {
    src: "https://images.unsplash.com/photo-1706565029539-d09af5896340",
    alt: "Retrato de uma médica de jaleco branco sobre camiseta escura, sorrindo de leve, em fundo cinza.",
    width: 1000,
    height: 1499,
    focus: "50% 25%",
    credit: "Jonathan Borba, Unsplash",
  } satisfies Photo,
  quote:
    "Meu trabalho começa ouvindo. Só depois de entender o que incomoda você, e o que você quer manter, faz sentido falar de tratamento.",
  bio: [
    "Formada em Medicina pela [instituição], com residência em Dermatologia pela [instituição] e título de especialista pela Sociedade Brasileira de Dermatologia [confirmar].",
    "Atende em Belo Horizonte desde [ano], com foco em dermatologia estética: tratamentos que respeitam os traços de cada pessoa e o tempo da pele.",
  ],
};

/** Prova social. Use só dados reais; enquanto não houver, os marcadores ficam visíveis. */
export const proof = {
  rating: "[nota no Google]",
  reviews: "[nº de avaliações]",
  text: "{rating} no Google, com {reviews} avaliações",
};

/* ───────────────────────── WhatsApp ───────────────────────── */

export const whatsappMessages = {
  general: "Olá! Gostaria de agendar uma avaliação na Alva.",
  /** {tratamento} vira o nome do tratamento */
  treatment: "Olá! Gostaria de agendar uma avaliação para {tratamento}.",
  /** Mensagem montada pelo formulário */
  form: "Olá! Meu nome é {nome}. Gostaria de agendar uma avaliação para {tratamento}. Melhor horário para mim: {horario}.",
  /** Quando a pessoa ainda não sabe qual tratamento */
  formUnsure: "Olá! Meu nome é {nome}. Gostaria de agendar uma avaliação e ainda não sei qual tratamento. Melhor horário para mim: {horario}.",
  /** Botão "Agendar avaliação" do painel de cada aba. {categoria} vira o "phrase" da categoria */
  category: "Olá! Gostaria de agendar uma avaliação para {categoria}.",
  /** Janela "Por onde quer começar?" */
  starter: "Olá! Gostaria de começar por {categoria}. Pode me ajudar a agendar uma avaliação?",
  starterUnsure: "Olá! Ainda estou em dúvida sobre por onde começar. Pode me ajudar a agendar uma avaliação?",
};

/* ───────────────────────── Navegação e textos de interface ───────────────────────── */

export const nav = [
  { to: "/tratamentos", label: "Tratamentos" },
  { to: "/a-clinica", label: "A clínica" },
  { to: "/avaliacao", label: "Avaliação" },
  { to: "/contato", label: "Contato" },
];

export const ui = {
  skipToContent: "Pular para o conteúdo",
  homeLink: "Alva Estética Avançada, página inicial",
  menuOpen: "Abrir menu",
  menuClose: "Fechar menu",
  menuTitle: "Menu",
  bookShort: "Agendar",
  book: "Agendar avaliação",
  bookWhatsapp: "Agendar avaliação pelo WhatsApp",
  whatsappFloating: "Agendar avaliação pelo WhatsApp",
  newTab: "(abre em nova aba)",
  learnMore: "Saiba mais",
  learnMoreAbout: "sobre",
  seeTreatments: "Ver tratamentos",
  breadcrumbLabel: "Você está em",
  placeholderHint: "Marcador: trocar pelo dado real",
  map: "Ver no mapa",
  instagram: "Instagram",
  back: "Voltar",
  home: "Início",
  tagline: "Estética Avançada",
  navMain: "Principal",
  navMobile: "Principal, celular",
  navFooter: "Rodapé",
  whatsappLabel: "WhatsApp",
  writeYourWay: "Prefere escrever do seu jeito?",
  writeDirect: "Escrever direto no WhatsApp",
  step: "Etapa",
  treatmentsCount: { one: "tratamento encontrado", other: "tratamentos encontrados" },
};

/* ───────────────────────── Fotos ───────────────────────── */

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const photos = {
  bracoLinho: {
    src: unsplash("1603401712778-ab0575182f12"),
    alt: "Braço apoiado sobre um lençol de linho claro, com três pequenas porções de creme branco na pele.",
    width: 1000,
    height: 1512,
    focus: "50% 55%",
    credit: "xandro Vandewalle, Unsplash",
  },
  texturaPele: {
    src: unsplash("1710580889701-9fa8f2cd5927"),
    alt: "Detalhe da textura da pele em luz quente e suave.",
    width: 1000,
    height: 667,
    focus: "50% 50%",
    credit: "engin akyurt, Unsplash",
  },
  ombro: {
    src: unsplash("1732993486279-9d0f3b91adb2"),
    alt: "Ombro e colo com sardas, iluminados por luz natural lateral.",
    width: 1000,
    height: 1500,
    focus: "50% 45%",
    credit: "Sam Badmaeva, Unsplash",
  },
  rostoLuz: {
    src: unsplash("1675773051474-55c4b7d2cf53"),
    alt: "Metade inferior de um rosto feminino, de perfil, em luz difusa e reflexos suaves.",
    width: 1000,
    height: 1374,
    focus: "60% 40%",
    credit: "Omid Armin, Unsplash",
  },
  rostoNatural: {
    src: unsplash("1581182800629-7d90925ad072"),
    alt: "Mulher de cabelo curto e olhos fechados, rosto em luz natural com sombra suave na parede ao fundo.",
    width: 1000,
    height: 667,
    focus: "50% 35%",
    credit: "Fleur Kaan, Unsplash",
  },
  maoLuz: {
    src: unsplash("1583826198013-28269b3bc786"),
    alt: "Mão aberta recebendo uma faixa de luz do sol contra uma parede clara.",
    width: 1000,
    height: 1332,
    focus: "50% 50%",
    credit: "Lumière Rezaie, Unsplash",
  },
  maosCreme: {
    src: unsplash("1619451427882-6aaaded0cc61"),
    alt: "Mãos espalhando creme, com a manga de uma camisa branca de linho ao fundo.",
    width: 1000,
    height: 1500,
    focus: "50% 50%",
    credit: "Nataliya Melnychuk, Unsplash",
  },
  rostoMaduro: {
    src: unsplash("1790574318838-f4349d0ced24"),
    alt: "Detalhe do rosto de uma mulher madura, olhos azuis e pele natural, sem maquiagem, em luz do dia.",
    width: 1000,
    height: 1778,
    focus: "50% 22%",
    credit: "Vitaly Gariev, Unsplash",
  },
  banqueta: {
    src: unsplash("1776249374917-b2ae62bb9213"),
    alt: "Banqueta branca de assento de palhinha junto a uma janela clara, com luz natural.",
    width: 1000,
    height: 1440,
    focus: "50% 55%",
    credit: "Peter Mollner, Unsplash",
  },
  tecido: {
    src: unsplash("1588610992315-5654831ceebd"),
    alt: "Dobras de um tecido de algodão claro em luz suave.",
    width: 1000,
    height: 1500,
    focus: "50% 50%",
    credit: "Mathias Reding, Unsplash",
  },
} satisfies Record<string, Photo>;

/* ───────────────────────── Categorias ───────────────────────── */

/**
 * Categorias: filtros de /tratamentos e abas da página inicial.
 * phrase: como a categoria entra nas mensagens do WhatsApp ("Gostaria de agendar uma avaliação para {phrase}").
 * intro: texto do painel da aba. figure: ilustração em fios (ver src/lib/fios.ts). caption: legenda da figura.
 */
export const categories: {
  id: CategoryId;
  label: string;
  phrase: string;
  intro: string;
  figure: "facial" | "corporal" | "injetaveis" | "laser";
  caption: string;
}[] = [
  {
    id: "facial",
    label: "Facial",
    phrase: "tratamentos faciais",
    intro: "Textura, poros e viço do rosto. Cuidados que renovam a pele aos poucos, no ritmo dela.",
    figure: "facial",
    caption: "FIG. 02 / Facial",
  },
  {
    id: "corporal",
    label: "Corporal",
    phrase: "tratamentos corporais",
    intro: "Firmeza e qualidade da pele do corpo, com tecnologia e estímulo de colágeno.",
    figure: "corporal",
    caption: "FIG. 03 / Corporal",
  },
  {
    id: "injetaveis",
    label: "Injetáveis",
    phrase: "injetáveis",
    intro: "Linhas de expressão, volume e contorno, com doses e pontos pensados para os seus traços.",
    figure: "injetaveis",
    caption: "FIG. 04 / Injetáveis",
  },
  {
    id: "laser",
    label: "Laser",
    phrase: "tratamentos a laser",
    intro: "Manchas e marcas de sol, tratadas em sessões espaçadas, com a pele protegida entre uma e outra.",
    figure: "laser",
    caption: "FIG. 05 / Laser",
  },
];

/* ───────────────────────── Tratamentos ───────────────────────── */

const geral = "As orientações desta página são gerais e não substituem a avaliação médica.";

const baseTreatments: Treatment[] = [
  {
    slug: "toxina-botulinica",
    name: "Toxina botulínica",
    category: "injetaveis",
    areas: ["rosto"],
    summary: "Indicada para linhas de expressão da testa, entre as sobrancelhas e ao redor dos olhos. A dose é pensada para preservar o movimento do rosto.",
    keyword: "toxina botulínica em Belo Horizonte",
    seo: {
      title: "Toxina botulínica em Belo Horizonte | Alva Estética Avançada",
      description:
        "Toxina botulínica em Belo Horizonte com avaliação individual por médica dermatologista. Plano pensado para preservar a sua expressão.",
    },
    photo: photos.rostoMaduro,
    whatIs: [
      "A toxina botulínica é um medicamento que relaxa, de forma temporária, alguns músculos responsáveis pelas linhas de expressão. Com o músculo menos contraído, a pele por cima marca menos.",
      "A dose e os pontos são definidos na avaliação. O objetivo é suavizar, e não paralisar: você continua sorrindo, franzindo e se expressando.",
    ],
    indications: [
      "Linhas que aparecem ao movimentar o rosto: testa, entre as sobrancelhas e os pés de galinha.",
      "Quem quer prevenir que linhas de expressão fiquem marcadas em repouso.",
      "Quem prefere um cuidado discreto, sem mudar os traços.",
    ],
    notIndicated: [
      "Gestação e amamentação.",
      "Doenças neuromusculares, como miastenia gravis.",
      "Alergia conhecida a algum componente da fórmula.",
      "Infecção, inflamação ou ferida na região a tratar.",
      "Uso de alguns medicamentos, como certos antibióticos: conte à médica tudo o que você usa.",
    ],
    session: {
      description: [
        "A sessão começa com uma conversa rápida e fotos para o seu prontuário. A médica marca os pontos com você olhando no espelho, e a aplicação é feita em poucos minutos.",
        "Você volta para a sua rotina no mesmo dia, seguindo os cuidados abaixo.",
      ],
      duration: "[duração indicada na avaliação]",
      sessions: "[nº de sessões indicado na avaliação]",
      price: "[valor sob avaliação]",
    },
    careBefore: [
      "Conte na avaliação todos os medicamentos e suplementos que usa. Não suspenda nenhum por conta própria.",
      "Evite bebida alcoólica no dia anterior, se a médica orientar.",
      "Venha sem maquiagem na região, se possível.",
    ],
    careAfter: [
      "Não massageie nem pressione a região nas primeiras horas.",
      "Evite deitar e fazer exercício intenso no restante do dia, conforme a orientação recebida.",
      "Volte no retorno combinado para a médica conferir a resposta.",
    ],
    faq: [
      {
        q: "Vou ficar sem expressão?",
        a: "O plano busca suavizar, e não congelar. A dose e os pontos são escolhidos na avaliação a partir do que você quer manter.",
      },
      {
        q: "Quanto tempo dura?",
        a: "O efeito é temporário e varia de pessoa para pessoa. A médica explica, no seu caso, o que esperar e quando faz sentido voltar.",
      },
      {
        q: "Dói?",
        a: "A maioria das pessoas descreve um desconforto leve e rápido. Se você for sensível, conte na avaliação para combinarmos como deixar a sessão mais confortável.",
      },
    ],
  },
  {
    slug: "preenchimento-acido-hialuronico",
    name: "Preenchimento com ácido hialurônico",
    category: "injetaveis",
    areas: ["rosto"],
    summary: "Repõe volume e contorno em pontos definidos do rosto, com uma substância semelhante à que a pele já produz.",
    keyword: "preenchimento facial em Belo Horizonte",
    seo: {
      title: "Preenchimento facial em Belo Horizonte | Alva Estética Avançada",
      description:
        "Preenchimento facial com ácido hialurônico em Belo Horizonte, com avaliação por médica dermatologista e plano individual, sem exageros.",
    },
    photo: photos.rostoLuz,
    whatIs: [
      "O ácido hialurônico é uma substância parecida com a que existe naturalmente na pele. No preenchimento, ele é aplicado em pontos precisos para repor volume, suavizar sulcos ou desenhar contornos.",
      "Com o tempo, o organismo o absorve. Por isso o plano pensa em quantidade e ritmo: pouco, no lugar certo, quando faz sentido.",
    ],
    indications: [
      "Perda de volume em regiões como maçãs do rosto, têmporas e mandíbula.",
      "Sulcos e olheiras profundas, após avaliação da causa.",
      "Lábios: hidratação, contorno ou volume discreto.",
    ],
    notIndicated: [
      "Gestação e amamentação.",
      "Herpes ativo, infecção ou inflamação na região.",
      "Doenças autoimunes em atividade.",
      "Preenchimento permanente anterior na mesma área.",
      "Uso de anticoagulantes: avise a médica, que vai orientar o que fazer.",
    ],
    session: {
      description: [
        "Depois da avaliação, a médica mostra no espelho onde e por que vai aplicar. A pele é higienizada e, quando indicado, recebe anestésico para mais conforto.",
        "A aplicação é feita aos poucos, conferindo o resultado durante a sessão.",
      ],
      duration: "[duração indicada na avaliação]",
      sessions: "[nº de sessões indicado na avaliação]",
      price: "[valor sob avaliação]",
    },
    careBefore: [
      "Conte se já fez preenchimentos antes, com qual produto e onde.",
      "Se costuma ter herpes labial, avise: pode ser preciso um cuidado preventivo.",
      "Não suspenda medicamentos sem orientação médica.",
    ],
    careAfter: [
      "Inchaço leve e sensibilidade podem acontecer nos primeiros dias.",
      "Evite calor intenso, sauna e exercício pesado conforme a orientação recebida.",
      "Qualquer dor forte, mudança de cor da pele ou sinal diferente: fale com a clínica na hora.",
    ],
    faq: [
      {
        q: "Vai ficar artificial?",
        a: "O plano é feito para o seu rosto e começa sempre pelo mínimo necessário. Naturalidade é o critério da avaliação.",
      },
      {
        q: "Dá para desfazer?",
        a: "Em muitos casos existe uma enzima capaz de dissolver o ácido hialurônico. A médica explica quando isso se aplica.",
      },
      {
        q: "Quanto tempo dura?",
        a: "Varia conforme a região, o produto e o organismo de cada pessoa. Você recebe essa orientação na avaliação.",
      },
    ],
  },
  {
    slug: "bioestimulador-de-colageno",
    name: "Bioestimulador de colágeno",
    category: "injetaveis",
    areas: ["rosto", "pele", "corpo"],
    summary: "Estimula a própria pele a produzir colágeno, aos poucos, para melhorar firmeza e qualidade.",
    keyword: "bioestimulador de colágeno em Belo Horizonte",
    seo: {
      title: "Bioestimulador de colágeno em Belo Horizonte | Alva Estética Avançada",
      description:
        "Bioestimulador de colágeno em Belo Horizonte, indicado após avaliação com médica dermatologista. Firmeza e qualidade da pele com resposta gradual.",
    },
    photo: photos.rostoNatural,
    whatIs: [
      "Os bioestimuladores são substâncias que, aplicadas na pele, estimulam o organismo a produzir colágeno. A pele é uma trama de fibras; o bioestimulador ajuda essa trama a se reforçar com o tempo.",
      "A resposta é gradual e varia de pessoa para pessoa. Não é um tratamento de efeito imediato, e sim um cuidado de longo prazo.",
    ],
    indications: [
      "Flacidez leve a moderada no rosto, pescoço ou colo.",
      "Pele mais fina ou com perda de firmeza.",
      "Algumas áreas do corpo, como braços e abdômen, após avaliação.",
    ],
    notIndicated: [
      "Gestação e amamentação.",
      "Doenças autoimunes ou do colágeno.",
      "Infecção ou inflamação na região.",
      "Tendência a queloide ou cicatrização alterada.",
      "Preenchimento permanente anterior na mesma área.",
    ],
    session: {
      description: [
        "A médica escolhe o tipo de bioestimulador e a forma de aplicação conforme a sua pele e a região. A área é higienizada e a aplicação é feita em pontos ou linhas definidos no plano.",
        "Em alguns casos, você recebe orientação de massagem em casa nos dias seguintes.",
      ],
      duration: "[duração indicada na avaliação]",
      sessions: "[nº de sessões indicado na avaliação]",
      price: "[valor sob avaliação]",
    },
    careBefore: [
      "Conte na avaliação sobre doenças, cirurgias e procedimentos estéticos anteriores.",
      "Evite procedimentos na mesma região nas semanas anteriores, conforme a orientação.",
    ],
    careAfter: [
      "Siga a orientação de massagem, se ela fizer parte do seu plano.",
      "Inchaço leve e pequenos roxos podem acontecer e costumam passar.",
      "Use protetor solar e mantenha os retornos combinados.",
    ],
    faq: [
      {
        q: "Quando vou perceber diferença?",
        a: "A produção de colágeno é lenta e depende de cada organismo. Na avaliação, a médica explica o que esperar no seu caso, sem prazos prometidos.",
      },
      {
        q: "Pode ser feito junto com outros tratamentos?",
        a: "Muitas vezes sim, em um plano combinado. A ordem e o intervalo entre eles são definidos na avaliação.",
      },
    ],
  },
  {
    slug: "peeling-quimico",
    name: "Peeling químico",
    category: "facial",
    areas: ["pele"],
    summary: "Renova as camadas mais superficiais da pele para cuidar de textura, oleosidade e manchas leves.",
    keyword: "peeling químico em Belo Horizonte",
    seo: {
      title: "Peeling químico em Belo Horizonte | Alva Estética Avançada",
      description:
        "Peeling químico em Belo Horizonte, com o ácido e a concentração escolhidos por médica dermatologista para a sua pele. Avaliação individual.",
    },
    photo: photos.texturaPele,
    whatIs: [
      "O peeling químico é a aplicação de ácidos em concentração controlada sobre a pele. Eles aceleram a renovação das camadas mais superficiais, que se soltam aos poucos nos dias seguintes.",
      "Existem muitos tipos de peeling. O ácido, a concentração e o intervalo entre sessões dependem do seu tipo de pele e do que vamos cuidar.",
    ],
    indications: [
      "Textura irregular e poros aparentes.",
      "Oleosidade e marcas leves de acne.",
      "Manchas superficiais, após avaliação do tipo de mancha.",
    ],
    notIndicated: [
      "Gestação e amamentação, conforme o ácido.",
      "Uso recente de isotretinoína.",
      "Pele bronzeada ou exposição intensa ao sol nos últimos dias.",
      "Herpes ativo, feridas ou irritação na região.",
      "Histórico de manchas escuras depois de inflamações na pele: precisa de avaliação cuidadosa.",
    ],
    session: {
      description: [
        "A pele é limpa e preparada. O ácido é aplicado em camadas, com a médica acompanhando a reação, e depois neutralizado ou removido conforme o tipo.",
        "Uma sensação de ardor leve durante a aplicação é comum e passa rápido.",
      ],
      duration: "[duração indicada na avaliação]",
      sessions: "[nº de sessões indicado na avaliação]",
      price: "[valor sob avaliação]",
    },
    careBefore: [
      "Use protetor solar todos os dias nas semanas anteriores.",
      "Suspenda ácidos e esfoliantes em casa apenas se a médica orientar.",
      "Evite depilação e procedimentos na região nos dias anteriores.",
    ],
    careAfter: [
      "Não arranque a pele que descama: deixe que ela saia sozinha.",
      "Protetor solar e chapéu são obrigatórios nos dias seguintes.",
      "Use só os produtos indicados até a pele se recuperar.",
    ],
    faq: [
      {
        q: "Vou ficar com a pele descascando?",
        a: "Depende do tipo de peeling. Alguns descamam pouco, outros mais. A médica conta antes como deve ser no seu caso, para você planejar a semana.",
      },
      {
        q: "Posso fazer no verão?",
        a: "Alguns peelings podem, com proteção solar rigorosa. Outros ficam para os meses de sol mais fraco. A avaliação define.",
      },
    ],
  },
  {
    slug: "radiofrequencia-corporal",
    name: "Radiofrequência corporal",
    category: "corporal",
    areas: ["corpo"],
    summary: "Aquece camadas profundas da pele de forma controlada para estimular colágeno e melhorar a firmeza.",
    keyword: "radiofrequência corporal em Belo Horizonte",
    seo: {
      title: "Radiofrequência corporal em Belo Horizonte | Alva Estética Avançada",
      description:
        "Radiofrequência corporal em Belo Horizonte para firmeza e qualidade da pele, com indicação feita em avaliação individual com médica dermatologista.",
    },
    photo: photos.ombro,
    whatIs: [
      "A radiofrequência é uma tecnologia que aquece as camadas mais profundas da pele de forma controlada. Esse calor estimula as fibras de colágeno a se reorganizarem e o organismo a produzir mais delas.",
      "É um tratamento sem cortes, feito em sessões e, em geral, sem necessidade de afastamento da rotina.",
    ],
    indications: [
      "Flacidez leve na pele do abdômen, braços, coxas ou glúteos.",
      "Aspecto da celulite e textura da pele do corpo.",
      "Como complemento de outros tratamentos corporais.",
    ],
    notIndicated: [
      "Gestação.",
      "Marca-passo ou outro dispositivo eletrônico implantado.",
      "Implantes metálicos na região a tratar.",
      "Câncer em tratamento.",
      "Alteração de sensibilidade, infecção ou ferida na região.",
    ],
    session: {
      description: [
        "Você se deita, a região recebe um gel e a ponteira do aparelho desliza sobre a pele. A sensação é de calor que aumenta aos poucos, sempre dentro do que é confortável para você.",
        "Logo depois, a pele pode ficar levemente rosada por alguns minutos.",
      ],
      duration: "[duração indicada na avaliação]",
      sessions: "[nº de sessões indicado na avaliação]",
      price: "[valor sob avaliação]",
    },
    careBefore: [
      "Conte se tem qualquer implante, prótese ou dispositivo no corpo.",
      "Beba água normalmente e venha com a pele limpa, sem cremes na região.",
    ],
    careAfter: [
      "Volte à rotina no mesmo dia.",
      "Mantenha hidratação e atividade física, que fazem parte do cuidado.",
    ],
    faq: [
      {
        q: "Esquenta muito?",
        a: "O calor é controlado o tempo todo e ajustado ao seu conforto. Avise na hora se ficar incômodo.",
      },
      {
        q: "Quantas sessões vou precisar?",
        a: "Depende da região e da sua pele. O número é definido na avaliação e revisto durante o acompanhamento.",
      },
    ],
  },
  {
    slug: "laser-para-manchas",
    name: "Laser para manchas",
    category: "laser",
    areas: ["pele"],
    summary: "Atinge o pigmento de manchas de sol e sardas, com o tipo de laser escolhido para a sua pele.",
    keyword: "laser para manchas em Belo Horizonte",
    seo: {
      title: "Laser para manchas em Belo Horizonte | Alva Estética Avançada",
      description:
        "Laser para manchas em Belo Horizonte, com avaliação da mancha e da pele por médica dermatologista antes de qualquer sessão.",
    },
    photo: photos.maoLuz,
    whatIs: [
      "O laser emite uma luz que é absorvida pelo pigmento da mancha. Essa energia fragmenta o pigmento, que o organismo elimina aos poucos.",
      "Cada mancha tem uma causa. Antes de qualquer laser, a dermatologista examina a mancha para ter certeza de que ela pode ser tratada assim.",
    ],
    indications: [
      "Manchas causadas pelo sol no rosto, colo e mãos.",
      "Sardas que incomodam.",
      "Algumas outras manchas, sempre depois do exame da médica.",
    ],
    notIndicated: [
      "Pele bronzeada ou exposição intensa ao sol nas últimas semanas.",
      "Gestação.",
      "Uso de medicamentos que deixam a pele sensível à luz.",
      "Uso recente de isotretinoína.",
      "Pintas ou manchas que mudaram de cor, forma ou tamanho: precisam de avaliação antes de qualquer tratamento.",
      "Melasma: tem tratamento próprio, e o laser só entra em casos selecionados.",
    ],
    session: {
      description: [
        "Você e a equipe usam óculos de proteção. A pele é limpa e o laser é passado sobre as manchas, com uma sensação parecida com pequenos estalos quentes.",
        "As manchas podem escurecer nos dias seguintes antes de clarear. Isso faz parte do processo.",
      ],
      duration: "[duração indicada na avaliação]",
      sessions: "[nº de sessões indicado na avaliação]",
      price: "[valor sob avaliação]",
    },
    careBefore: [
      "Evite sol e bronzeamento nas semanas anteriores.",
      "Conte todos os medicamentos que usa, inclusive os de uso tópico.",
    ],
    careAfter: [
      "Protetor solar várias vezes ao dia e nada de sol direto na região.",
      "Não arranque as crostinhas que podem se formar.",
      "Use os cremes indicados pela médica até a pele se recuperar.",
    ],
    faq: [
      {
        q: "A mancha volta?",
        a: "Novas manchas podem surgir com a exposição ao sol. A proteção solar diária é a principal forma de manter o cuidado.",
      },
      {
        q: "Serve para qualquer tom de pele?",
        a: "Existem lasers adequados a diferentes tons de pele. A escolha do aparelho e dos parâmetros é feita na avaliação.",
      },
    ],
  },
];

/** A última dúvida de cada tratamento lembra que as orientações são gerais. */
export const treatments: Treatment[] = baseTreatments.map((t) => ({
  ...t,
  faq: [...t.faq, { q: "Estas orientações valem para mim?", a: geral }],
}));

/* ───────────────────────── Etapas da avaliação ───────────────────────── */

export const evaluationSteps = [
  {
    title: "Avaliação",
    short: "Conversa, exame da pele e histórico de saúde.",
    text: "Uma conversa sobre o que incomoda você, sua saúde e os medicamentos que usa, com exame da pele e fotos para o prontuário.",
  },
  {
    title: "Plano",
    short: "O que é indicado, o que não é, e por quê.",
    text: "A médica explica o que é indicado, o que não é e por quê, em que ordem, quantas sessões e quanto custa. Você decide sem pressa.",
  },
  {
    title: "Procedimento",
    short: "No dia que você escolher, com cuidados por escrito.",
    text: "No dia combinado, em sala preparada, com as orientações de antes e depois explicadas por escrito.",
  },
  {
    title: "Acompanhamento",
    short: "Retorno marcado para ajustar o plano.",
    text: "Um retorno marcado para ver a resposta da sua pele e ajustar o plano, se for preciso.",
  },
];

/* ───────────────────────── Depoimentos ───────────────────────── */

/**
 * DEPOIMENTOS ILUSTRATIVOS, criados para demonstração. Não são de pacientes reais.
 * Para a clínica real, use apenas depoimentos autorizados por escrito, sobre o
 * atendimento, sem citar resultado de procedimento.
 */
export const testimonials = {
  illustrative: true,
  note: "Depoimentos ilustrativos, criados para demonstração.",
  items: [
    {
      text: "Saí da avaliação entendendo o que fazia sentido para mim, e também o que não fazia. Ninguém tentou me convencer de nada.",
      author: "[Nome da paciente]",
      detail: "[bairro ou cidade]",
    },
    {
      text: "Atendimento calmo, explicações claras e um retorno já marcado para conferir tudo.",
      author: "[Nome da paciente]",
      detail: "[bairro ou cidade]",
    },
  ],
};

/**
 * ANTES E DEPOIS: DESLIGADO.
 * Só ligue (enabled: true) com autorização por escrito de cada paciente e respeitando
 * as regras do conselho da profissional responsável (para médicos, as normas de
 * publicidade médica do CFM; para biomédicos, do CFBM; para dentistas, do CFO).
 * Nenhum componente do demo exibe esta seção.
 */
export const beforeAfter = {
  enabled: false,
  items: [] as { before: Photo; after: Photo; caption: string; consent: string }[],
};

/* ───────────────────────── Páginas ───────────────────────── */

export const pages = {
  home: {
    seo: {
      title: "Clínica de estética em Belo Horizonte | Alva Estética Avançada",
      description:
        "Clínica de estética em Belo Horizonte dirigida por médica dermatologista. Tratamentos faciais, corporais, injetáveis e laser, sempre a partir de uma avaliação individual.",
      ogImage: photos.bracoLinho,
    },
    hero: {
      label: "Dermatologia e estética em Belo Horizonte",
      title: "Se cuidar sem parecer outra pessoa.",
      /** Trecho do título que ganha o marca-texto (precisa existir dentro de title) */
      highlight: "outra pessoa",
      text: "Aqui, todo tratamento começa por uma avaliação individual com médica dermatologista. O plano é feito para os seus traços, no seu tempo.",
      /** Ilustração em fios do hero (a imagem estática sai de scripts/gerar-figuras.mjs) */
      figure: {
        caption: "FIG. 01 / Perfil",
        alt: "Ilustração feita só de fios finos: o perfil de um rosto, com pescoço e ombros.",
      },
    },
    /** Numeração das seções da página inicial, em fonte mono */
    marks: {
      tabs: "01 / Tratamentos",
      method: "02 / Avaliação",
      doctor: "03 / Quem cuida de você",
      testimonials: "04 / O que dizem do atendimento",
      space: "05 / Espaço",
      contact: "06 / Contato",
    },
    selector: {
      title: "Onde você quer cuidar?",
      groupLabel: "Tipos de tratamento",
      book: "Agendar avaliação",
      seeCategory: "Ver todos de {categoria}",
      fallbackLink: "Como funciona a avaliação",
    },
    method: {
      title: "O cuidado está no avesso",
      text: "O que aparece é a sua pele, do seu jeito. O trabalho fica por trás: ouvir, examinar, planejar e acompanhar.",
      link: "Entenda a avaliação",
    },
    doctor: {
      title: "Quem cuida de você",
      link: "Conheça a clínica",
    },
    testimonials: { title: "O que dizem do atendimento" },
    space: {
      title: "Um lugar calmo, perto de você",
      text: "Consultório claro e silencioso, com sala de procedimentos separada e horários sem pressa.",
    },
    contact: {
      title: "Agende sua avaliação",
      text: "Conte seu nome, o que você quer cuidar e o melhor horário. A conversa continua no WhatsApp.",
    },
  },
  treatments: {
    seo: {
      title: "Tratamentos estéticos em Belo Horizonte | Alva Estética Avançada",
      description:
        "Tratamentos estéticos em Belo Horizonte: toxina botulínica, preenchimento, bioestimulador, peeling, radiofrequência e laser, com avaliação por dermatologista.",
      ogImage: photos.rostoMaduro,
    },
    title: "Tratamentos",
    text: "Cada tratamento é indicado, ou não, depois da avaliação. Aqui você entende o que é cada um, para quem serve e quando não serve.",
    filterLabel: "Filtrar por tipo",
    all: "Todos",
    empty: "Nenhum tratamento neste tipo por enquanto.",
  },
  treatment: {
    whatIs: "O que é",
    indications: "Para quem é indicado",
    notIndicated: "Quando não é indicado ou precisa de avaliação antes",
    session: "Como é a sessão",
    duration: "Duração",
    sessions: "Sessões",
    price: "Valor",
    careBefore: "Antes",
    careAfter: "Depois",
    care: "Cuidados",
    faq: "Dúvidas frequentes",
    related: "Também pode interessar",
    closingTitle: "O primeiro passo é a avaliação",
    closingText: "Na conversa com a médica você entende se este tratamento faz sentido para você.",
    disclaimer: geral,
  },
  clinic: {
    seo: {
      title: "Clínica de dermatologia estética em Belo Horizonte | Alva",
      description:
        "Conheça a Alva Estética Avançada: clínica de dermatologia estética em Belo Horizonte com responsável técnica médica dermatologista e atendimento individual.",
      ogImage: photos.banqueta,
    },
    title: "A clínica",
    intro: "A Alva nasceu da ideia de que cuidar da pele não precisa ser pressa nem promessa.",
    doctorTitle: "Responsável técnica",
    approachTitle: "Nossa abordagem",
    approach: [
      "Nenhum procedimento é marcado antes de uma avaliação. É nela que a médica entende o que você quer, examina a sua pele e diz com franqueza o que é indicado e o que não é.",
      "Preferimos começar pelo mínimo necessário e acompanhar a resposta da pele, sem pressa e sem exageros.",
      "Você recebe tudo por escrito: o plano, os cuidados de antes e depois e as datas de retorno.",
    ],
    spaceTitle: "Estrutura",
    space: [
      { title: "Consultório de avaliação", text: "Luz natural e espelho grande, para você ver e entender cada ponto do plano." },
      { title: "Sala de procedimentos", text: "Separada do consultório, preparada para cada atendimento." },
      { title: "Prontuário e fotos", text: "Registro de cada etapa, com fotos feitas só com a sua autorização." },
    ],
  },
  evaluation: {
    seo: {
      title: "Avaliação dermatológica estética em Belo Horizonte | Alva",
      description:
        "Como funciona a avaliação dermatológica estética na Alva, em Belo Horizonte: conversa, exame da pele, plano individual e acompanhamento.",
      ogImage: photos.maosCreme,
    },
    title: "Como funciona a avaliação",
    intro: "Antes de qualquer tratamento, uma conversa com a médica dermatologista. É o momento de entender, sem compromisso de fazer nada.",
    stepsTitle: "As quatro etapas",
    detailsTitle: "Bom saber",
    details: [
      { title: "Quanto tempo dura", text: "[duração da consulta de avaliação]" },
      { title: "Quanto custa", text: "[valor da avaliação]" },
      { title: "O que levar", text: "Lista dos medicamentos que você usa e, se tiver, informações de procedimentos estéticos anteriores." },
      { title: "Preciso fazer algo no mesmo dia?", text: "Não. Você sai com o plano e decide quando, e se, quer começar." },
    ],
    photo: photos.maosCreme,
  },
  contact: {
    seo: {
      title: "Agendar avaliação estética em Belo Horizonte | Alva",
      description:
        "Agende sua avaliação estética em Belo Horizonte com médica dermatologista. Fale com a Alva pelo WhatsApp e escolha o melhor horário.",
      ogImage: photos.tecido,
    },
    title: "Contato",
    intro: "Escolha o que quer cuidar e o melhor horário. A mensagem fica pronta para enviar no WhatsApp.",
    addressTitle: "Endereço",
    hoursTitle: "Horário",
    channelsTitle: "Outros canais",
  },
  notFound: {
    seo: {
      title: "Página não encontrada | Alva Estética Avançada",
      description: "Esta página não existe. Volte ao início ou fale com a Alva pelo WhatsApp.",
      ogImage: photos.tecido,
    },
    title: "Esta página não existe.",
    text: "O endereço pode ter mudado. Volte ao início ou fale com a gente pelo WhatsApp.",
    home: "Voltar ao início",
  },
};

/* ───────────────────────── Formulário ───────────────────────── */

export const form = {
  name: "Seu nome",
  namePlaceholder: "Nome ou apelido",
  nameError: "Escreva seu nome para a mensagem sair completa.",
  nameInvalid: "Use só letras no nome, sem números ou símbolos.",
  treatment: "O que você quer cuidar",
  treatmentUnsure: "Ainda não sei",
  time: "Melhor horário",
  times: ["Manhã", "Tarde", "Início da noite"],
  submit: "Continuar no WhatsApp",
  sent: "Abrimos o WhatsApp com a sua mensagem. Não abriu?",
  sentRetry: "Toque aqui para abrir",
  privacy: "Seus dados vão direto para a conversa no WhatsApp e não ficam guardados no site.",
};

/* ───────────────────────── Janela "Por onde quer começar?" ───────────────────────── */

/** Abre pelo link "Não sabe por onde começar?" (início e abas). As opções são as categorias e mais "unsure". */
export const starter = {
  trigger: "Não sabe por onde começar?",
  title: "Por onde quer começar?",
  text: "Escolha o que mais chama sua atenção. A mensagem sai pronta no WhatsApp e a avaliação ajusta o plano depois.",
  legend: "O que você quer cuidar",
  unsure: "Ainda estou em dúvida",
  unsureHint: "A avaliação serve para isso",
  submit: "Continuar no WhatsApp",
  close: "Fechar",
  required: "Escolha uma opção para continuar.",
};

/* ───────────────────────── Rodapé ───────────────────────── */

export const footer = {
  pagesTitle: "Páginas",
  contactTitle: "Contato",
  responsibleTitle: "Responsável técnica",
  credit: { text: "Site desenvolvido por Vitor Otávio", url: "https://vitorportfolio-sites.vercel.app" },
  photosCredit: "Fotos: Unsplash.",
  /** Frase grande no fim do rodapé */
  motto: "O cuidado está no avesso.",
  cnpjLabel: "CNPJ",
  emailLabel: "E-mail",
  phoneLabel: "Telefone",
};
