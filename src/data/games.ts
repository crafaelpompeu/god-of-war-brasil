export type Era = "grega" | "nordica";
export type GameKind = "original" | "colecao" | "expansao" | "spin-off";

export interface Game {
  slug: string;
  title: string;
  year: number;
  releaseDate: string;
  platforms: string[];
  developer: string;
  director?: string;
  era: Era;
  kind: GameKind;
  summary: string;
  story: string[];
  facts: string[];
}

export const kindLabel: Record<GameKind, string> = {
  original: "Jogo original",
  colecao: "Coleção / Remaster",
  expansao: "Expansão",
  "spin-off": "Spin-off",
};

export const eraLabel: Record<Era, string> = { grega: "Saga Grega", nordica: "Saga Nórdica" };

export const games: Game[] = [
  {
    slug: "god-of-war-2005",
    title: "God of War",
    year: 2005,
    releaseDate: "22 de março de 2005",
    platforms: ["PlayStation 2"],
    developer: "Santa Monica Studio",
    director: "David Jaffe",
    era: "grega",
    kind: "original",
    summary: "O início da jornada de vingança de Kratos contra Ares, o Deus da Guerra.",
    story: [
      "Kratos, um capitão espartano, jurou servir a Ares em troca de salvar sua vida em batalha. Enganado pelo deus, ele assassina a própria esposa e filha durante um ataque a uma vila, e as cinzas delas ficam grudadas em sua pele para sempre — nasce o Fantasma de Esparta.",
      "Após dez anos servindo aos deuses do Olimpo para se livrar dos pesadelos, Kratos recebe de Atena a missão final: deter Ares, que sitia Atenas. Para isso, precisa encontrar a Caixa de Pandora, escondida no Templo de Pandora, nas costas do titã Cronos.",
      "Com o poder da Caixa, Kratos derrota Ares e se torna o novo Deus da Guerra — mas os deuses não apagam seus pesadelos.",
    ],
    facts: [
      "Introduziu as icônicas Lâminas do Caos.",
      "Venceu diversos prêmios de Jogo do Ano em 2005.",
      "Foi remasterizado na God of War Collection (PS3, 2009).",
    ],
  },
  {
    slug: "god-of-war-ii",
    title: "God of War II",
    year: 2007,
    releaseDate: "13 de março de 2007",
    platforms: ["PlayStation 2"],
    developer: "Santa Monica Studio",
    director: "Cory Barlog",
    era: "grega",
    kind: "original",
    summary: "Traído por Zeus, Kratos busca as Irmãs do Destino para reescrever seu fim.",
    story: [
      "Como novo Deus da Guerra, Kratos lidera Esparta em conquistas pela Grécia, irritando o Olimpo. Zeus o engana, drena seus poderes divinos para a Espada do Olimpo e o mata em Rodes.",
      "Resgatado do Submundo pela titã Gaia, Kratos parte em busca das Irmãs do Destino para voltar no tempo e mudar o momento de sua traição.",
      "No clímax, Atena se sacrifica para proteger Zeus e revela que Kratos é filho do rei dos deuses. Kratos leva os Titãs ao passado para iniciar a guerra contra o Olimpo.",
    ],
    facts: [
      "Um dos últimos grandes lançamentos do PlayStation 2.",
      "Primeiro jogo dirigido por Cory Barlog, que voltaria para o God of War de 2018.",
    ],
  },
  {
    slug: "betrayal",
    title: "God of War: Betrayal",
    year: 2007,
    releaseDate: "20 de junho de 2007",
    platforms: ["Celulares (Java ME)"],
    developer: "Javaground / Sony Online Entertainment",
    era: "grega",
    kind: "spin-off",
    summary: "Aventura 2D para celulares que se passa entre God of War e God of War II.",
    story: [
      "Kratos, já Deus da Guerra, é acusado de assassinar Argos, a criatura de cem olhos enviada por Hera. Ele persegue o verdadeiro assassino para limpar seu nome — mas acaba matando Ceryx, mensageiro de Hermes, aumentando a desconfiança do Olimpo.",
    ],
    facts: ["Único jogo da série em 2D lateral.", "Lançado exclusivamente para celulares da época."],
  },
  {
    slug: "chains-of-olympus",
    title: "God of War: Chains of Olympus",
    year: 2008,
    releaseDate: "4 de março de 2008",
    platforms: ["PSP"],
    developer: "Ready at Dawn",
    era: "grega",
    kind: "original",
    summary: "Kratos, ainda servo dos deuses, precisa resgatar Hélio, o deus do Sol.",
    story: [
      "Durante seus dez anos servindo o Olimpo, Kratos descobre que Hélio foi sequestrado e o mundo mergulhou em escuridão. Morfeu aproveita para fazer os deuses dormirem.",
      "Kratos descobre que Perséfone, rainha do Submundo, planeja destruir o Pilar do Mundo. Ela o tenta com a chance de reencontrar a filha, Calliope, mas ele abandona a filha para salvar o mundo.",
    ],
    facts: ["Primeiro God of War portátil.", "Relançado na God of War: Origins Collection (PS3)."],
  },
  {
    slug: "god-of-war-iii",
    title: "God of War III",
    year: 2010,
    releaseDate: "16 de março de 2010",
    platforms: ["PlayStation 3"],
    developer: "Santa Monica Studio",
    director: "Stig Asmussen",
    era: "grega",
    kind: "original",
    summary: "O capítulo final da saga grega: a destruição do Olimpo.",
    story: [
      "Kratos e os Titãs escalam o Monte Olimpo. Traído também por Gaia, Kratos cai no Submundo e retorna para matar, um a um, Poseidon, Hades, Hélio, Hermes, Hera e Hércules, mergulhando o mundo no caos.",
      "Ao abrir novamente a Caixa de Pandora, ele descobre que o poder dentro dela era a Esperança. Após matar Zeus, Kratos se fere com a Espada do Olimpo, liberando a Esperança para a humanidade em vez de entregá-la a Atena.",
    ],
    facts: [
      "Primeiro jogo da série principal em alta definição.",
      "Remasterizado para PS4 em 2015 (God of War III Remastered).",
    ],
  },
  {
    slug: "ghost-of-sparta",
    title: "God of War: Ghost of Sparta",
    year: 2010,
    releaseDate: "2 de novembro de 2010",
    platforms: ["PSP"],
    developer: "Ready at Dawn",
    era: "grega",
    kind: "original",
    summary: "Kratos procura sua mãe e o irmão perdido, Deimos.",
    story: [
      "Atormentado por visões, o novo Deus da Guerra viaja até Atlântida e encontra sua mãe, Calisto, que revela que seu irmão Deimos está vivo, aprisionado por Tânatos, o deus da morte.",
      "Kratos resgata Deimos no Domínio da Morte. Os irmãos enfrentam Tânatos juntos, mas Deimos morre — e Kratos se afunda ainda mais no ódio aos deuses.",
    ],
    facts: ["Mostra a destruição de Atlântida.", "Relançado na God of War: Origins Collection."],
  },
  {
    slug: "ascension",
    title: "God of War: Ascension",
    year: 2013,
    releaseDate: "12 de março de 2013",
    platforms: ["PlayStation 3"],
    developer: "Santa Monica Studio",
    director: "Todd Papy",
    era: "grega",
    kind: "original",
    summary: "Prequel que mostra Kratos rompendo o juramento com Ares.",
    story: [
      "Seis meses após matar sua família, Kratos quer quebrar o juramento de sangue com Ares. Por isso é aprisionado e torturado pelas Fúrias, guardiãs da honra.",
      "Com ajuda de Orkos, filho de uma Fúria, Kratos derrota as três irmãs, liberta-se do juramento e passa a servir o Olimpo — dando início aos eventos do primeiro jogo.",
    ],
    facts: ["Primeiro e único jogo da série com modo multiplayer online.", "Cronologicamente, é o primeiro capítulo da história de Kratos."],
  },
  {
    slug: "god-of-war-2018",
    title: "God of War",
    year: 2018,
    releaseDate: "20 de abril de 2018",
    platforms: ["PlayStation 4", "PC (2022)"],
    developer: "Santa Monica Studio",
    director: "Cory Barlog",
    era: "nordica",
    kind: "original",
    summary: "Kratos recomeça nas terras nórdicas como pai de Atreus.",
    story: [
      "Anos depois da guerra contra o Olimpo, Kratos vive em Midgard. Após a morte de sua segunda esposa, Faye, ele e o filho Atreus partem para espalhar as cinzas dela no pico mais alto dos Nove Reinos.",
      "Perseguidos por Baldur, filho de Odin, eles contam com a ajuda da bruxa da floresta — Freya — e da cabeça falante de Mímir. Kratos volta a empunhar as Lâminas do Caos para salvar o filho.",
      "Em Jötunheim, descobrem que Faye era uma gigante e que o verdadeiro nome de Atreus é Loki. Um mural anuncia o Ragnarök.",
    ],
    facts: [
      "Eleito Jogo do Ano no The Game Awards 2018.",
      "Introduziu o Machado Leviatã e a câmera em plano contínuo, sem cortes.",
      "Chegou ao PC em janeiro de 2022.",
    ],
  },
  {
    slug: "a-call-from-the-wilds",
    title: "A Call from the Wilds",
    year: 2018,
    releaseDate: "1º de fevereiro de 2018",
    platforms: ["Facebook Messenger"],
    developer: "Santa Monica Studio",
    era: "nordica",
    kind: "spin-off",
    summary: "Aventura em texto que narra a primeira caçada de Atreus.",
    story: [
      "Prelúdio do jogo de 2018 em formato de texto: Atreus sai sozinho para sua primeira caçada, enfrenta um draugr e tem seu primeiro contato com a magia.",
    ],
    facts: ["Lançado como ação promocional antes do God of War (2018)."],
  },
  {
    slug: "ragnarok",
    title: "God of War Ragnarök",
    year: 2022,
    releaseDate: "9 de novembro de 2022",
    platforms: ["PlayStation 4", "PlayStation 5", "PC (2024)"],
    developer: "Santa Monica Studio",
    director: "Eric Williams",
    era: "nordica",
    kind: "original",
    summary: "O Fimbulwinter chega ao fim e o Ragnarök se aproxima.",
    story: [
      "Três anos depois, o Fimbulwinter cobre Midgard. Odin e Thor visitam Kratos e Atreus, que busca respostas sobre seu destino como Loki e sobre o deus da guerra Tyr.",
      "Pai e filho viajam pelos Nove Reinos, reúnem aliados e enfrentam a profecia que prevê a morte de Kratos. Atreus se infiltra em Asgard e descobre os planos de Odin.",
      "No Ragnarök, Asgard é destruída e Odin é derrotado. Kratos descobre um novo mural em que é venerado como um deus protetor, enquanto Atreus parte sozinho em busca dos gigantes.",
    ],
    facts: [
      "Um dos lançamentos mais rápidos da história do PlayStation.",
      "Chegou ao PC em 19 de setembro de 2024.",
    ],
  },
  {
    slug: "ragnarok-valhalla",
    title: "God of War Ragnarök: Valhalla",
    year: 2023,
    releaseDate: "12 de dezembro de 2023",
    platforms: ["PlayStation 4", "PlayStation 5", "PC (2024)"],
    developer: "Santa Monica Studio",
    era: "nordica",
    kind: "expansao",
    summary: "Expansão gratuita em estilo roguelite: Kratos enfrenta seu passado.",
    story: [
      "Convidado por uma misteriosa força, Kratos entra em Valhalla com Mímir. Cada tentativa o leva a confrontar memórias da Grécia, até decidir se aceita o papel de novo Deus da Guerra nórdico.",
    ],
    facts: ["Distribuída gratuitamente para donos de Ragnarök.", "Traz de volta ecos da saga grega."],
  },
  {
    slug: "sons-of-sparta",
    title: "God of War Sons of Sparta",
    year: 2026,
    releaseDate: "12 de fevereiro de 2026 (PS5) · 16 de novembro de 2026 (PS4)",
    platforms: ["PlayStation 5", "PlayStation 4"],
    developer: "Mega Cat Studios / Santa Monica Studio",
    director: "Zack Manko e Nate Flynn",
    era: "grega",
    kind: "original",
    summary: "Aventura 2D em pixel art com o jovem Kratos e seu irmão Deimos no treinamento espartano.",
    story: [
      "Antes de ser um deus, Kratos era um jovem espartano. Durante o duro treinamento na Agogê ao lado do irmão Deimos, um colega cadete desaparece, e os irmãos juram encontrá-lo.",
      "A jornada pela Lacônia os coloca contra criaturas da mitologia grega e um culto secreto que ameaça Esparta, fortalecendo o laço entre os dois.",
      "A história é narrada por um Kratos adulto, então capitão do exército espartano, como lição para sua filha Calliope.",
    ],
    facts: [
      "É o primeiro capítulo cronológico de toda a série.",
      "Metroidvania 2D em pixel art, com lança, escudo e os Dons do Olimpo.",
      "Marca o retorno de TC Carson como voz do Kratos adulto, o narrador.",
      "Anunciado e lançado no mesmo dia, no State of Play de 12 de fevereiro de 2026.",
    ],
  },
  {
    slug: "god-of-war-collection",
    title: "God of War Collection",
    year: 2009,
    releaseDate: "17 de novembro de 2009",
    platforms: ["PlayStation 3", "PS Vita (2014)"],
    developer: "Bluepoint Games",
    era: "grega",
    kind: "colecao",
    summary: "God of War e God of War II remasterizados em HD.",
    story: ["Reúne os dois primeiros jogos do PS2 em alta definição, com troféus e 60 quadros por segundo."],
    facts: ["Inaugurou a tendência de coleções HD no PS3."],
  },
  {
    slug: "origins-collection",
    title: "God of War: Origins Collection",
    year: 2011,
    releaseDate: "13 de setembro de 2011",
    platforms: ["PlayStation 3"],
    developer: "Ready at Dawn",
    era: "grega",
    kind: "colecao",
    summary: "Chains of Olympus e Ghost of Sparta em HD com suporte a 3D.",
    story: ["Traz os dois jogos de PSP remasterizados para o PS3."],
    facts: ["Suporte a 3D estereoscópico."],
  },
  {
    slug: "saga",
    title: "God of War Saga",
    year: 2012,
    releaseDate: "28 de agosto de 2012",
    platforms: ["PlayStation 3"],
    developer: "Santa Monica Studio",
    era: "grega",
    kind: "colecao",
    summary: "Os cinco jogos da saga grega até então reunidos em um pacote.",
    story: ["Inclui God of War Collection, Origins Collection e God of War III."],
    facts: ["Lançado na América do Norte como parte da linha PlayStation Collection."],
  },
  {
    slug: "god-of-war-iii-remastered",
    title: "God of War III Remastered",
    year: 2015,
    releaseDate: "14 de julho de 2015",
    platforms: ["PlayStation 4"],
    developer: "Wholesale Algorithms / Santa Monica Studio",
    era: "grega",
    kind: "colecao",
    summary: "O fim da saga grega em 1080p e 60 quadros por segundo.",
    story: ["Versão remasterizada de God of War III, com modo foto e todas as roupas extras."],
    facts: ["Primeiro God of War no PS4."],
  },
];

export const getGame = (slug: string) => games.find((g) => g.slug === slug);
