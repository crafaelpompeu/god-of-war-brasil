export interface Character {
  name: string;
  title: string;
  era: "grega" | "nordica" | "ambas";
  bio: string;
  evolution: string[];
}

export const characters: Character[] = [
  {
    name: "Kratos",
    title: "O Fantasma de Esparta",
    era: "ambas",
    bio: "Guerreiro espartano, filho de Zeus e da mortal Calisto. Marcado pelas cinzas da própria família, torna-se Deus da Guerra e destrói o Olimpo.",
    evolution: [
      "Grécia: movido pela fúria e pela vingança contra Ares e depois contra todo o Olimpo.",
      "Fim da saga grega: escolhe liberar a Esperança para a humanidade.",
      "Terras nórdicas: tenta controlar a raiva e aprender a ser pai de Atreus.",
      "Ragnarök e Valhalla: aceita seu passado e se torna um deus que inspira, não que destrói.",
    ],
  },
  {
    name: "Atreus",
    title: "Loki",
    era: "nordica",
    bio: "Filho de Kratos e da gigante Faye. Arqueiro habilidoso, fala muitas línguas e descobre ser o Loki das profecias.",
    evolution: [
      "2018: um garoto frágil e curioso que esconde a doença causada por sua natureza divina.",
      "Descobre ser um deus e passa por uma fase de arrogância.",
      "Ragnarök: busca a própria identidade, infiltra-se em Asgard e parte sozinho em busca dos gigantes.",
    ],
  },
  {
    name: "Freya",
    title: "Rainha das Valquírias",
    era: "nordica",
    bio: "Deusa Vanir e mãe de Baldur. Ex-esposa de Odin, foi amaldiçoada a não poder sair de Midgard.",
    evolution: [
      "2018: aparece como a gentil bruxa da floresta.",
      "Após a morte de Baldur, jura vingança contra Kratos.",
      "Ragnarök: torna-se aliada e lidera os Vanir contra Odin.",
    ],
  },
  {
    name: "Mímir",
    title: "O Homem Mais Sábio Vivo",
    era: "nordica",
    bio: "Antigo conselheiro de Odin, preso numa árvore por 109 anos. Após ter a cabeça decepada por Kratos, viaja preso ao cinto dele.",
    evolution: ["Guia dos Nove Reinos e contador de histórias.", "Torna-se um verdadeiro amigo da família."],
  },
  {
    name: "Brok e Sindri",
    title: "Os Irmãos Anões",
    era: "nordica",
    bio: "Ferreiros que forjaram o Mjölnir e o Machado Leviatã. Brok é brusco e azul; Sindri, cuidadoso e obcecado por limpeza.",
    evolution: ["Ajudam pai e filho com armas e armaduras.", "Ragnarök traz um dos momentos mais tristes da série para os irmãos."],
  },
  {
    name: "Baldur",
    title: "O Estranho",
    era: "nordica",
    bio: "Filho de Freya e Odin. Protegido por um feitiço que o impede de sentir qualquer coisa — dor, frio ou prazer.",
    evolution: ["Persegue Kratos a mando de Odin.", "Perde o feitiço por uma flecha de visco e morre tentando se vingar da mãe."],
  },
  {
    name: "Thor",
    title: "Deus do Trovão",
    era: "nordica",
    bio: "Filho de Odin, empunha o Mjölnir. Um guerreiro cansado, que bebe para lidar com o passado.",
    evolution: ["Mencionado em 2018 como ameaça.", "Ragnarök: se rebela contra o pai e é morto por Odin."],
  },
  {
    name: "Odin",
    title: "O Pai de Todos",
    era: "nordica",
    bio: "Rei de Asgard, obcecado por conhecimento e por evitar o Ragnarök. Manipulador e carismático.",
    evolution: ["Antagonista nas sombras em 2018.", "Ragnarök: revela-se o grande vilão e é derrotado."],
  },
  {
    name: "Zeus",
    title: "Rei do Olimpo",
    era: "grega",
    bio: "Pai de Kratos. Temendo a profecia de ser morto pelo filho, trai Kratos e se torna seu maior inimigo.",
    evolution: ["God of War II: mata Kratos.", "God of War III: é derrotado em batalha final."],
  },
  {
    name: "Atena",
    title: "Deusa da Sabedoria",
    era: "grega",
    bio: "Guia de Kratos durante a saga grega, até se sacrificar por Zeus. Retorna como espírito com seus próprios planos.",
    evolution: ["Aliada nos primeiros jogos.", "Torna-se ambígua em God of War III e reaparece em Ragnarök."],
  },
  {
    name: "Ares",
    title: "Antigo Deus da Guerra",
    era: "grega",
    bio: "Deus a quem Kratos jurou servir. Responsável pela morte da família de Kratos.",
    evolution: ["Grande vilão do primeiro jogo, derrotado com a Caixa de Pandora."],
  },
  {
    name: "Faye",
    title: "Laufey, a Justa",
    era: "nordica",
    bio: "Segunda esposa de Kratos e mãe de Atreus. Gigante guerreira que planejou a jornada de pai e filho.",
    evolution: ["Sua morte dá início ao jogo de 2018.", "É revelada como protetora dos gigantes."],
  },
];

export interface Cameo {
  game: string;
  year: number;
  platforms: string;
  description: string;
}

export const cameos: Cameo[] = [
  { game: "Soulcalibur: Broken Destiny", year: 2009, platforms: "PSP", description: "Kratos é um lutador jogável e convidado especial da versão portátil." },
  { game: "Mortal Kombat (2011)", year: 2011, platforms: "PS3 / PS Vita", description: "Kratos entra na arena como personagem exclusivo das versões PlayStation, com fatalities próprios." },
  { game: "Hot Shots Golf: World Invitational", year: 2011, platforms: "PS Vita", description: "Kratos aparece como golfista disponível via conteúdo adicional." },
  { game: "LittleBigPlanet (série)", year: 2008, platforms: "PS3 / PSP / PS Vita", description: "Fantasias de Kratos e de outros personagens da série para o Sackboy." },
  { game: "PlayStation All-Stars Battle Royale", year: 2012, platforms: "PS3 / PS Vita", description: "Kratos é um dos lutadores principais, ao lado de outros ícones do PlayStation." },
  { game: "Fortnite", year: 2021, platforms: "Multiplataforma", description: "Kratos chegou como skin na Temporada 5 do Capítulo 2, com o Machado Leviatã como picareta." },
  { game: "Astro's Playroom", year: 2020, platforms: "PlayStation 5", description: "Robôs fazem referências a Kratos e às Lâminas do Caos espalhados pelas fases." },
  { game: "Astro Bot", year: 2024, platforms: "PlayStation 5", description: "Kratos e Atreus aparecem como bots colecionáveis, com o Machado Leviatã como poder." },
];

export interface NewsItem {
  title: string;
  date: string;
  tag: string;
  excerpt: string;
}

// Notícias de exemplo — edite esta lista para publicar as novidades do site.
export const news: NewsItem[] = [
  { title: "Sons of Sparta é lançado de surpresa", date: "Fevereiro de 2026", tag: "Lançamento", excerpt: "Anunciado no State of Play, o jogo 2D com o jovem Kratos e Deimos chegou ao PS5 no mesmo dia. A versão de PS4 saiu em novembro." },
  { title: "God of War completa 20 anos", date: "Março de 2025", tag: "Aniversário", excerpt: "Em 22 de março de 2025 a franquia comemorou duas décadas desde o lançamento do primeiro jogo no PlayStation 2." },
  { title: "Série live-action em produção", date: "2025", tag: "TV", excerpt: "A adaptação de God of War está em desenvolvimento pela Amazon para o Prime Video." },
  { title: "Ragnarök chega ao PC", date: "Setembro de 2024", tag: "Lançamento", excerpt: "God of War Ragnarök foi lançado para PC em 19 de setembro de 2024, incluindo a expansão Valhalla." },
  { title: "Valhalla: expansão gratuita", date: "Dezembro de 2023", tag: "DLC", excerpt: "A expansão roguelite Valhalla trouxe Kratos frente a frente com seu passado na Grécia." },
];

export interface TimelineEntry {
  order: number;
  game: string;
  event: string;
}

export const storyTimeline: TimelineEntry[] = [
  { order: 1, game: "Sons of Sparta", event: "Ainda jovem, Kratos treina na Agogê e parte com Deimos em busca de um cadete desaparecido." },
  { order: 2, game: "Ascension", event: "Kratos rompe o juramento com Ares e enfrenta as Fúrias." },
  { order: 3, game: "Chains of Olympus", event: "Servindo os deuses, salva Hélio e abandona a filha Calliope." },
  { order: 4, game: "God of War", event: "Derrota Ares com a Caixa de Pandora e se torna Deus da Guerra." },
  { order: 5, game: "Ghost of Sparta", event: "Encontra a mãe e o irmão Deimos, e mata Tânatos." },
  { order: 6, game: "Betrayal", event: "Acusado de matar Argos, aumenta o conflito com o Olimpo." },
  { order: 7, game: "God of War II", event: "Traído por Zeus, busca as Irmãs do Destino e volta no tempo." },
  { order: 8, game: "God of War III", event: "Destrói o Olimpo, mata Zeus e libera a Esperança." },
  { order: 9, game: "A Call from the Wilds", event: "Atreus vive sua primeira caçada em Midgard." },
  { order: 10, game: "God of War (2018)", event: "Pai e filho espalham as cinzas de Faye; Atreus é Loki." },
  { order: 11, game: "Ragnarök", event: "O fim dos tempos chega a Asgard e Odin cai." },
  { order: 12, game: "Valhalla", event: "Kratos enfrenta o passado e aceita ser o novo Deus da Guerra." },
];
