/**
 * MÚSICAS LITÚRGICAS — APLICATIVO MODULAR
 * Gerenciador da Primeira Tela e Modo Roteiro da Missa (23º Domingo)
 * Com Player de Áudio de Ensaio, Auto-Scroll e Troca Pontual
 */

// Banco de Dados Oficial do 23º Domingo do Tempo Comum (Ano B)
const missaDomingo23 = [
  {
    id: "dom23-1",
    step: 1,
    moment: "Entrada",
    title: "O Senhor é Rei",
    author: "Pe. Zezinho",
    folhetoLabel: "O Domingo nº 01",
    tone: "G",
    duration: 36,
    cifra: `[G]       [D]          [Em]
O Senhor é Rei, o Senhor é meu Pastor e nada me faltará!
[C]          [G]          [D]
Sobre as águas serenas me leva a descansar,
[C]          [D]          [G]
Para a glória do Seu Santo Nome!

[G]         [D]          [Em]
Ainda que eu ande pelo vale da sombra e da morte,
[C]         [G]          [D]
Nada temerei, pois Tu estás comigo!
[C]         [D]          [G]
O Teu bordão e Teu cajado me confortam!`
  },
  {
    id: "dom23-2",
    step: 2,
    moment: "Ato Penitencial",
    title: "Senhor, Tende Piedade de Nós",
    author: "Tradicional Litúrgico",
    folhetoLabel: "O Domingo nº 02",
    tone: "Dm",
    duration: 28,
    cifra: `[Dm]           [Gm]           [A7]        [Dm]
Senhor, tende piedade e perdoai a nossa culpa!
[F]            [C]            [A7]        [Dm]
Cristo, tende piedade de nós, pecadores!
[Dm]           [Gm]           [A7]        [Dm]
Senhor, tende piedade de nós, conduz-nos à vida eterna!`
  },
  {
    id: "dom23-3",
    step: 3,
    moment: "Glória",
    title: "Glória a Deus nas Alturas",
    author: "Eliana Ribeiro",
    folhetoLabel: "O Domingo nº 03",
    tone: "D",
    duration: 45,
    cifra: `[D]            [A]            [Bm]           [G]
Glória a Deus nas alturas, e paz na terra aos homens por Ele amados!
[D]            [A]            [G]            [D]
Senhor Deus, Rei dos céus, Deus Pai todo-poderoso!
[G]            [A]            [D]            [Bm]
Nós Vos louvamos, Vos bendizemos, Vos adoramos e glorificamos,
[Em]           [A7]           [D]
Nós Vos damos graças por Vossa imensa glória!`
  },
  {
    id: "dom23-4",
    step: 4,
    moment: "Salmo Responsorial",
    title: "Sl 145 - Bendize, ó Minha Alma, ao Senhor",
    author: "Liturgia da Palavra",
    folhetoLabel: "O Domingo (Salmo)",
    tone: "C",
    duration: 32,
    cifra: `[C]          [G]          [Am]      [F]
R. Bendize, ó minha alma, bendize ao Senhor!
[C]          [G]          [F]       [C]
Bendize, ó minha alma, ao Senhor meu Deus!

[C]            [G]            [Am]
1. O Senhor é fiel para sempre,
[F]            [Dm]           [G]
Faz justiça aos que são oprimidos;
[C]            [Em]           [F]
Ele dá alimento aos famintos,
[Dm]           [G]            [C]
É o Senhor quem liberta os cativos!`
  },
  {
    id: "dom23-5",
    step: 5,
    moment: "Aclamação ao Evangelho",
    title: "Aleluia, Como o Pai me Amou",
    author: "Frei Fabreti",
    folhetoLabel: "O Domingo nº 04",
    tone: "E",
    duration: 25,
    cifra: `[E]     [B]    [C#m]    [A]     [B]   [E]
Aleluia! Aleluia! A minh'alma se alegra no Senhor!
[E]     [B]    [C#m]    [A]     [B]   [E]
Aleluia! Aleluia! Cantemos com amor!

[A]          [B]         [G#m]       [C#m]
Minhas ovelhas escutam a minha voz, diz o Senhor:
[A]          [B]         [E]
Eu as conheço e elas me seguem!`
  },
  {
    id: "dom23-6",
    step: 6,
    moment: "Ofertório",
    title: "Os Grãos Que Formam a Espiga",
    author: "CNBB Litúrgico",
    folhetoLabel: "O Domingo nº 05",
    tone: "F",
    duration: 40,
    cifra: `[F]             [Bb]           [C]            [F]
Os grãos que formam a espiga se unem no mesmo pão!
[Dm]            [Gm]           [C]            [F]
Assim também nós, Teu povo, vivamos em comunhão!

[Bb]            [C]            [Am]           [Dm]
Recebe, Senhor, as ofertas que pomos no Teu altar:
[Gm]            [C]            [F]
O fruto da nossa terra e o dom do nosso cantar!`
  },
  {
    id: "dom23-7",
    step: 7,
    moment: "Santo",
    title: "Santo, Santo, Santo é o Senhor",
    author: "Pe. Jonas Abib",
    folhetoLabel: "O Domingo nº 06",
    tone: "Am",
    duration: 30,
    cifra: `[Am]          [Dm]          [G]          [C]
Santo, Santo, Santo é o Senhor, Deus do universo!
[F]           [Dm]          [E7]         [Am]
O céu e a terra proclamam a Vossa glória!
[Am]          [Dm]          [G]          [C]
Hosana nas alturas! Bendito o que vem em nome do Senhor!
[F]           [Dm]          [E7]         [Am]
Hosana, hosana nas alturas!`
  },
  {
    id: "dom23-8",
    step: 8,
    moment: "Cordeiro",
    title: "Cordeiro de Deus que Tirais o Pecado",
    author: "Fraternidade",
    folhetoLabel: "O Domingo nº 07",
    tone: "Em",
    duration: 26,
    cifra: `[Em]          [D]           [C]           [B7]
Cordeiro de Deus que tirais o pecado do mundo, tende piedade de nós!
[Em]          [D]           [C]           [B7]
Cordeiro de Deus que tirais o pecado do mundo, tende piedade de nós!
[Am]          [Em]          [B7]          [Em]
Cordeiro de Deus que tirais o pecado do mundo, dai-nos a paz!`
  },
  {
    id: "dom23-9",
    step: 9,
    moment: "Comunhão",
    title: "Vós Sois o Pão da Vida",
    author: "Ziza Fernandes",
    folhetoLabel: "O Domingo nº 08",
    tone: "D",
    duration: 50,
    cifra: `[D]              [A]          [Bm]           [F#m]
Vós sois o pão da vida, que desceu dos céus para nos salvar!
[G]              [D]          [Em]           [A7]
Quem comer deste pão viverá para sempre!

[D]              [A]          [Bm]           [F#m]
Tua carne é verdadeira comida, Teu sangue é verdadeira bebida:
[G]              [D]          [Em]     [A7]    [D]
Quem permanece em Mim e Eu nele, jamais perecerá!`
  },
  {
    id: "dom23-10",
    step: 10,
    moment: "Envio / Final",
    title: "Ide em Paz e Anunciai",
    author: "Comunidade Shalom",
    folhetoLabel: "O Domingo nº 09",
    tone: "A",
    duration: 35,
    cifra: `[A]              [E]          [F#m]          [D]
Ide em paz, e o Senhor vos acompanhe nesta missão!
[A]              [E]          [D]            [A]
Com Maria, nossa Mãe, levaremos a salvação!

[F#m]            [C#m]        [D]            [A]
Ide pelo mundo e anunciai a Boa Nova a todos os povos!
[D]              [A]          [E7]           [A]
O Reino de Deus chegou ao vosso coração!`
  }
];

// Catálogo de Missas Planejadas por Data (Setembro/2026)
const missasPlanejadas = {
  "2026-09-07": {
    dateKey: "2026-09-07",
    dateFormatted: "Domingo, 07 de Setembro de 2026",
    shortDate: "07/09",
    title: "23º Domingo do Tempo Comum",
    ano: "Ano B",
    cor: "Verde Litúrgico",
    salmo: "Sl 145(146) — \"Bendize, ó minha alma, ao Senhor!\"",
    status: "Ativa",
    songs: missaDomingo23
  },
  "2026-09-14": {
    dateKey: "2026-09-14",
    dateFormatted: "Domingo, 14 de Setembro de 2026",
    shortDate: "14/09",
    title: "24º Domingo do Tempo Comum",
    ano: "Ano B",
    cor: "Verde Litúrgico",
    salmo: "Sl 114 — \"Andarei na presença de Deus, junto à terra dos vivos!\"",
    status: "Planejada",
    songs: [
      {
        id: "dom24-1",
        step: 1,
        moment: "Entrada",
        title: "Toda a Terra Te Louve",
        author: "Hinário Litúrgico Paulus",
        folhetoLabel: "O Domingo nº 01",
        tone: "D",
        duration: 38,
        cifra: `[D]              [G]            [A]            [D]
Toda a terra Te adore, Senhor, e cante louvores ao Teu Nome!
[Bm]             [Em]           [A7]           [D]
Vinde e vede as obras de Deus, Seus prodígios no meio dos homens!`
      },
      {
        id: "dom24-2",
        step: 2,
        moment: "Ato Penitencial",
        title: "Senhor, Que Sois o Caminho",
        author: "Comunidade Recado",
        folhetoLabel: "O Domingo nº 02",
        tone: "Am",
        duration: 30,
        cifra: `[Am]             [Dm]           [E7]           [Am]
Senhor, que sois o Caminho que nos leva ao Pai: tende piedade de nós!
[F]              [Dm]           [E7]           [Am]
Cristo, que sois a Verdade que ilumina o povo: tende piedade de nós!`
      },
      {
        id: "dom24-3",
        step: 3,
        moment: "Glória",
        title: "Glória a Deus no Céu",
        author: "Frei Luiz",
        folhetoLabel: "O Domingo nº 03",
        tone: "G",
        duration: 42,
        cifra: `[G]          [D]          [Em]         [C]
Glória a Deus nas alturas e paz na terra aos homens!
[G]          [D]          [C]          [G]
Nós Vos louvamos, Vos bendizemos, Senhor nosso Deus!`
      },
      {
        id: "dom24-4",
        step: 4,
        moment: "Salmo Responsorial",
        title: "Sl 114 - Andarei na Presença de Deus",
        author: "Liturgia da Palavra",
        folhetoLabel: "O Domingo (Salmo)",
        tone: "G",
        duration: 35,
        cifra: `[G]              [C]            [D]            [G]
R. Andarei na presença de Deus, junto à terra dos vivos!
[Em]             [Am]           [D7]           [G]
Eu amo o Senhor, porque Ele ouviu a voz da minha prece!`
      },
      {
        id: "dom24-5",
        step: 5,
        moment: "Aclamação ao Evangelho",
        title: "Aleluia, Tu Tens Palavras de Vida",
        author: "Coral Palestrina",
        folhetoLabel: "O Domingo nº 04",
        tone: "C",
        duration: 24,
        cifra: `[C]       [G]        [Am]       [F]     [G]    [C]
Aleluia! Aleluia! Bendito o que vem em nome do Pai!
[Am]             [Dm]           [G]            [C]
A quem iremos nós, Senhor? Só Tu tens palavras de vida eterna!`
      },
      {
        id: "dom24-6",
        step: 6,
        moment: "Ofertório",
        title: "Sabes, Senhor, o Que Temos é Tão Pouco",
        author: "Pe. Zezinho",
        folhetoLabel: "O Domingo nº 05",
        tone: "F",
        duration: 44,
        cifra: `[F]              [Bb]           [C]            [F]
Sabes, Senhor, o que temos é tão pouco pra dar!
[Dm]             [Gm]           [C]            [F]
Mas este pouco nós queremos com os irmãos partilhar!`
      },
      {
        id: "dom24-7",
        step: 7,
        moment: "Santo",
        title: "O Senhor é Santo",
        author: "Banda Dom",
        folhetoLabel: "O Domingo nº 06",
        tone: "Em",
        duration: 32,
        cifra: `[Em]          [C]           [D]           [G]
Santo, Santo, Santo é o Senhor Deus do universo!
[C]           [Am]          [B7]          [Em]
Céus e terra estão cheios da Vossa imensa glória!`
      },
      {
        id: "dom24-8",
        step: 8,
        moment: "Cordeiro",
        title: "Cordeiro de Deus (Canto Litúrgico)",
        author: "Tradicional",
        folhetoLabel: "O Domingo nº 07",
        tone: "Dm",
        duration: 26,
        cifra: `[Dm]          [Gm]          [A7]          [Dm]
Cordeiro de Deus que tirais o pecado do mundo, tende piedade de nós!`
      },
      {
        id: "dom24-9",
        step: 9,
        moment: "Comunhão",
        title: "Eu Sou o Pão Que Vem do Céu",
        author: "Pe. Reginaldo Manzotti",
        folhetoLabel: "O Domingo nº 08",
        tone: "G",
        duration: 52,
        cifra: `[G]              [D]            [Em]           [Bm]
Eu sou o pão que vem do céu, quem crer em Mim não morrerá!
[C]              [G]            [Am]           [D]
Venham comer da minha mesa, a vida eterna Eu vos darei!`
      },
      {
        id: "dom24-10",
        step: 10,
        moment: "Envio / Final",
        title: "Ide por Todo o Mundo",
        author: "Maranathá",
        folhetoLabel: "O Domingo nº 09",
        tone: "A",
        duration: 34,
        cifra: `[A]              [E]            [F#m]          [D]
Ide por todo o mundo e pregai o Evangelho a toda criatura!
[A]              [E]            [D]            [A]
Eis que estou convosco todos os dias, até o fim dos tempos!`
      }
    ]
  },
  "2026-09-21": {
    dateKey: "2026-09-21",
    dateFormatted: "Domingo, 21 de Setembro de 2026",
    shortDate: "21/09",
    title: "25º Domingo do Tempo Comum",
    ano: "Ano B",
    cor: "Verde Litúrgico",
    salmo: "Sl 53 — \"É o Senhor quem sustenta a minha vida!\"",
    status: "Planejada",
    songs: [
      {
        id: "dom25-1",
        step: 1,
        moment: "Entrada",
        title: "O Povo de Deus no Deserto Andava",
        author: "CNBB",
        folhetoLabel: "O Domingo nº 01",
        tone: "E",
        duration: 36,
        cifra: `[E]              [B]            [C#m]          [A]
O povo de Deus no deserto andava, mas à sua frente alguém caminhava!
[E]              [B]            [A]            [E]
O povo de Deus era conduzido pelo Deus da aliança, do amor incontido!`
      },
      {
        id: "dom25-2",
        step: 2,
        moment: "Salmo Responsorial",
        title: "Sl 53 - É o Senhor Quem Sustenta a Minha Vida",
        author: "Liturgia da Palavra",
        folhetoLabel: "O Domingo (Salmo)",
        tone: "D",
        duration: 34,
        cifra: `[D]              [A]            [Bm]           [G]
R. É o Senhor quem sustenta a minha vida, Nele confio e nada temo!`
      },
      {
        id: "dom25-3",
        step: 3,
        moment: "Comunhão",
        title: "Onde Reina o Amor, Fraterno Amor",
        author: "Comunidade de Taizé",
        folhetoLabel: "O Domingo nº 08",
        tone: "F",
        duration: 48,
        cifra: `[F]         [C]        [Dm]       [Bb]
Onde reina o amor, fraterno amor,
[F]         [C]        [F]
Onde reina o amor, Deus aí está!`
      }
    ]
  },
  "2026-09-28": {
    dateKey: "2026-09-28",
    dateFormatted: "Domingo, 28 de Setembro de 2026",
    shortDate: "28/09",
    title: "26º Domingo do Tempo Comum",
    ano: "Ano B",
    cor: "Verde Litúrgico",
    salmo: "Sl 18 — \"A lei do Senhor Deus é perfeita, conforto para a alma!\"",
    status: "Planejada",
    songs: [
      {
        id: "dom26-1",
        step: 1,
        moment: "Entrada",
        title: "Canta Meu Povo",
        author: "Pe. Zezinho",
        folhetoLabel: "O Domingo nº 01",
        tone: "C",
        duration: 36,
        cifra: `[C]              [G]            [Am]           [F]
Canta, meu povo, canta o teu louvor! Deus fez em nós maravilhas de amor!`
      },
      {
        id: "dom26-2",
        step: 2,
        moment: "Salmo Responsorial",
        title: "Sl 18 - A Lei do Senhor Deus é Perfeita",
        author: "Liturgia da Palavra",
        folhetoLabel: "O Domingo (Salmo)",
        tone: "G",
        duration: 35,
        cifra: `[G]              [C]            [D]            [G]
R. A lei do Senhor Deus é perfeita, conforto para a alma!`
      },
      {
        id: "dom26-3",
        step: 3,
        moment: "Comunhão",
        title: "Pão da Vida, Novo Alento",
        author: "Coral Arquidiocesano",
        folhetoLabel: "O Domingo nº 08",
        tone: "D",
        duration: 50,
        cifra: `[D]              [A]            [Bm]           [G]
Pão da vida, novo alento, Tu nos dás a salvação!`
      }
    ]
  }
};

// Músicas alternativas para substituição pontual [⇄ Trocar]
const swapAlternatives = {
  "Entrada": [
    { title: "Um Certo Galileu", author: "Pe. Zezinho", tone: "C", folhetoLabel: "Tradicional Paroquial", cifra: "[C]  [G]  [Am]  [F]\nUm certo dia, à beira mar..." },
    { title: "Toda a Bíblia é Comunicação", author: "Pe. Jonas", tone: "D", folhetoLabel: "Mês da Bíblia", cifra: "[D]  [A]  [G]  [D]\nToda a Bíblia é comunicação de um Deus de Amor!" }
  ],
  "Ato Penitencial": [
    { title: "Perdão, Senhor, Tantos Erros Cometi", author: "Fraternidade", tone: "Em", folhetoLabel: "Popular", cifra: "[Em]  [Am]  [B7]\nPerdão Senhor, tantos erros cometi..." }
  ],
  "Glória": [
    { title: "Glória a Deus no Céu (Frei Luiz)", author: "Frei Luiz", tone: "G", folhetoLabel: "Coral Litúrgico", cifra: "[G]  [D]  [Em]  [C]\nGlória, Glória, ao Pai Criador!" }
  ],
  "Santo": [
    { title: "Santo dos Anjos", author: "Comunidade Anjos", tone: "D", folhetoLabel: "Jovens", cifra: "[D]  [A]  [Bm]  [G]\nSanto, Santo, Santo, Deus do universo!" }
  ],
  "Comunhão": [
    { title: "Venham Trabalhar na Minha Vinha", author: "Pe. Zezinho", tone: "C", folhetoLabel: "Hinário", cifra: "[C]  [G]  [F]  [C]\nVenham trabalhar na minha vinha, dilatar meu Reino..." }
  ]
};

// Escalas cromáticas com inteligência enarmônica (sustenidos vs bemóis — Padrão HTML Revisado)
const SCALE_SHARP = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const SCALE_FLAT  = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const chromaticScale = SCALE_SHARP;

const NOTE_MAP = {
  "C": 0, "B#": 0, "C#": 1, "Db": 1, "D": 2, "D#": 3, "Eb": 3,
  "E": 4, "Fb": 4, "F": 5, "E#": 5, "F#": 6, "Gb": 6, "G": 7,
  "G#": 8, "Ab": 8, "A": 9, "A#": 10, "Bb": 10, "B": 11, "Cb": 11
};

const FLAT_KEYS = ["F", "Bb", "Eb", "Ab", "Db", "Gm", "Dm", "Cm", "Fm", "Bbm", "Ebm"];

// Estado Global da Aplicação
const appState = {
  currentScreen: "auth", // Começa na autenticação obrigatória
  isAuthenticated: false,
  currentUser: null,
  authMode: "login", // "login" ou "register"
  activeFolheto: "caderno-piedade",
  activeDateKey: "2026-12-23", // Data ativa padrão (3ª Noite do Tríduo da Sagrada Família — Compaixão)
  activeMissa: (typeof missasReais !== "undefined" && missasReais["2026-12-23"])
    ? JSON.parse(JSON.stringify(missasReais["2026-12-23"].songs))
    : JSON.parse(JSON.stringify(missaDomingo23)),
  currentStageIndex: 0,
  stageTranspositions: {},
  stageCapos: {},
  stageFontSize: 14,
  stageNightMode: false,
  wakeLock: null,
  autoScrollActive: false,
  autoScrollSpeedLevel: 2, // 1 a 5 (padrão Vel 2)
  autoScrollAnimFrame: null,
  lastScrollTimestamp: null,
  fractionalScrollAccumulator: 0,

  // Player de Áudio de Ensaio e Estúdio
  isPlayingAudio: false,
  audioCurrentTime: 0,
  audioDuration: 0,
  audioPlaybackRate: 1.0,
  audioInterval: null,
  audioCtx: null,
  currentAudioTrackIndex: 0,
  audioAutoPlaySequence: true,
  audioOwner: "audio",
  audioPlayingDateKey: null,
  hasActiveAudioSession: false,

  // Modal Avulso
  activeSongModal: null,
  singleSongTransposition: 0,
  singleFontSize: 14
};

// Elementos do DOM
const dom = {
  appShell: document.querySelector(".app-shell"),
  // Telas
  authScreen: document.getElementById("authScreen"),
  massesScreen: document.getElementById("massesScreen"),
  homeScreen: document.getElementById("homeScreen"),
  audioScreen: document.getElementById("audioScreen"),
  stageScreen: document.getElementById("stageScreen"),

  // Mini-Player Persistente Global & Instalação PWA
  globalMiniPlayer: document.getElementById("globalMiniPlayer"),
  miniPlayerOpenAudio: document.getElementById("miniPlayerOpenAudio"),
  miniPlayerTitle: document.getElementById("miniPlayerTitle"),
  miniPlayerSubtitle: document.getElementById("miniPlayerSubtitle"),
  btnMiniPlayPause: document.getElementById("btnMiniPlayPause"),
  btnMiniNext: document.getElementById("btnMiniNext"),
  btnMiniClose: document.getElementById("btnMiniClose"),
  btnInstallAppMasses: document.getElementById("btnInstallAppMasses"),
  btnInstallAppHome: document.getElementById("btnInstallAppHome"),
  installGuideModal: document.getElementById("installGuideModal"),
  btnCloseInstallModal: document.getElementById("btnCloseInstallModal"),
  btnConfirmInstallClose: document.getElementById("btnConfirmInstallClose"),
  installGuideSteps: document.getElementById("installGuideSteps"),

  // Elementos do Hub de Missas (Tela 1 Pós-Login)
  userDisplayNameMasses: document.getElementById("userDisplayNameMasses"),
  btnUserMassesHeader: document.getElementById("btnUserMassesHeader"),
  nextMassHeroCard: document.getElementById("nextMassHeroCard"),
  selectedMassTag: document.getElementById("selectedMassTag"),
  nextMassTitle: document.getElementById("nextMassTitle"),
  nextMassDate: document.getElementById("nextMassDate"),
  nextMassSalmo: document.getElementById("nextMassSalmo"),
  nextMassPill: document.getElementById("nextMassPill"),
  btnHeroOpenRepertoire: document.getElementById("btnHeroOpenRepertoire"),
  btnHeroOpenAudio: document.getElementById("btnHeroOpenAudio"),
  btnHeroOpenStage: document.getElementById("btnHeroOpenStage"),
  massSearchInput: document.getElementById("massSearchInput"),
  btnClearMassSearch: document.getElementById("btnClearMassSearch"),
  massesCardFeed: document.getElementById("massesCardFeed"),
  navMassesTab: document.getElementById("navMassesTab"),
  navHomeTabFromMasses: document.getElementById("navHomeTabFromMasses"),
  navAudioTabFromMasses: document.getElementById("navAudioTabFromMasses"),
  navStageTabFromMasses: document.getElementById("navStageTabFromMasses"),
  btnHomeBackToMasses: document.getElementById("btnHomeBackToMasses"),
  homeHeaderSubtitle: document.getElementById("homeHeaderSubtitle"),
  btnHomeOpenAudio: document.getElementById("btnHomeOpenAudio"),
  btnExportPdfHome: document.getElementById("btnExportPdfHome"),
  btnExportPdfStage: document.getElementById("btnExportPdfStage"),
  navOpenAudioFromHome: document.getElementById("navOpenAudioFromHome"),

  // Elementos da Tela 3: Ouvir Repertório / Estúdio de Áudio
  btnAudioBackToMasses: document.getElementById("btnAudioBackToMasses"),
  audioHeaderSubtitle: document.getElementById("audioHeaderSubtitle"),
  btnAudioGoToStage: document.getElementById("btnAudioGoToStage"),
  deckMomentBadge: document.getElementById("deckMomentBadge"),
  deckStatusBadge: document.getElementById("deckStatusBadge"),
  deckSongTitle: document.getElementById("deckSongTitle"),
  deckSongMeta: document.getElementById("deckSongMeta"),
  deckProgressContainer: document.getElementById("deckProgressContainer"),
  deckProgressBar: document.getElementById("deckProgressBar"),
  deckCurrentTime: document.getElementById("deckCurrentTime"),
  deckTotalTime: document.getElementById("deckTotalTime"),
  btnDeckPrev: document.getElementById("btnDeckPrev"),
  btnDeckRewind: document.getElementById("btnDeckRewind"),
  btnDeckPlayPause: document.getElementById("btnDeckPlayPause"),
  deckPlayIcon: document.getElementById("deckPlayIcon"),
  btnDeckForward: document.getElementById("btnDeckForward"),
  btnDeckNext: document.getElementById("btnDeckNext"),
  btnDeckAutoPlay: document.getElementById("btnDeckAutoPlay"),
  btnToggleDeckLyrics: document.getElementById("btnToggleDeckLyrics"),
  deckLyricsArrow: document.getElementById("deckLyricsArrow"),
  deckLyricsDrawer: document.getElementById("deckLyricsDrawer"),
  deckLyricsText: document.getElementById("deckLyricsText"),
  audioTracksCountBadge: document.getElementById("audioTracksCountBadge"),
  audioTracksContainer: document.getElementById("audioTracksContainer"),
  navMassesFromAudio: document.getElementById("navMassesFromAudio"),
  navHomeFromAudio: document.getElementById("navHomeFromAudio"),
  navStageFromAudio: document.getElementById("navStageFromAudio"),

  // Elementos da Tela de Autenticação Obrigatória
  btnModeLogin: document.getElementById("btnModeLogin"),
  btnModeRegister: document.getElementById("btnModeRegister"),
  authFeedbackBox: document.getElementById("authFeedbackBox"),
  formAuthEmail: document.getElementById("formAuthEmail"),
  formAuthRegister: document.getElementById("formAuthRegister"),
  authInputEmail: document.getElementById("authInputEmail"),
  authInputPassword: document.getElementById("authInputPassword"),
  btnSubmitEmailAuth: document.getElementById("btnSubmitEmailAuth"),
  registerName: document.getElementById("registerName"),
  registerEmail: document.getElementById("registerEmail"),
  registerPhone: document.getElementById("registerPhone"),
  registerPassword: document.getElementById("registerPassword"),
  registerConfirmPassword: document.getElementById("registerConfirmPassword"),
  btnSubmitRegister: document.getElementById("btnSubmitRegister"),
  linkForgotPassword: document.getElementById("linkForgotPassword"),
  licenseBadgeText: document.getElementById("licenseBadgeText"),
  signupPromptText: document.getElementById("signupPromptText"),
  linkToggleAuthMode: document.getElementById("linkToggleAuthMode"),
  authLiturgicalSeasonBadge: document.getElementById("authLiturgicalSeasonBadge"),
  authLiturgicalTag: document.getElementById("authLiturgicalTag"),
  userDisplayName: document.getElementById("userDisplayName"),

  // Modal de Recuperação Real de Senha por E-mail
  recoveryModal: document.getElementById("recoveryModal"),
  btnCloseRecoveryModal: document.getElementById("btnCloseRecoveryModal"),
  recoveryFeedbackBox: document.getElementById("recoveryFeedbackBox"),
  recoveryStep1: document.getElementById("recoveryStep1"),
  recoveryStep2: document.getElementById("recoveryStep2"),
  recoveryInputEmail: document.getElementById("recoveryInputEmail"),
  btnSendRecoveryCode: document.getElementById("btnSendRecoveryCode"),
  btnBackToRecoveryStep1: document.getElementById("btnBackToRecoveryStep1"),
  recoverySentNotice: document.getElementById("recoverySentNotice"),
  recoveryCodeInput: document.getElementById("recoveryCodeInput"),
  recoveryNewPassword: document.getElementById("recoveryNewPassword"),
  recoveryConfirmPassword: document.getElementById("recoveryConfirmPassword"),
  btnSubmitNewPassword: document.getElementById("btnSubmitNewPassword"),

  // Navegação e Gatilhos
  btnPlayRoteiro: document.getElementById("btnPlayRoteiro"),
  navOpenRoteiro: document.getElementById("navOpenRoteiro"),
  btnBackFromStage: document.getElementById("btnBackFromStage"),
  momentsStepper: document.getElementById("momentsStepper"),
  stageContentScroll: document.getElementById("stageContentScroll"),

  // Elementos do Modo Palco
  stageMomentBadge: document.getElementById("stageMomentBadge"),
  stageFolhetoTag: document.getElementById("stageFolhetoTag"),
  stageSongTitle: document.getElementById("stageSongTitle"),
  stageSongAuthor: document.getElementById("stageSongAuthor"),
  stageCifraPre: document.getElementById("stageCifraPre"),
  stageToneDisplay: document.getElementById("stageToneDisplay"),
  btnStageToneUp: document.getElementById("btnStageToneUp"),
  btnStageToneDown: document.getElementById("btnStageToneDown"),
  btnStageToneReset: document.getElementById("btnStageToneReset"),
  stageCapoDisplay: document.getElementById("stageCapoDisplay"),
  btnCapoUp: document.getElementById("btnCapoUp"),
  btnCapoDown: document.getElementById("btnCapoDown"),
  btnStageFontUp: document.getElementById("btnStageFontUp"),
  btnStageFontDown: document.getElementById("btnStageFontDown"),
  btnStageNightMode: document.getElementById("btnStageNightMode"),
  stageNightIcon: document.getElementById("stageNightIcon"),
  btnToggleChordEditor: document.getElementById("btnToggleChordEditor"),
  stageEditedBadge: document.getElementById("stageEditedBadge"),
  stageEditorPanel: document.getElementById("stageEditorPanel"),
  stageEditorBody: document.getElementById("stageEditorBody"),
  btnSaveTone: document.getElementById("btnSaveTone"),
  appToast: document.getElementById("appToast"),

  // Widget Flutuante de Rolagem Automática
  autoscrollWidget: document.getElementById("autoscrollWidget"),
  autoscrollToggleBtn: document.getElementById("autoscrollToggleBtn"),
  autoscrollBtnText: document.getElementById("autoscrollBtnText"),
  btnScrollSpeedDown: document.getElementById("btnScrollSpeedDown"),
  btnScrollSpeedUp: document.getElementById("btnScrollSpeedUp"),
  scrollSpeedDisplay: document.getElementById("scrollSpeedDisplay"),

  // Player de Áudio MP3 Comunitário
  rehearsalAudioPlayer: document.getElementById("rehearsalAudioPlayer"),
  stageAudioTagText: document.getElementById("stageAudioTagText"),
  btnAudioPlay: document.getElementById("btnAudioPlay"),
  audioPlayIcon: document.getElementById("audioPlayIcon"),
  audioProgressBar: document.getElementById("audioProgressBar"),
  audioProgressContainer: document.getElementById("audioProgressContainer"),
  audioTimeDisplay: document.getElementById("audioTimeDisplay"),
  btnAudioSpeed: document.getElementById("btnAudioSpeed"),

  // Miniplayer do YouTube & Streaming (O Domingo / Paulus)
  stageYoutubeContainer: document.getElementById("stageYoutubeContainer"),
  stageYoutubeIframe: document.getElementById("stageYoutubeIframe"),
  youtubeTagTitle: document.getElementById("youtubeTagTitle"),
  btnToggleVideo: document.getElementById("btnToggleVideo"),
  btnToggleVideoText: document.getElementById("btnToggleVideoText"),
  stageStreamingChips: document.getElementById("stageStreamingChips"),
  chipSpotifyLink: document.getElementById("chipSpotifyLink"),
  chipYoutubeLink: document.getElementById("chipYoutubeLink"),

  // Rodapé do Modo Palco
  btnStagePrev: document.getElementById("btnStagePrev"),
  btnStageNext: document.getElementById("btnStageNext"),
  nextButtonLabel: document.getElementById("nextButtonLabel"),
  btnSwapSongTrigger: document.getElementById("btnSwapSongTrigger"),

  // Modais
  swapModal: document.getElementById("swapModal"),
  btnCloseSwapModal: document.getElementById("btnCloseSwapModal"),
  swapModalTitle: document.getElementById("swapModalTitle"),
  swapOptionsContainer: document.getElementById("swapOptionsContainer"),

  // Elementos do Banner Litúrgico
  liturgicalBanner: document.getElementById("liturgicalBanner"),
  bannerColorDot: document.querySelector("#liturgicalBanner .color-dot"),
  bannerColorName: document.getElementById("bannerColorName"),
  bannerTitle: document.getElementById("bannerTitle"),
  bannerDate: document.getElementById("bannerDate"),
  bannerSalmo: document.getElementById("bannerSalmo"),
  btnOpenDatesModal: document.getElementById("btnOpenDatesModal"),

  // Card do Roteiro Dourado
  quickRepTitle: document.getElementById("quickRepTitle"),
  btnPlayRoteiro: document.getElementById("btnPlayRoteiro"),
  navOpenRoteiro: document.getElementById("navOpenRoteiro"),
  navOpenCalendar: document.getElementById("navOpenCalendar"),

  // Modal de Datas (Modelo B)
  datesModal: document.getElementById("datesModal"),
  btnCloseDatesModal: document.getElementById("btnCloseDatesModal"),
  plannedMassesContainer: document.getElementById("plannedMassesContainer"),

  // Header do Modo Palco
  stageHeaderTitle: document.getElementById("stageHeaderTitle"),
  stageHeaderSubtitle: document.getElementById("stageHeaderSubtitle"),

  // Home controls
  songsContainer: document.getElementById("songsContainer"),
  searchInput: document.getElementById("searchInput"),
  btnClearSearch: document.getElementById("btnClearSearch"),
  btnLoginHeader: document.getElementById("btnLoginHeader"),

  // Cifra Avulsa Modal
  cifraModal: document.getElementById("cifraModal"),
  btnCloseCifraModal: document.getElementById("btnCloseCifraModal"),
  btnCloseCifraAction: document.getElementById("btnCloseCifraAction"),
  cifraMoment: document.getElementById("cifraMoment"),
  cifraTitle: document.getElementById("cifraTitle"),
  cifraAuthor: document.getElementById("cifraAuthor"),
  cifraPre: document.getElementById("cifraPre"),
  currentToneDisplay: document.getElementById("currentToneDisplay"),
  btnToneUp: document.getElementById("btnToneUp"),
  btnToneDown: document.getElementById("btnToneDown"),
  btnToneReset: document.getElementById("btnToneReset"),
  btnFontUp: document.getElementById("btnFontUp"),
  btnFontDown: document.getElementById("btnFontDown"),

  // Configurações & Boletim Padrão
  settingsModal: document.getElementById("settingsModal"),
  btnCloseSettingsModal: document.getElementById("btnCloseSettingsModal"),
  navOpenAjustes: document.getElementById("navOpenAjustes"),
  defaultBulletinSelect: document.getElementById("defaultBulletinSelect"),
  folhetoSelect: document.getElementById("folhetoSelect"),
  btnSaveSettings: document.getElementById("btnSaveSettings"),
  realAudioElement: document.getElementById("realAudioElement")
};

// Obter catálogo ativo (prioriza o folheto selecionado: O Domingo vs Caderno Paroquial)
function getActiveCatalog() {
  if (appState.activeFolheto === "o-domingo" && typeof missasODomingo !== 'undefined' && missasODomingo) {
    return missasODomingo;
  }
  return (typeof missasReais !== 'undefined' && missasReais) ? missasReais : missasPlanejadas;
}

function formatShortUserName(fullName) {
  const clean = String(fullName || "").trim();
  if (!clean) return "Músico";
  const parts = clean.split(/\s+/);
  if (parts.length >= 3) {
    return `${parts[0]} ${parts[parts.length - 1]}`;
  }
  return clean;
}

function getNextUpcomingMassKey(catalog = getActiveCatalog()) {
  const keys = Object.keys(catalog || {}).sort();
  if (keys.length === 0) return "2026-12-23";
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const todayKey = `${y}-${m}-${d}`;
  return keys.find(k => k >= todayKey) || keys[keys.length - 1];
}

function getSwappedSongsMap(dateKey = appState.activeDateKey) {
  if (!dateKey) return {};
  try {
    const raw = localStorage.getItem(`liturgia_swapped_songs_${dateKey}`);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function saveSwappedSongsMap(map, dateKey = appState.activeDateKey) {
  if (!dateKey) return;
  try {
    if (!map || Object.keys(map).length === 0) {
      localStorage.removeItem(`liturgia_swapped_songs_${dateKey}`);
    } else {
      localStorage.setItem(`liturgia_swapped_songs_${dateKey}`, JSON.stringify(map));
    }
  } catch (e) {
    console.warn("Não foi possível salvar a troca de música:", e);
  }
}

function getFixedPartCategoryForSong(song) {
  if (!song) return null;
  const momentLower = String(song.moment || "").toLowerCase();
  const titleLower = String(song.title || "").toLowerCase();
  if (momentLower.includes("acendimento") || momentLower.includes("vela")) return null;
  if (momentLower.includes("aspers")) return "Aspersão";
  if (momentLower.includes("penitenci") || momentLower.includes("kyrie")) return "Ato Penitencial";
  if (momentLower.includes("louvor") || momentLower.includes("glória") || momentLower.includes("gloria")) return "Hino de Louvor";
  if ((momentLower.startsWith("santo") || momentLower.includes("eucarística")) && !momentLower.includes("espírito")) return "Santo / Aclamação Eucarística";
  if (momentLower.includes("cordeiro") || momentLower.includes("fração")) return "Cordeiro de Deus";
  if (momentLower.includes("amém") || momentLower.includes("amem") || momentLower.includes("doxologia")) return "Doxologia / Amém";
  if (titleLower.startsWith("santo")) return "Santo / Aclamação Eucarística";
  return null;
}

function getHomologatedAlternativesForSong(song) {
  if (!song) return [];
  const category = getFixedPartCategoryForSong(song);
  const merged = [];
  const seenTitles = new Set();

  const normKey = (item) => String(item.title || "").split("—")[0].replace(/\s+/g, " ").trim().toLowerCase();

  const pushUnique = (list) => {
    if (!Array.isArray(list)) return;
    list.forEach(item => {
      const key = normKey(item);
      if (key && !seenTitles.has(key)) {
        seenTitles.add(key);
        merged.push(item);
      }
    });
  };

  if (typeof partesFixasCatalogo !== "undefined" && partesFixasCatalogo && category) {
    pushUnique(partesFixasCatalogo[category]);
  }
  if (typeof cantosAlternativosHomologados !== "undefined" && cantosAlternativosHomologados) {
    if (cantosAlternativosHomologados[song.moment]) {
      pushUnique(cantosAlternativosHomologados[song.moment]);
    }
    if (category && cantosAlternativosHomologados[category]) {
      pushUnique(cantosAlternativosHomologados[category]);
    }
  }
  return merged;
}

function switchActiveFolheto(folhetoId) {
  appState.activeFolheto = folhetoId;
  localStorage.setItem("liturgia_boletim_padrao", folhetoId);
  if (dom.folhetoSelect) dom.folhetoSelect.value = folhetoId;
  if (dom.defaultBulletinSelect) dom.defaultBulletinSelect.value = folhetoId;

  const catalog = getActiveCatalog();
  let targetDate = appState.activeDateKey;
  if (!catalog[targetDate]) {
    targetDate = getNextUpcomingMassKey(catalog);
  }

  selectMassDate(targetDate);
  renderHomeSongs();

  const folhetoNome = folhetoId === "o-domingo" ? "O Domingo (Paulus)" : "Igreja em Oração";
  showToast(`📖 Repertório carregado: ${folhetoNome}`);
}

// ========================================================
// SISTEMA DE AUTENTICAÇÃO OBRIGATÓRIA (TELA INICIAL)
// Validação real fail-closed na Planilha Google (Apps Script v2.0)
// ========================================================
function showFeedbackBox(el, message, type = "error") {
  if (!el) return;
  if (!message) {
    el.innerText = "";
    el.className = "auth-feedback hidden";
    return;
  }
  el.innerText = message;
  el.className = `auth-feedback ${type}`;
}

function setAuthFeedback(message, type = "error") {
  showFeedbackBox(dom.authFeedbackBox, message, type);
}

function setButtonLoading(btn, isLoading, loadingText, defaultHtml) {
  if (!btn) return;
  if (isLoading) {
    if (!btn.dataset.originalHtml) {
      btn.dataset.originalHtml = defaultHtml || btn.innerHTML;
    }
    btn.disabled = true;
    btn.innerText = loadingText;
  } else {
    btn.disabled = false;
    btn.innerHTML = btn.dataset.originalHtml || defaultHtml || btn.innerHTML;
  }
}

function setAuthMode(mode) {
  appState.authMode = mode;
  setAuthFeedback("");

  if (mode === "login") {
    if (dom.btnModeLogin) dom.btnModeLogin.classList.add("active");
    if (dom.btnModeRegister) dom.btnModeRegister.classList.remove("active");

    if (dom.formAuthRegister) dom.formAuthRegister.classList.add("hidden");
    if (dom.formAuthEmail) dom.formAuthEmail.classList.remove("hidden");
    if (dom.licenseBadgeText) dom.licenseBadgeText.innerText = "Acesso Validado • App 100% Gratuito";

    if (dom.signupPromptText) {
      dom.signupPromptText.innerHTML = `Não possui conta? <a href="#" id="linkToggleAuthMode">Criar Conta Gratuita</a>`;
      const link = document.getElementById("linkToggleAuthMode");
      if (link) {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          setAuthMode("register");
        });
      }
    }
  } else {
    if (dom.btnModeRegister) dom.btnModeRegister.classList.add("active");
    if (dom.btnModeLogin) dom.btnModeLogin.classList.remove("active");

    if (dom.formAuthEmail) dom.formAuthEmail.classList.add("hidden");
    if (dom.formAuthRegister) dom.formAuthRegister.classList.remove("hidden");
    if (dom.licenseBadgeText) dom.licenseBadgeText.innerText = "Cadastro Gratuito para Músicos";

    if (dom.signupPromptText) {
      dom.signupPromptText.innerHTML = `Já tem uma conta? <a href="#" id="linkToggleAuthMode">Fazer Login</a>`;
      const link = document.getElementById("linkToggleAuthMode");
      if (link) {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          setAuthMode("login");
        });
      }
    }
  }
}

// ========================================================
// MOTOR DE TEMAS LITÚRGICOS DA TELA INICIAL
// (Varia conforme o Tempo Litúrgico da celebração)
// ========================================================
const LITURGICAL_THEMES = {
  "Verde": {
    className: "theme-liturgico-verde",
    label: "Tempo Comum (Verde) • Igreja em Oração",
    color: "#1f6f43",
    description: "Tempo de esperança, fidelidade e vida comunitária"
  },
  "Roxo": {
    className: "theme-liturgico-roxo",
    label: "Advento / Quaresma (Roxo) • Igreja em Oração",
    color: "#6b21a8",
    description: "Tempo de recolhimento, espera vigilante e penitência"
  },
  "Branco": {
    className: "theme-liturgico-branco",
    label: "Páscoa / Natal (Branco & Ouro) • Igreja em Oração",
    color: "#b45309",
    description: "Tempo de júbilo pascal, ressurreição e solenidades"
  },
  "Vermelho": {
    className: "theme-liturgico-vermelho",
    label: "Pentecostes / Ramos (Vermelho) • Igreja em Oração",
    color: "#b91c1c",
    description: "Fogo do Espírito Santo e testemunho dos Santos Mártires"
  }
};

const THEME_CYCLE_KEYS = ["Verde", "Roxo", "Branco", "Vermelho"];

const GLOBAL_THEME_META_COLORS = {
  green: "#1f6f43",
  purple: "#6b21a8",
  rose: "#be185d",
  mariano: "#1d4ed8",
  gold: "#b45309",
  white: "#b45309",
  red: "#b91c1c"
};

function applyGlobalLiturgicalTheme(bannerTheme) {
  const themeKey = (bannerTheme && GLOBAL_THEME_META_COLORS[bannerTheme]) ? bannerTheme : "green";
  if (document.documentElement) {
    if (themeKey === "green") {
      document.documentElement.removeAttribute("data-liturgical-theme");
    } else {
      document.documentElement.setAttribute("data-liturgical-theme", themeKey);
    }
  }
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", GLOBAL_THEME_META_COLORS[themeKey]);
  }
}

function applyLiturgicalTheme(themeKey) {
  const theme = LITURGICAL_THEMES[themeKey] || LITURGICAL_THEMES["Verde"];
  appState.currentLiturgicalTheme = themeKey;

  if (dom.authScreen) {
    dom.authScreen.classList.remove("theme-liturgico-verde", "theme-liturgico-roxo", "theme-liturgico-branco", "theme-liturgico-vermelho");
    dom.authScreen.classList.add(theme.className);
  }

  if (dom.authLiturgicalTag) {
    dom.authLiturgicalTag.innerText = theme.label;
  }
}

function cycleNextLiturgicalTheme() {
  const currentIndex = THEME_CYCLE_KEYS.indexOf(appState.currentLiturgicalTheme || "Verde");
  const nextIndex = (currentIndex + 1) % THEME_CYCLE_KEYS.length;
  const nextThemeKey = THEME_CYCLE_KEYS[nextIndex];
  applyLiturgicalTheme(nextThemeKey);
  showToast(`🎨 Tema litúrgico alterado: ${LITURGICAL_THEMES[nextThemeKey].label}`);
}

// ========================================================
// SISTEMA REAL DE RECUPERAÇÃO DE SENHA POR E-MAIL (APPS SCRIPT v2.0)
// ========================================================
function setupRecoveryEvents() {
  let recoveryEmail = "";

  function setRecoveryFeedback(msg, type = "error") {
    showFeedbackBox(dom.recoveryFeedbackBox, msg, type);
  }

  function showStep1() {
    setRecoveryFeedback("");
    if (dom.recoveryStep1) dom.recoveryStep1.classList.remove("hidden");
    if (dom.recoveryStep2) dom.recoveryStep2.classList.add("hidden");
    if (dom.recoveryInputEmail && dom.authInputEmail && dom.authInputEmail.value.trim()) {
      dom.recoveryInputEmail.value = dom.authInputEmail.value.trim();
    }
  }

  function showStep2() {
    setRecoveryFeedback("");
    if (dom.recoveryStep1) dom.recoveryStep1.classList.add("hidden");
    if (dom.recoveryStep2) dom.recoveryStep2.classList.remove("hidden");
    if (dom.recoveryCodeInput) dom.recoveryCodeInput.value = "";
    if (dom.recoveryNewPassword) dom.recoveryNewPassword.value = "";
    if (dom.recoveryConfirmPassword) dom.recoveryConfirmPassword.value = "";
    if (dom.recoverySentNotice) {
      dom.recoverySentNotice.innerText = `✅ Código de 6 dígitos enviado para ${recoveryEmail}! Verifique sua caixa de entrada e spam:`;
    }
  }

  function openRecoveryModal() {
    if (dom.recoveryModal) {
      dom.recoveryModal.classList.remove("hidden");
      showStep1();
      if (dom.recoveryInputEmail) dom.recoveryInputEmail.focus();
    }
  }

  function closeRecoveryModal() {
    if (dom.recoveryModal) {
      dom.recoveryModal.classList.add("hidden");
    }
  }

  async function sendRecoveryCode() {
    const email = dom.recoveryInputEmail ? dom.recoveryInputEmail.value.trim().toLowerCase() : "";
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setRecoveryFeedback("Informe um endereço de e-mail válido.", "error");
      return;
    }

    setRecoveryFeedback("");
    setButtonLoading(dom.btnSendRecoveryCode, true, "Enviando código por e-mail...");

    const res = await callAuthApi({ action: "request_reset", email });
    setButtonLoading(dom.btnSendRecoveryCode, false);

    if (!res.ok) {
      setRecoveryFeedback(res.message || "Não foi possível enviar o código.", "error");
      return;
    }

    recoveryEmail = email;
    showStep2();
  }

  async function finishPasswordReset() {
    const code = dom.recoveryCodeInput ? dom.recoveryCodeInput.value.trim() : "";
    const pass1 = dom.recoveryNewPassword ? dom.recoveryNewPassword.value : "";
    const pass2 = dom.recoveryConfirmPassword ? dom.recoveryConfirmPassword.value : "";

    if (!/^\d{6}$/.test(code)) {
      setRecoveryFeedback("Digite o código numérico de 6 dígitos enviado ao seu e-mail.", "error");
      return;
    }
    if (!pass1 || pass1.length < 6) {
      setRecoveryFeedback("A nova senha deve possuir no mínimo 6 caracteres.", "error");
      return;
    }
    if (pass1 !== pass2) {
      setRecoveryFeedback("As senhas digitadas não coincidem. Verifique e tente novamente.", "error");
      return;
    }

    setRecoveryFeedback("");
    setButtonLoading(dom.btnSubmitNewPassword, true, "Salvando nova senha...");

    const res = await callAuthApi({
      action: "confirm_reset",
      email: recoveryEmail,
      code: code,
      newPassword: pass1
    });
    setButtonLoading(dom.btnSubmitNewPassword, false);

    if (!res.ok || !res.user) {
      setRecoveryFeedback(res.message || "Não foi possível redefinir a senha.", "error");
      return;
    }

    closeRecoveryModal();
    setAuthFeedback("");
    loginSuccess(res.user);
    showToast("🔑 Senha atualizada com sucesso!");
  }

  if (dom.linkForgotPassword) {
    dom.linkForgotPassword.addEventListener("click", (e) => {
      e.preventDefault();
      openRecoveryModal();
    });
  }

  if (dom.btnCloseRecoveryModal) {
    dom.btnCloseRecoveryModal.addEventListener("click", closeRecoveryModal);
  }
  if (dom.recoveryModal) {
    dom.recoveryModal.addEventListener("click", (e) => {
      if (e.target === dom.recoveryModal) closeRecoveryModal();
    });
  }

  if (dom.btnBackToRecoveryStep1) {
    dom.btnBackToRecoveryStep1.addEventListener("click", showStep1);
  }

  if (dom.btnSendRecoveryCode) {
    dom.btnSendRecoveryCode.addEventListener("click", sendRecoveryCode);
  }

  if (dom.btnSubmitNewPassword) {
    dom.btnSubmitNewPassword.addEventListener("click", finishPasswordReset);
  }
}

function setupAuthEvents() {
  // Alternar Modo: Entrar vs Criar Conta
  if (dom.btnModeLogin) {
    dom.btnModeLogin.addEventListener("click", () => setAuthMode("login"));
  }
  if (dom.btnModeRegister) {
    dom.btnModeRegister.addEventListener("click", () => setAuthMode("register"));
  }

  // 1. Login Real por E-mail & Senha (Fail-Closed contra Apps Script v2.0)
  if (dom.formAuthEmail) {
    dom.formAuthEmail.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = dom.authInputEmail ? dom.authInputEmail.value.trim().toLowerCase() : "";
      const pass = dom.authInputPassword ? dom.authInputPassword.value : "";

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setAuthFeedback("Por favor, digite um e-mail válido.", "error");
        return;
      }
      if (!pass || pass.length < 6) {
        setAuthFeedback("Digite sua senha cadastrada (mínimo 6 caracteres).", "error");
        return;
      }

      setAuthFeedback("Consultando credenciais na Pastoral...", "info");
      setButtonLoading(dom.btnSubmitEmailAuth, true, "Validando acesso...");

      const res = await callAuthApi({
        action: "login",
        email: email,
        password: pass
      });

      setButtonLoading(dom.btnSubmitEmailAuth, false);

      if (!res.ok || !res.user || !res.user.email) {
        setAuthFeedback(res.message || "Não foi possível validar suas credenciais.", "error");
        return;
      }

      setAuthFeedback("");
      loginSuccess(res.user);
    });
  }

  // 2. Cadastro Real de Nova Conta (Salvo com Hash SHA-256 na Planilha Google)
  if (dom.formAuthRegister) {
    dom.formAuthRegister.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = dom.registerName ? dom.registerName.value.trim() : "";
      const email = dom.registerEmail ? dom.registerEmail.value.trim().toLowerCase() : "";
      const phone = dom.registerPhone ? dom.registerPhone.value.trim() : "";
      const pass = dom.registerPassword ? dom.registerPassword.value : "";
      const confirmPass = dom.registerConfirmPassword ? dom.registerConfirmPassword.value : "";

      if (!name || name.length < 3) {
        setAuthFeedback("Por favor, preencha seu nome completo.", "error");
        return;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setAuthFeedback("Por favor, informe um e-mail válido.", "error");
        return;
      }
      const phoneDigits = phone.replace(/\D/g, "");
      if (phoneDigits.length < 8) {
        setAuthFeedback("Informe um telefone/WhatsApp válido com DDD.", "error");
        return;
      }
      if (!pass || pass.length < 6) {
        setAuthFeedback("A senha deve ter no mínimo 6 caracteres.", "error");
        return;
      }
      if (pass !== confirmPass) {
        setAuthFeedback("As senhas digitadas não conferem.", "error");
        return;
      }

      setAuthFeedback("Registrando sua conta na Planilha da Pastoral...", "info");
      setButtonLoading(dom.btnSubmitRegister, true, "Criando conta...");

      const res = await callAuthApi({
        action: "register",
        name: name,
        email: email,
        phone: phone,
        password: pass
      });

      setButtonLoading(dom.btnSubmitRegister, false);

      if (!res.ok) {
        setAuthFeedback(res.message || "Não foi possível criar sua conta.", "error");
        return;
      }

      if (res.user && String(res.user.status || "").toLowerCase() === "pendente") {
        setAuthFeedback("Cadastro enviado! Aguarde a coordenação liberar seu acesso na planilha.", "info");
        return;
      }

      if (!res.user || !res.user.email) {
        setAuthFeedback("Resposta inválida ao concluir cadastro.", "error");
        return;
      }

      setAuthFeedback("");
      loginSuccess(res.user);
      showToast("✅ Conta criada e validada com sucesso!");
    });
  }

  // Clique no Selo de Tempo Litúrgico para alternar (Verde -> Roxo -> Branco -> Vermelho)
  if (dom.authLiturgicalSeasonBadge) {
    dom.authLiturgicalSeasonBadge.style.cursor = "pointer";
    dom.authLiturgicalSeasonBadge.addEventListener("click", () => {
      cycleNextLiturgicalTheme();
    });
  }

  // Configura fluxo real de recuperação por e-mail
  setupRecoveryEvents();

  const initialToggleLink = document.getElementById("linkToggleAuthMode");
  if (initialToggleLink) {
    initialToggleLink.addEventListener("click", (e) => {
      e.preventDefault();
      setAuthMode(appState.authMode === "login" ? "register" : "login");
    });
  }

  // Logout / Perfil
  if (dom.btnLoginHeader) {
    dom.btnLoginHeader.addEventListener("click", () => {
      if (confirm("Deseja desconectar sua conta e voltar à tela inicial?")) {
        logoutUser();
      }
    });
  }
}

// ========================================================
// GERENCIADOR CENTRAL DE TELAS (Garante 100% Tela Cheia no Celular)
// ========================================================
function hideAllScreens() {
  if (typeof setStageFocusMode === "function" && appState.stageFocusMode) {
    setStageFocusMode(false);
  }
  if (dom.authScreen) dom.authScreen.classList.add("hidden");
  if (dom.massesScreen) dom.massesScreen.classList.add("hidden");
  if (dom.homeScreen) dom.homeScreen.classList.add("hidden");
  if (dom.audioScreen) dom.audioScreen.classList.add("hidden");
  if (dom.stageScreen) dom.stageScreen.classList.add("hidden");
}

// ========================================================
// TELA 1: HUB DE SELEÇÃO DE MISSAS (TELA PRINCIPAL PÓS-LOGIN)
// ========================================================
function openMassesScreen() {
  stopAutoScroll();
  releaseStageWakeLock();
  hideAllScreens();
  if (dom.massesScreen) dom.massesScreen.classList.remove("hidden");
  appState.currentScreen = "masses";

  const activeTab = document.querySelector(".month-tab-btn.active");
  const currentMonth = activeTab ? activeTab.dataset.month : "todos";
  const query = dom.massSearchInput ? dom.massSearchInput.value : "";
  renderMassesHub(currentMonth, query);
  updateGlobalMiniPlayer();
}

function openHomeScreenForMass(dateKey) {
  stopAutoScroll();
  releaseStageWakeLock();
  if (dateKey) selectMassDate(dateKey);
  hideAllScreens();
  if (dom.homeScreen) dom.homeScreen.classList.remove("hidden");
  appState.currentScreen = "home";
  updateGlobalMiniPlayer();
}

function openAudioScreen(trackIndex = null, autoStart = false) {
  stopAutoScroll();
  releaseStageWakeLock();

  const isAlreadyPlayingThisSession = appState.hasActiveAudioSession
    && appState.audioPlayingDateKey === appState.activeDateKey
    && appState.audioOwner === "audio";

  if (typeof trackIndex === "number" && trackIndex >= 0) {
    const isSameTrack = trackIndex === appState.currentAudioTrackIndex;
    appState.currentAudioTrackIndex = trackIndex;
    hideAllScreens();
    if (dom.audioScreen) dom.audioScreen.classList.remove("hidden");
    appState.currentScreen = "audio";
    updateGlobalMiniPlayer();

    if (isAlreadyPlayingThisSession && isSameTrack && !autoStart) {
      // Apenas retorna para o console mantendo a reprodução atual contínua
      loadAudioStudioTrack(trackIndex, false, { keepCurrentPlayback: true });
    } else {
      loadAudioStudioTrack(trackIndex, autoStart);
    }
    return;
  }

  hideAllScreens();
  if (dom.audioScreen) dom.audioScreen.classList.remove("hidden");
  appState.currentScreen = "audio";
  updateGlobalMiniPlayer();

  if (isAlreadyPlayingThisSession) {
    loadAudioStudioTrack(appState.currentAudioTrackIndex, false, { keepCurrentPlayback: true });
  } else {
    loadAudioStudioTrack(appState.currentAudioTrackIndex, autoStart);
  }
}

function renderMassesHub(monthFilter = "todos", searchQuery = "") {
  const catalog = getActiveCatalog();
  const dateKeys = Object.keys(catalog);
  if (dateKeys.length === 0) return;

  // 1. Atualizar o Painel Superior com a Missa Selecionada Atual
  let heroDateKey = appState.activeDateKey || dateKeys[0];
  const heroMass = catalog[heroDateKey] || catalog[dateKeys[0]];
  if (heroMass) {
    if (dom.nextMassTitle) dom.nextMassTitle.innerText = heroMass.title;
    if (dom.nextMassDate) dom.nextMassDate.innerText = `${heroMass.dateFormatted} • ${heroMass.ano}`;
    if (dom.nextMassSalmo) dom.nextMassSalmo.innerText = `Salmo: ${heroMass.salmo}`;
    if (dom.selectedMassTag) {
      dom.selectedMassTag.innerText = `✓ MISSA SELECIONADA (${heroMass.shortDate})`;
    }
    if (dom.nextMassHeroCard) {
      dom.nextMassHeroCard.classList.remove("theme-mariano-hero", "theme-gold-hero", "theme-purple-hero", "theme-rose-hero");
      if (heroMass.bannerTheme === "mariano") dom.nextMassHeroCard.classList.add("theme-mariano-hero");
      else if (heroMass.bannerTheme === "gold") dom.nextMassHeroCard.classList.add("theme-gold-hero");
      else if (heroMass.bannerTheme === "purple") dom.nextMassHeroCard.classList.add("theme-purple-hero");
      else if (heroMass.bannerTheme === "rose") dom.nextMassHeroCard.classList.add("theme-rose-hero");
    }
    if (dom.nextMassPill) {
      if (heroMass.bannerTheme === "mariano") {
        dom.nextMassPill.innerHTML = `👑 ${heroMass.cor || "Solenidade Mariana"}`;
        dom.nextMassPill.style.color = "#93c5fd";
      } else if (heroMass.bannerTheme === "gold") {
        dom.nextMassPill.innerHTML = `👑 ${heroMass.cor || "Branco & Ouro"}`;
        dom.nextMassPill.style.color = "#fde047";
      } else if (heroMass.bannerTheme === "purple") {
        dom.nextMassPill.innerHTML = `🟣 ${heroMass.cor || "Roxo Litúrgico"}`;
        dom.nextMassPill.style.color = "#e9d5ff";
      } else if (heroMass.bannerTheme === "rose") {
        dom.nextMassPill.innerHTML = `🌸 ${heroMass.cor || "Rosa Litúrgico (Gaudete)"}`;
        dom.nextMassPill.style.color = "#fbcfe8";
      } else {
        dom.nextMassPill.innerHTML = `🟢 ${heroMass.cor || "Verde Litúrgico"}`;
        dom.nextMassPill.style.color = "#86efac";
      }
    }
  }

  // 2. Renderizar Lista Selecionável de Todas as Missas Planejadas
  if (!dom.massesCardFeed) return;
  dom.massesCardFeed.innerHTML = "";

  const nextUpcomingKey = getNextUpcomingMassKey(catalog);
  const query = searchQuery.trim().toLowerCase();

  dateKeys.forEach(dateKey => {
    const mass = catalog[dateKey];
    if (!mass) return;

    // Filtro por Tempo Litúrgico / Mês
    const titleLower = (mass.title || "").toLowerCase();
    if (monthFilter === "novembro" && !dateKey.startsWith("2026-11")) return;
    if (monthFilter === "dezembro" && !dateKey.startsWith("2026-12")) return;
    if (monthFilter === "tempo-comum" && mass.bannerTheme !== "green" && !titleLower.includes("tempo comum")) return;
    if (monthFilter === "solenidade" && mass.bannerTheme !== "gold" && mass.bannerTheme !== "mariano" && !titleLower.includes("solenidade") && !titleLower.includes("cristo rei") && !titleLower.includes("imaculada")) return;
    if (monthFilter === "advento" && mass.bannerTheme !== "purple" && mass.bannerTheme !== "rose" && !titleLower.includes("advento")) return;

    // Filtro por Busca de Texto
    if (query) {
      const matchTitle = titleLower.includes(query);
      const matchDate = (mass.shortDate + " " + mass.dateFormatted).toLowerCase().includes(query);
      const matchSalmo = (mass.salmo || "").toLowerCase().includes(query);
      if (!matchTitle && !matchDate && !matchSalmo) return;
    }

    const isSelected = dateKey === appState.activeDateKey;
    const isMariano = mass.bannerTheme === "mariano";
    const isGold = mass.bannerTheme === "gold";
    const isPurple = mass.bannerTheme === "purple";
    const isRose = mass.bannerTheme === "rose";

    let colorDotClass = "mass-hub-color-dot";
    if (isMariano) colorDotClass += " blue";
    else if (isGold || (mass.cor && mass.cor.toLowerCase().includes("ouro"))) colorDotClass += " gold";
    else if (isRose) colorDotClass += " rose";
    else if (isPurple || (mass.cor && mass.cor.toLowerCase().includes("roxo"))) colorDotClass += " purple";

    let cardThemeClass = "";
    if (isMariano) cardThemeClass = "card-mariano";
    else if (isGold) cardThemeClass = "card-gold";
    else if (isRose) cardThemeClass = "card-rose";
    else if (isPurple) cardThemeClass = "card-purple";

    let pillBadgeHtml = "";
    if (isMariano) {
      pillBadgeHtml = titleLower.includes("imaculada")
        ? '<span class="mariano-pill">👑 Imaculada</span>'
        : (titleLower.includes("mãe de deus")
          ? '<span class="mariano-pill">👑 Mãe de Deus</span>'
          : '<span class="mariano-pill">👑 Solenidade Mariana</span>');
    } else if (isGold) {
      pillBadgeHtml = titleLower.includes("natal")
        ? '<span class="gold-pill">⭐ Natal</span>'
        : (titleLower.includes("mãe de deus")
          ? '<span class="gold-pill">👑 Mãe de Deus</span>'
          : (titleLower.includes("sagrada família")
            ? '<span class="gold-pill">✨ Sagrada Família</span>'
            : (titleLower.includes("cristo rei")
              ? '<span class="gold-pill">👑 Cristo Rei</span>'
              : '<span class="gold-pill">✨ Solenidade</span>')));
    }
    else if (isRose) pillBadgeHtml = '<span class="rose-pill">🌸 Gaudete</span>';
    else if (isPurple) pillBadgeHtml = titleLower.includes("tríduo")
      ? '<span class="purple-pill">🕯️ Tríduo</span>'
      : '<span class="purple-pill">🕯️ Advento</span>';

    const upcomingBadgeHtml = dateKey === nextUpcomingKey
      ? '<span class="next-upcoming-pill">📍 Próxima</span>'
      : '';

    const card = document.createElement("div");
    card.className = `mass-hub-card ${isSelected ? "active" : ""} ${cardThemeClass}`;
    card.innerHTML = `
      <div class="mass-hub-card-main">
        <div class="mass-hub-info">
          <div class="mass-hub-top-row">
            <span class="${colorDotClass}"></span>
            <span class="mass-hub-date-badge">📅 ${mass.shortDate}</span>
            <span class="mass-hub-meta">• ${mass.ano}</span>
            ${pillBadgeHtml}
            ${upcomingBadgeHtml}
          </div>
          <h4 class="mass-hub-title">${mass.title}</h4>
          <p class="mass-hub-salmo">${mass.salmo}</p>
          <span class="mass-hub-meta">🎵 ${mass.songs ? mass.songs.length : 10} cantos revisados com áudio e cifras</span>
        </div>
        <div class="mass-hub-action-col">
          <span class="mass-radio-indicator">
            ${isSelected ? "◉ Selecionada" : "○ Selecionar"}
          </span>
        </div>
      </div>
      ${isSelected ? `
        <div class="mass-card-selected-bar">
          <button type="button" class="btn-card-quick" data-action="plan">📋 Roteiro</button>
          <button type="button" class="btn-card-quick" data-action="audio">🎧 Ouvir Áudios</button>
          <button type="button" class="btn-card-quick primary-quick" data-action="stage">🎼 Cifras</button>
        </div>
      ` : ""}
    `;

    // Ao clicar no card, seleciona esta missa como a ativa e atualiza o painel
    card.addEventListener("click", (e) => {
      const quickBtn = e.target.closest(".btn-card-quick");
      if (quickBtn) {
        e.stopPropagation();
        const action = quickBtn.dataset.action;
        selectMassDate(dateKey);
        if (action === "plan") openHomeScreenForMass(dateKey);
        else if (action === "audio") openAudioScreen(0, false);
        else if (action === "stage") openStageMode(0, "masses");
        return;
      }

      selectMassDate(dateKey);
      renderMassesHub(monthFilter, searchQuery);
      showToast(`✓ Missa de ${mass.shortDate} selecionada! Escolha uma opção.`);
    });

    dom.massesCardFeed.appendChild(card);
  });
}

function setupMassesEvents() {
  // 3 Caminhos do Painel Superior da Missa Selecionada
  if (dom.btnHeroOpenRepertoire) {
    dom.btnHeroOpenRepertoire.addEventListener("click", () => {
      openHomeScreenForMass(appState.activeDateKey || "2026-12-23");
    });
  }

  if (dom.btnHeroOpenAudio) {
    dom.btnHeroOpenAudio.addEventListener("click", () => {
      selectMassDate(appState.activeDateKey || "2026-12-23");
      openAudioScreen(0, false);
    });
  }

  if (dom.btnHeroOpenStage) {
    dom.btnHeroOpenStage.addEventListener("click", () => {
      selectMassDate(appState.activeDateKey || "2026-12-23");
      openStageMode(0, "masses");
    });
  }

  // Voltar da Home para a Tela de Missas
  if (dom.btnHomeBackToMasses) {
    dom.btnHomeBackToMasses.addEventListener("click", () => {
      openMassesScreen();
    });
  }

  // Barra de Busca de Missas
  if (dom.massSearchInput) {
    dom.massSearchInput.addEventListener("input", (e) => {
      const activeTab = document.querySelector(".month-tab-btn.active");
      const currentMonth = activeTab ? activeTab.dataset.month : "todos";
      renderMassesHub(currentMonth, e.target.value);
      if (dom.btnClearMassSearch) {
        dom.btnClearMassSearch.classList.toggle("hidden", !e.target.value);
      }
    });
  }

  if (dom.btnClearMassSearch) {
    dom.btnClearMassSearch.addEventListener("click", () => {
      if (dom.massSearchInput) dom.massSearchInput.value = "";
      dom.btnClearMassSearch.classList.add("hidden");
      const activeTab = document.querySelector(".month-tab-btn.active");
      const currentMonth = activeTab ? activeTab.dataset.month : "todos";
      renderMassesHub(currentMonth, "");
    });
  }

  // Filtro por Mês / Tempo Litúrgico
  const monthButtons = document.querySelectorAll(".month-tab-btn");
  monthButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      monthButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const query = dom.massSearchInput ? dom.massSearchInput.value : "";
      renderMassesHub(btn.dataset.month, query);
    });
  });

  // Navegação da Barra Inferior Unificada (Tela de Missas)
  if (dom.navMassesTab) {
    dom.navMassesTab.addEventListener("click", () => openMassesScreen());
  }
  if (dom.navHomeTabFromMasses) {
    dom.navHomeTabFromMasses.addEventListener("click", () => openHomeScreenForMass(appState.activeDateKey || "2026-12-23"));
  }
  if (dom.navAudioTabFromMasses) {
    dom.navAudioTabFromMasses.addEventListener("click", () => openAudioScreen(null, false));
  }
  if (dom.navStageTabFromMasses) {
    dom.navStageTabFromMasses.addEventListener("click", () => {
      selectMassDate(appState.activeDateKey || "2026-12-23");
      openStageMode(0, "masses");
    });
  }

  // Perfil do Músico no topo da Tela de Missas
  if (dom.btnUserMassesHeader) {
    dom.btnUserMassesHeader.addEventListener("click", () => {
      if (confirm("Deseja desconectar sua conta e voltar à tela inicial?")) {
        logoutUser();
      }
    });
  }
}

// ========================================================
// TELA 3: ESTÚDIO DE ÁUDIO / OUVIR REPERTÓRIO (#audioScreen)
// ========================================================
function extractCleanLyrics(cifraText) {
  if (!cifraText) return "";
  return cifraText
    .split(/\r?\n/)
    .map(line => {
      const trimmed = line.trim();
      if (!trimmed) return "";

      // Remove cabeçalhos instrumentais [Intro] / [Introdução] na letra pura para cantar
      if (/^\[(Intro|Introdução)[^\]]*\]/i.test(trimmed)) {
        return null;
      }

      // Mantém tags vocais de seção como [Refrão], [Refrão Final], [Estrofe 1], [Versículo], etc.
      if (trimmed.startsWith("[") && trimmed.endsWith("]") && !isInlineBracketChordLine(trimmed)) {
        return trimmed;
      }

      // Pula linhas que são puramente acordes
      if (isPureChordLine(line)) {
        return null;
      }

      // Remove acordes inline [C] quando houver
      return line.replace(/\[([A-G][b#]?[^\]]*)\]/g, "").trimEnd();
    })
    .filter(line => line !== null)
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function loadAudioStudioTrack(index, autoPlay = false, options = {}) {
  if (!appState.activeMissa || appState.activeMissa.length === 0) return;
  const validIndex = Math.max(0, Math.min(index, appState.activeMissa.length - 1));
  appState.currentAudioTrackIndex = validIndex;
  appState.currentStageIndex = validIndex;
  appState.audioOwner = "audio";

  const keepCurrentPlayback = Boolean(options.keepCurrentPlayback);
  const seamless = Boolean(options.seamless);

  if (!keepCurrentPlayback) {
    if (!seamless) {
      stopRehearsalAudio();
    }
    appState.audioCurrentTime = 0;
    appState.audioDuration = 0;
  }

  const song = appState.activeMissa[validIndex];
  if (!song) return;

  if (dom.deckMomentBadge) dom.deckMomentBadge.innerText = `${song.step || (validIndex + 1)}. ${song.moment}`;
  if (dom.deckSongTitle) dom.deckSongTitle.innerText = song.title;
  const rhythmPart = song.rhythm ? ` • Ritmo: ${song.rhythm}` : "";
  if (dom.deckSongMeta) dom.deckSongMeta.innerText = `${song.author} • Tom Original: ${song.tone}${rhythmPart}`;
  if (dom.deckLyricsText) dom.deckLyricsText.innerText = extractCleanLyrics(song.cifra);
  if (dom.deckStatusBadge) {
    const activePlay = autoPlay || (keepCurrentPlayback && appState.isPlayingAudio);
    dom.deckStatusBadge.innerText = activePlay ? "🔊 Tocando MP3 Oficial" : "🔊 Pronto para Ouvir";
  }

  // Pré-carregar metadados reais da faixa sem bloquear a troca contínua em segundo plano
  if (!keepCurrentPlayback && !autoPlay && song.audioFile && dom.realAudioElement) {
    if (!dom.realAudioElement.src || !dom.realAudioElement.src.includes(song.audioFile)) {
      dom.realAudioElement.src = song.audioFile;
    }
  }

  updateAudioDisplay();
  renderAudioTracksList();
  updateGlobalMiniPlayer();

  if (autoPlay) {
    startRehearsalAudio({ forceReloadSrc: true, resetTime: true });
  }
}

function renderAudioTracksList() {
  if (!dom.audioTracksContainer) return;
  dom.audioTracksContainer.innerHTML = "";

  if (dom.audioTracksCountBadge) {
    dom.audioTracksCountBadge.innerText = `${appState.activeMissa.length} cantos`;
  }

  appState.activeMissa.forEach((song, idx) => {
    const isCurrent = idx === appState.currentAudioTrackIndex;
    const isPlayingThis = isCurrent && appState.isPlayingAudio;

    const row = document.createElement("div");
    row.className = `audio-track-row ${isCurrent ? "playing-track" : ""}`;
    const rhythmInfo = song.rhythm ? ` • ${song.rhythm}` : "";
    row.innerHTML = `
      <div class="audio-track-left">
        <div class="audio-track-num">${isPlayingThis ? "🔊" : (idx + 1)}</div>
        <div class="audio-track-info">
          <span class="audio-track-moment">${song.moment}</span>
          <div class="audio-track-title">${song.title}</div>
          <div class="audio-track-author">${song.author} • Tom: ${song.tone}${rhythmInfo}</div>
        </div>
      </div>
      <button type="button" class="btn-track-play">
        ${isPlayingThis ? "⏸ Pausar" : (isCurrent ? "▶ Tocar" : "▶ Ouvir")}
      </button>
    `;

    row.addEventListener("click", () => {
      if (idx === appState.currentAudioTrackIndex) {
        toggleRehearsalAudio();
        renderAudioTracksList();
      } else {
        loadAudioStudioTrack(idx, true);
      }
    });

    dom.audioTracksContainer.appendChild(row);
  });
}

function setupAudioStudioEvents() {
  if (dom.btnAudioBackToMasses) {
    dom.btnAudioBackToMasses.addEventListener("click", () => openMassesScreen());
  }

  if (dom.btnAudioGoToStage) {
    dom.btnAudioGoToStage.addEventListener("click", () => {
      openStageMode(appState.currentAudioTrackIndex, "audio");
    });
  }

  if (dom.btnDeckPlayPause) {
    dom.btnDeckPlayPause.addEventListener("click", () => {
      toggleRehearsalAudio();
      renderAudioTracksList();
    });
  }

  if (dom.btnDeckPrev) {
    dom.btnDeckPrev.addEventListener("click", () => {
      const prevIdx = appState.currentAudioTrackIndex > 0 ? appState.currentAudioTrackIndex - 1 : appState.activeMissa.length - 1;
      loadAudioStudioTrack(prevIdx, appState.isPlayingAudio, { seamless: appState.isPlayingAudio });
    });
  }

  if (dom.btnDeckNext) {
    dom.btnDeckNext.addEventListener("click", () => {
      const nextIdx = (appState.currentAudioTrackIndex + 1) % appState.activeMissa.length;
      loadAudioStudioTrack(nextIdx, appState.isPlayingAudio, { seamless: appState.isPlayingAudio });
    });
  }

  if (dom.btnDeckRewind) {
    dom.btnDeckRewind.addEventListener("click", () => {
      appState.audioCurrentTime = Math.max(0, appState.audioCurrentTime - 10);
      if (dom.realAudioElement && !isNaN(dom.realAudioElement.duration)) {
        dom.realAudioElement.currentTime = appState.audioCurrentTime;
      }
      updateAudioDisplay();
    });
  }

  if (dom.btnDeckForward) {
    dom.btnDeckForward.addEventListener("click", () => {
      appState.audioCurrentTime = Math.min(appState.audioDuration, appState.audioCurrentTime + 10);
      if (dom.realAudioElement && !isNaN(dom.realAudioElement.duration)) {
        dom.realAudioElement.currentTime = appState.audioCurrentTime;
      }
      updateAudioDisplay();
    });
  }

  if (dom.deckProgressContainer) {
    dom.deckProgressContainer.addEventListener("click", (e) => {
      const rect = dom.deckProgressContainer.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const pct = Math.max(0, Math.min(1, clickX / rect.width));
      appState.audioCurrentTime = pct * appState.audioDuration;
      if (dom.realAudioElement && !isNaN(dom.realAudioElement.duration)) {
        dom.realAudioElement.currentTime = appState.audioCurrentTime;
      }
      updateAudioDisplay();
    });
  }

  if (dom.btnDeckAutoPlay) {
    dom.btnDeckAutoPlay.addEventListener("click", () => {
      appState.audioAutoPlaySequence = !appState.audioAutoPlaySequence;
      dom.btnDeckAutoPlay.classList.toggle("active", appState.audioAutoPlaySequence);
      dom.btnDeckAutoPlay.innerHTML = appState.audioAutoPlaySequence
        ? `<span>🔁 Tocar em Sequência</span>`
        : `<span>🔂 Tocar 1 Faixa</span>`;
    });
  }

  const speedBtns = document.querySelectorAll(".deck-speed-btn");
  speedBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      speedBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const spd = parseFloat(btn.dataset.speed) || 1.0;
      appState.audioPlaybackRate = spd;
      if (dom.btnAudioSpeed) dom.btnAudioSpeed.innerText = `${spd}x`;
      if (dom.realAudioElement) dom.realAudioElement.playbackRate = spd;
    });
  });

  if (dom.btnToggleDeckLyrics) {
    dom.btnToggleDeckLyrics.addEventListener("click", () => {
      if (!dom.deckLyricsDrawer) return;
      const isHidden = dom.deckLyricsDrawer.classList.toggle("hidden");
      if (dom.deckLyricsArrow) dom.deckLyricsArrow.innerText = isHidden ? "▼" : "▲";
    });
  }

  // Barra inferior na Tela de Áudio
  if (dom.navMassesFromAudio) {
    dom.navMassesFromAudio.addEventListener("click", () => openMassesScreen());
  }
  if (dom.navHomeFromAudio) {
    dom.navHomeFromAudio.addEventListener("click", () => openHomeScreenForMass(appState.activeDateKey));
  }
  if (dom.navStageFromAudio) {
    dom.navStageFromAudio.addEventListener("click", () => openStageMode(appState.currentAudioTrackIndex, "audio"));
  }
}

// ========================================================
// CAMADA DE COMUNICAÇÃO SEGURA COM O APPS SCRIPT v2.0 (FAIL-CLOSED)
// ========================================================
const AUTH_API_VERSION = "2.0";
const AUTH_APP_KEY = "liturgia_piedade_2026_v2";
const GOOGLE_SHEETS_USERS_WEBHOOK = "https://script.google.com/macros/s/AKfycbz4Gs_ByQL7OWJl9IG2tEeeajt9Vz3AxbJNsVpfUbuHHfnHiUoWVQthKZVIIxoRViso_w/exec";

async function callAuthApi(payload) {
  if (!GOOGLE_SHEETS_USERS_WEBHOOK) {
    return {
      ok: false,
      code: "NO_BACKEND",
      message: "Servidor de autenticação não configurado."
    };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetch(GOOGLE_SHEETS_USERS_WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      redirect: "follow",
      signal: controller.signal,
      body: JSON.stringify({
        ...payload,
        appKey: AUTH_APP_KEY
      })
    });

    const rawText = await res.text();
    let data = null;
    try {
      data = JSON.parse(rawText);
    } catch (eParse) {
      return {
        ok: false,
        code: "BACKEND_OUTDATED",
        message: "O servidor de autenticação da Planilha precisa ser atualizado para a versão 2.0 (Apps Script)."
      };
    }

    // Fail-closed: recusa respostas do webhook legado (sem authVersion === "2.0")
    if (!data || data.authVersion !== AUTH_API_VERSION) {
      return {
        ok: false,
        code: "BACKEND_OUTDATED",
        message: "O servidor de autenticação da Planilha precisa ser atualizado para a versão 2.0 (Apps Script)."
      };
    }

    return data;
  } catch (err) {
    return {
      ok: false,
      code: "NETWORK_ERROR",
      message: "Sem conexão com o servidor de autenticação. Verifique sua internet e tente novamente."
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

async function revalidateActiveSession(user) {
  if (!user || !user.email) return;
  const res = await callAuthApi({
    action: "validate_session",
    email: user.email
  });

  // Se estiver offline/instável na igreja, preserva a sessão local;
  // Se o servidor responder explicitamente que a conta foi bloqueada, revogada ou removida, desconecta na hora.
  if (!res.ok && ["BLOCKED", "SESSION_REVOKED", "PENDING", "NOT_FOUND", "NEEDS_PASSWORD"].includes(res.code)) {
    logoutUser(res.message || "Sua sessão foi encerrada pela coordenação.");
  }
}

function loginSuccess(user) {
  if (!user || !user.email) return;
  const normalizedUser = {
    name: user.name || "",
    email: String(user.email).trim().toLowerCase(),
    phone: user.phone || "",
    method: user.method || "E-mail e Senha",
    status: user.status || "Ativo",
    role: user.role || "Músico Litúrgico",
    authVersion: AUTH_API_VERSION
  };

  appState.isAuthenticated = true;
  appState.currentUser = normalizedUser;
  localStorage.setItem("liturgia_user_session", JSON.stringify(normalizedUser));

  const shortDisplayName = formatShortUserName(normalizedUser.name);
  if (dom.userDisplayName) {
    dom.userDisplayName.innerText = shortDisplayName;
    if (dom.btnLoginHeader) dom.btnLoginHeader.title = normalizedUser.name || "Perfil do Músico";
  }
  if (dom.userDisplayNameMasses) {
    dom.userDisplayNameMasses.innerText = shortDisplayName;
    if (dom.btnUserMassesHeader) dom.btnUserMassesHeader.title = normalizedUser.name || "Perfil do Músico";
  }

  openMassesScreen();
  showToast(`✝ Bem-vindo, ${shortDisplayName}! Escolha a missa.`);
  showOneTimeNatalNoticeIfNeeded();
}

const NATAL_NOTICE_STORAGE_KEY = "liturgia_aviso_fim_ano_2026_visto";
function showOneTimeNatalNoticeIfNeeded() {
  try {
    if (localStorage.getItem(NATAL_NOTICE_STORAGE_KEY) === "1") return;
  } catch (e) {
    return;
  }
  const modal = document.getElementById("natalNoticeModal");
  if (!modal) return;

  const markSeenAndClose = () => {
    try { localStorage.setItem(NATAL_NOTICE_STORAGE_KEY, "1"); } catch (e) {}
    modal.classList.add("hidden");
  };

  if (modal.dataset.bound !== "1") {
    modal.dataset.bound = "1";
    const btnClose = document.getElementById("btnCloseNatalNotice");
    const btnDismiss = document.getElementById("btnDismissNatalNotice");
    const btnView = document.getElementById("btnViewNatalMass");
    if (btnClose) btnClose.addEventListener("click", markSeenAndClose);
    if (btnDismiss) btnDismiss.addEventListener("click", markSeenAndClose);
    if (btnView) {
      btnView.addEventListener("click", () => {
        markSeenAndClose();
        selectMassDate("2026-12-27");
        openHomeScreenForMass("2026-12-27");
      });
    }
    modal.addEventListener("click", (e) => {
      if (e.target === modal) markSeenAndClose();
    });
  }

  setTimeout(() => {
    modal.classList.remove("hidden");
  }, 350);
}

function logoutUser(reasonMessage = "") {
  appState.isAuthenticated = false;
  appState.currentUser = null;
  localStorage.removeItem("liturgia_user_session");

  stopRehearsalAudio();
  appState.hasActiveAudioSession = false;
  appState.audioPlayingDateKey = null;
  stopAutoScroll();
  releaseStageWakeLock();
  updateGlobalMiniPlayer();
  hideAllScreens();
  if (dom.authScreen) dom.authScreen.classList.remove("hidden");
  appState.currentScreen = "auth";

  if (reasonMessage) {
    setAuthFeedback(reasonMessage, "error");
    showToast("Acesso encerrado.");
  } else {
    setAuthFeedback("");
    showToast("Você desconectou da sua conta.");
  }
}

// ========================================================
// MODO NOTURNO, WAKE LOCK & PREFERÊNCIAS DE PALCO
// ========================================================
function applyStageNightMode(enabled) {
  appState.stageNightMode = Boolean(enabled);
  try {
    localStorage.setItem("liturgia_stage_night_mode", appState.stageNightMode ? "1" : "0");
  } catch (e) {}

  if (dom.stageScreen) {
    dom.stageScreen.classList.toggle("stage-night-mode", appState.stageNightMode);
  }
  if (dom.btnStageNightMode) {
    dom.btnStageNightMode.classList.toggle("active", appState.stageNightMode);
  }
  if (dom.stageNightIcon) {
    dom.stageNightIcon.innerText = appState.stageNightMode ? "☀️" : "🌙";
  }
}

async function requestStageWakeLock() {
  if (!("wakeLock" in navigator) || appState.wakeLock) return;
  try {
    appState.wakeLock = await navigator.wakeLock.request("screen");
    appState.wakeLock.addEventListener("release", () => {
      appState.wakeLock = null;
    });
  } catch (e) {
    // Dispositivo ou modo de economia recusou wakeLock — ignora com segurança
  }
}

async function releaseStageWakeLock() {
  if (!appState.wakeLock) return;
  try {
    await appState.wakeLock.release();
  } catch (e) {}
  appState.wakeLock = null;
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && appState.currentScreen === "stage") {
    requestStageWakeLock();
  }
});

// Inicialização da Aplicação
function initApp() {
  // Remove qualquer rastro antigo de senhas em texto puro no localStorage
  localStorage.removeItem("liturgia_registered_users");

  // Restaurar preferências locais de Palco (fonte, velocidade da rolagem, modo noturno)
  const savedFont = parseInt(localStorage.getItem("liturgia_stage_font_size") || "", 10);
  if (!isNaN(savedFont) && savedFont >= 10 && savedFont <= 26) {
    appState.stageFontSize = savedFont;
  }
  const savedSpeed = parseInt(localStorage.getItem("liturgia_autoscroll_speed") || "", 10);
  if (!isNaN(savedSpeed) && savedSpeed >= 1 && savedSpeed <= 5) {
    appState.autoScrollSpeedLevel = savedSpeed;
  }
  const savedNight = localStorage.getItem("liturgia_stage_night_mode") === "1";
  applyStageNightMode(savedNight);

  setupRealAudioElementEvents();
  initMediaSessionHandlers();
  setupGlobalMiniPlayerEvents();
  setupPwaInstallEvents();
  setupAuthEvents();
  setupMassesEvents();
  setupHomeEvents();
  setupAudioStudioEvents();
  setupStageEvents();
  loadSavedBulletin();

  const catalog = getActiveCatalog();
  const savedDate = localStorage.getItem("liturgia_selected_mass_date");
  const initialDate = (savedDate && catalog[savedDate])
    ? savedDate
    : getNextUpcomingMassKey(catalog);
  const initialTheme = catalog[initialDate] ? catalog[initialDate].bannerTheme : "";
  const loginTheme = initialTheme === "gold" || initialTheme === "mariano"
    ? "Branco"
    : (initialTheme === "purple" || initialTheme === "rose" ? "Roxo" : "Verde");
  applyLiturgicalTheme(loginTheme);
  selectMassDate(initialDate);

  // Verificar se o usuário já possui sessão v2.0 válida gravada
  const savedSession = localStorage.getItem("liturgia_user_session");
  if (savedSession) {
    try {
      const user = JSON.parse(savedSession);
      if (user && user.email && user.authVersion === AUTH_API_VERSION) {
        loginSuccess(user);
        revalidateActiveSession(user);
      } else {
        logoutUser("Atualizamos a segurança do app. Entre novamente com seu e-mail e senha.");
      }
    } catch (e) {
      logoutUser();
    }
  } else {
    hideAllScreens();
    if (dom.authScreen) dom.authScreen.classList.remove("hidden");
    appState.currentScreen = "auth";
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}

// ========================================================
// PREFERÊNCIAS DO MÚSICO (BOLETIM PADRÃO EM LOCALSTORAGE)
// ========================================================
function loadSavedBulletin() {
  // Padrão oficial da comunidade: Igreja em Oração (caderno-piedade)
  const saved = "caderno-piedade";
  localStorage.setItem("liturgia_boletim_padrao", saved);
  appState.activeFolheto = saved;
  if (dom.folhetoSelect) dom.folhetoSelect.value = saved;
  if (dom.defaultBulletinSelect) dom.defaultBulletinSelect.value = saved;
}

function saveBulletinPreference() {
  const selected = dom.defaultBulletinSelect.value;
  switchActiveFolheto(selected);
  dom.settingsModal.classList.add("hidden");
}

// ========================================================
// SISTEMA DE MISSAS PLANEJADAS POR DATA (MODELO B)
// ========================================================
function openDatesModal() {
  openMassesScreen();
}

function selectMassDate(dateKey) {
  const catalog = getActiveCatalog();
  const selectedMass = catalog[dateKey];
  if (!selectedMass) return;

  if (appState.hasActiveAudioSession && appState.audioPlayingDateKey && appState.audioPlayingDateKey !== dateKey) {
    stopRehearsalAudio();
    appState.hasActiveAudioSession = false;
    appState.audioPlayingDateKey = null;
    updateGlobalMiniPlayer();
  }

  appState.activeDateKey = dateKey;
  localStorage.setItem("liturgia_selected_mass_date", dateKey);
  appState.activeMissa = JSON.parse(JSON.stringify(selectedMass.songs));

  // Preservar canto original de fábrica, hidratar trocas pontuais, cifras editadas, tons e capotraste salvos
  const swappedMap = getSwappedSongsMap(dateKey);
  const customCifras = getCustomCifrasMap(dateKey);
  appState.activeMissa.forEach(s => {
    s.factoryDefault = {
      title: s.title,
      author: s.author,
      rhythm: s.rhythm || "",
      tone: s.tone,
      audioFile: s.audioFile || "",
      folhetoLabel: s.folhetoLabel || "",
      cifra: s.cifra
    };
    if (swappedMap[s.id]) {
      const sw = swappedMap[s.id];
      s.title = sw.title;
      s.author = sw.author;
      s.rhythm = sw.rhythm !== undefined ? sw.rhythm : (s.rhythm || "");
      s.tone = sw.tone;
      s.audioFile = sw.audioFile !== undefined ? sw.audioFile : "";
      s.folhetoLabel = sw.folhetoLabel || `${s.folhetoLabel} (Personalizado)`;
      s.cifra = sw.cifra;
      s.isSwapped = true;
    } else {
      s.isSwapped = false;
    }
    s.factoryCifra = s.cifra;
    if (customCifras[s.id]) {
      s.cifra = customCifras[s.id];
    }
    const savedTone = localStorage.getItem(`tom_missa_${dateKey}_${s.id}`);
    appState.stageTranspositions[s.id] = (savedTone !== null) ? parseInt(savedTone, 10) : 0;
    const savedCapo = localStorage.getItem(`capo_missa_${dateKey}_${s.id}`);
    appState.stageCapos[s.id] = (savedCapo !== null) ? parseInt(savedCapo, 10) : 0;
  });
  if (typeof closeStageSongEditor === "function") {
    closeStageSongEditor();
  }

  const shortTitle = selectedMass.title.split("—")[0].trim();

  // 1. Atualizar Subtítulos dos Headers (Home e Audio)
  if (dom.homeHeaderSubtitle) {
    dom.homeHeaderSubtitle.innerText = `${selectedMass.shortDate}/2026 • Igreja em Oração`;
  }
  if (dom.audioHeaderSubtitle) {
    dom.audioHeaderSubtitle.innerText = `${selectedMass.shortDate}/2026 • ${shortTitle}`;
  }

  // 2. Atualizar Tema Litúrgico Global (Roteiro, Ouvir Músicas, Modo Palco, Mini-Player e Barra do Navegador)
  applyGlobalLiturgicalTheme(selectedMass.bannerTheme || "green");

  // Atualizar Banner da Home e Tematização Litúrgica (Verde, Ouro, Roxo, Rosa, Mariano)
  if (dom.bannerTitle) dom.bannerTitle.innerText = selectedMass.title;
  if (dom.bannerDate) dom.bannerDate.innerText = `${selectedMass.dateFormatted} • ${selectedMass.ano}`;
  if (dom.bannerSalmo) dom.bannerSalmo.innerText = `Salmo: ${selectedMass.salmo}`;
  if (dom.bannerColorName) dom.bannerColorName.innerText = selectedMass.cor || "Verde Litúrgico";

  if (dom.liturgicalBanner) {
    dom.liturgicalBanner.classList.remove("theme-mariano", "theme-gold", "theme-purple", "theme-rose");
    if (dom.bannerColorDot) {
      dom.bannerColorDot.classList.remove("green-dot", "blue-dot", "gold-dot", "purple-dot", "rose-dot");
    }

    if (selectedMass.bannerTheme === "mariano") {
      dom.liturgicalBanner.classList.add("theme-mariano");
      if (dom.bannerColorDot) dom.bannerColorDot.classList.add("blue-dot");
    } else if (selectedMass.bannerTheme === "gold") {
      dom.liturgicalBanner.classList.add("theme-gold");
      if (dom.bannerColorDot) dom.bannerColorDot.classList.add("gold-dot");
    } else if (selectedMass.bannerTheme === "purple") {
      dom.liturgicalBanner.classList.add("theme-purple");
      if (dom.bannerColorDot) dom.bannerColorDot.classList.add("purple-dot");
    } else if (selectedMass.bannerTheme === "rose") {
      dom.liturgicalBanner.classList.add("theme-rose");
      if (dom.bannerColorDot) dom.bannerColorDot.classList.add("rose-dot");
    } else {
      if (dom.bannerColorDot) dom.bannerColorDot.classList.add("green-dot");
    }
  }

  // 3. Atualizar Header do Modo Cifras & Execução
  if (dom.stageHeaderTitle) dom.stageHeaderTitle.innerText = `Missa • ${shortTitle}`;
  if (dom.stageHeaderSubtitle) dom.stageHeaderSubtitle.innerText = `${selectedMass.shortDate}/2026 • ${selectedMass.ano}`;

  // 4. Renderizar Músicas na Home e no Estúdio de Áudio
  renderHomeSongs();
  renderAudioTracksList();
}

// ========================================================
// SETUP DA TELA DE ROTEIRO (HOME)
// ========================================================
function setupHomeEvents() {
  // Voltar da Home para a Tela de Seleção de Missas
  if (dom.btnHomeBackToMasses) {
    dom.btnHomeBackToMasses.addEventListener("click", () => openMassesScreen());
  }

  if (dom.btnOpenDatesModal) {
    dom.btnOpenDatesModal.addEventListener("click", () => openMassesScreen());
  }
  if (dom.navOpenCalendar) {
    dom.navOpenCalendar.addEventListener("click", () => openMassesScreen());
  }
  if (dom.btnCloseDatesModal) {
    dom.btnCloseDatesModal.addEventListener("click", () => dom.datesModal.classList.add("hidden"));
  }

  // Atalhos para Ouvir Áudios da Missa
  if (dom.btnHomeOpenAudio) {
    dom.btnHomeOpenAudio.addEventListener("click", () => openAudioScreen(null, false));
  }
  if (dom.navOpenAudioFromHome) {
    dom.navOpenAudioFromHome.addEventListener("click", () => openAudioScreen(null, false));
  }

  // Abertura do Modo Cifras & Execução da Missa
  if (dom.btnPlayRoteiro) {
    dom.btnPlayRoteiro.addEventListener("click", () => openStageMode(0, "home"));
  }
  if (dom.navOpenRoteiro) {
    dom.navOpenRoteiro.addEventListener("click", () => openStageMode(0, "home"));
  }

  // Exportar Roteiro da Missa em PDF / Impressão
  if (dom.btnExportPdfHome) {
    dom.btnExportPdfHome.addEventListener("click", exportMassRepertoireToPdf);
  }
  if (dom.btnExportPdfStage) {
    dom.btnExportPdfStage.addEventListener("click", exportMassRepertoireToPdf);
  }

  // Ajustes de Boletim Litúrgico e Preferências
  if (dom.navOpenAjustes) dom.navOpenAjustes.addEventListener("click", () => dom.settingsModal.classList.remove("hidden"));
  if (dom.btnCloseSettingsModal) dom.btnCloseSettingsModal.addEventListener("click", () => dom.settingsModal.classList.add("hidden"));
  if (dom.btnSaveSettings) dom.btnSaveSettings.addEventListener("click", saveBulletinPreference);
  if (dom.settingsModal) {
    dom.settingsModal.addEventListener("click", (e) => {
      if (e.target === dom.settingsModal) dom.settingsModal.classList.add("hidden");
    });
  }

  // Sincronizar seletor de folheto da Home
  if (dom.folhetoSelect) {
    dom.folhetoSelect.addEventListener("change", (e) => {
      switchActiveFolheto(e.target.value);
    });
  }

  // Voltar do Modo Cifras para a tela de origem (Missas, Áudio ou Roteiro)
  if (dom.btnBackFromStage) {
    dom.btnBackFromStage.addEventListener("click", () => {
      stopAutoScroll();
      releaseStageWakeLock();

      if (appState.stageOriginScreen === "masses") {
        openMassesScreen();
      } else if (appState.stageOriginScreen === "audio") {
        openAudioScreen(appState.currentStageIndex, false);
      } else {
        openHomeScreenForMass(appState.activeDateKey);
      }
    });
  }

  // Busca e Filtros no Roteiro
  if (dom.searchInput) {
    dom.searchInput.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase().trim();
      if (dom.btnClearSearch) dom.btnClearSearch.classList.toggle("hidden", query.length === 0);
      renderHomeSongs(query);
    });
  }

  if (dom.btnClearSearch) {
    dom.btnClearSearch.addEventListener("click", () => {
      if (dom.searchInput) dom.searchInput.value = "";
      dom.btnClearSearch.classList.add("hidden");
      renderHomeSongs();
    });
  }
}

// Renderizar músicas na tela de Planejamento de Roteiro
function renderHomeSongs(query = "") {
  if (!dom.songsContainer) return;
  dom.songsContainer.innerHTML = "";

  appState.activeMissa.forEach((song, index) => {
    if (query) {
      const match = song.title.toLowerCase().includes(query) ||
                    song.moment.toLowerCase().includes(query) ||
                    song.author.toLowerCase().includes(query) ||
                    song.cifra.toLowerCase().includes(query);
      if (!match) return;
    }

    if (appState.stageTranspositions[song.id] === undefined) {
      const savedT = localStorage.getItem(getToneStorageKey(song.id));
      appState.stageTranspositions[song.id] = (savedT !== null) ? parseInt(savedT, 10) : 0;
    }
    if (appState.stageCapos[song.id] === undefined) {
      const savedC = localStorage.getItem(getCapoStorageKey(song.id));
      appState.stageCapos[song.id] = (savedC !== null) ? parseInt(savedC, 10) : 0;
    }

    const trans = appState.stageTranspositions[song.id] || 0;
    const capo = appState.stageCapos[song.id] || 0;
    const effectiveTone = transposeChord(song.tone, trans);
    const hasCustomTone = trans !== 0 || capo > 0;
    let toneBadgeText = `Tom: ${effectiveTone}`;
    if (capo > 0) {
      toneBadgeText = `Tom: ${effectiveTone} • Capo ${capo}ª`;
    } else if (trans !== 0) {
      toneBadgeText = `Tom: ${effectiveTone} (orig. ${song.tone})`;
    }
    const toneBadgeClass = hasCustomTone ? "badge-tone badge-tone-custom" : "badge-tone";
    const hasSwapOptions = getHomologatedAlternativesForSong(song).length >= 2;
    const swapBtnHtml = hasSwapOptions
      ? `<button type="button" class="btn-song-swap-inline" data-swap-idx="${index}" title="Substituir música deste momento">⇄ Trocar</button>`
      : "";

    const card = document.createElement("div");
    card.className = "song-card";
    const rhythmBadge = song.rhythm ? ` • Ritmo: ${song.rhythm}` : "";
    const editedBadgeHtml = isStageSongCustomized(song)
      ? `<span class="badge-edited-pill">✏️ Ajustado</span>`
      : "";
    card.innerHTML = `
      <div class="song-main-info">
        <h4 class="song-title">${index + 1}. ${song.moment}: ${song.title}</h4>
        <div class="song-meta">
          <span class="${toneBadgeClass}">${toneBadgeText}</span>
          ${editedBadgeHtml}
          <span>${song.author}${rhythmBadge}</span>
        </div>
      </div>
      <div class="song-card-actions">
        ${swapBtnHtml}
        <button type="button" class="btn-song-audio-inline" data-audio-idx="${index}" title="Ouvir áudio desta música">🎧</button>
        <button type="button" class="btn-open-cifra" data-stage-idx="${index}">🎼 Cifra</button>
      </div>
    `;

    card.addEventListener("click", (e) => {
      const swapBtn = e.target.closest(".btn-song-swap-inline");
      if (swapBtn) {
        e.stopPropagation();
        appState.currentStageIndex = index;
        openSwapModal();
        return;
      }

      const audioBtn = e.target.closest(".btn-song-audio-inline");
      if (audioBtn) {
        e.stopPropagation();
        openAudioScreen(index, true);
        return;
      }

      openStageMode(index, "home");
    });

    dom.songsContainer.appendChild(card);
  });
}

// ========================================================
// SETUP DO MODO CIFRAS & EXECUÇÃO (Antigo Modo Palco)
// ========================================================
function setupStageEvents() {
  // Transposição de Tom no Palco
  dom.btnStageToneUp.addEventListener("click", () => transposeStageSong(1));
  dom.btnStageToneDown.addEventListener("click", () => transposeStageSong(-1));
  dom.btnStageToneReset.addEventListener("click", () => {
    const currentSong = appState.activeMissa[appState.currentStageIndex];
    appState.stageTranspositions[currentSong.id] = 0;
    appState.stageCapos[currentSong.id] = 0;
    localStorage.removeItem(getToneStorageKey(currentSong.id));
    localStorage.removeItem(getCapoStorageKey(currentSong.id));
    renderCurrentStageSong();
    renderHomeSongs();
    showToast(`Tom e Capo de ${currentSong.moment} restaurados para o original (${currentSong.tone})`);
  });

  // Controle de Capotraste (0 a 7 casas)
  if (dom.btnCapoUp) {
    dom.btnCapoUp.addEventListener("click", () => changeStageCapo(1));
  }
  if (dom.btnCapoDown) {
    dom.btnCapoDown.addEventListener("click", () => changeStageCapo(-1));
  }

  // Botão Explícito de Salvar Tom & Capotraste
  if (dom.btnSaveTone) {
    dom.btnSaveTone.addEventListener("click", saveCurrentStageTone);
  }

  // Botão de Edição Interativa de Letra e Cifra (🎯 Mover Cifras / 📝 Editar Letra e Cifra)
  if (dom.btnToggleChordEditor) {
    dom.btnToggleChordEditor.addEventListener("click", () => {
      toggleStageSongEditor();
    });
  }

  // Alternância do Vídeo do YouTube (Recolher / Expandir Miniplayer)
  if (dom.btnToggleVideo) {
    dom.btnToggleVideo.addEventListener("click", () => {
      if (!dom.stageYoutubeContainer) return;
      const isCollapsed = dom.stageYoutubeContainer.classList.toggle("video-collapsed");
      if (dom.btnToggleVideoText) {
        dom.btnToggleVideoText.innerText = isCollapsed ? "Mostrar Vídeo" : "Ocultar Vídeo";
      }
    });
  }

  // Tamanho de Fonte (persistido no dispositivo)
  dom.btnStageFontUp.addEventListener("click", () => {
    if (appState.stageFontSize < 26) {
      appState.stageFontSize += 2;
      appState.stageManualFontOverride = true;
      try { localStorage.setItem("liturgia_stage_font_size", appState.stageFontSize); } catch (e) {}
      dom.stageCifraPre.style.fontSize = `${appState.stageFontSize}px`;
      const visualWrap = document.getElementById("stageVisualWrap");
      if (visualWrap) visualWrap.style.fontSize = `${appState.stageFontSize}px`;
      const taEl = document.getElementById("stageEditorTextarea");
      if (taEl) taEl.style.fontSize = `${appState.stageFontSize}px`;
    }
  });

  dom.btnStageFontDown.addEventListener("click", () => {
    if (appState.stageFontSize > 10) {
      appState.stageFontSize -= 2;
      appState.stageManualFontOverride = true;
      try { localStorage.setItem("liturgia_stage_font_size", appState.stageFontSize); } catch (e) {}
      dom.stageCifraPre.style.fontSize = `${appState.stageFontSize}px`;
      const visualWrap = document.getElementById("stageVisualWrap");
      if (visualWrap) visualWrap.style.fontSize = `${appState.stageFontSize}px`;
      const taEl = document.getElementById("stageEditorTextarea");
      if (taEl) taEl.style.fontSize = `${appState.stageFontSize}px`;
    }
  });

  // Modo Noturno no Altar
  if (dom.btnStageNightMode) {
    dom.btnStageNightMode.addEventListener("click", () => {
      applyStageNightMode(!appState.stageNightMode);
      showToast(appState.stageNightMode ? "🌙 Modo noturno ativado para o altar." : "☀️ Modo claro restaurado.");
    });
  }

  // Rolagem Automática Flutuante (Auto-Scroll)
  if (dom.autoscrollToggleBtn) {
    dom.autoscrollToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleAutoScroll();
    });
  }
  if (dom.btnScrollSpeedDown) {
    dom.btnScrollSpeedDown.addEventListener("click", (e) => {
      e.stopPropagation();
      changeScrollSpeed(-1);
    });
  }
  if (dom.btnScrollSpeedUp) {
    dom.btnScrollSpeedUp.addEventListener("click", (e) => {
      e.stopPropagation();
      changeScrollSpeed(1);
    });
  }
  updateScrollSpeedUI();

  // Navegação da Missa (Anterior / Próximo)
  dom.btnStagePrev.addEventListener("click", () => {
    if (appState.currentStageIndex > 0) {
      openStageMode(appState.currentStageIndex - 1, appState.stageOriginScreen);
    }
  });

  dom.btnStageNext.addEventListener("click", () => {
    if (appState.currentStageIndex < appState.activeMissa.length - 1) {
      openStageMode(appState.currentStageIndex + 1, appState.stageOriginScreen);
    } else {
      alert("Fim da celebração! A missa foi concluída com louvor.");
      dom.btnBackFromStage.click();
    }
  });

  // Áudio de Ensaio
  dom.btnAudioPlay.addEventListener("click", toggleRehearsalAudio);
  dom.btnAudioSpeed.addEventListener("click", cycleAudioSpeed);
  dom.audioProgressContainer.addEventListener("click", seekRehearsalAudio);

  // Troca Pontual [⇄ Trocar]
  dom.btnSwapSongTrigger.addEventListener("click", openSwapModal);
  dom.btnCloseSwapModal.addEventListener("click", () => dom.swapModal.classList.add("hidden"));
  dom.swapModal.addEventListener("click", (e) => {
    if (e.target === dom.swapModal) dom.swapModal.classList.add("hidden");
  });
}

// Abrir o Modo Cifras & Execução no índice indicado
function openStageMode(songIndex, originScreen = null, options = {}) {
  const preserveFocus = Boolean(options && options.preserveFocus && appState.stageFocusMode);
  stopAutoScroll();
  if (typeof closeStageSongEditor === "function") {
    closeStageSongEditor();
  }

  const targetSong = appState.activeMissa[songIndex];
  const sameAudioPlaying = appState.hasActiveAudioSession
    && appState.audioPlayingDateKey === appState.activeDateKey
    && targetSong
    && targetSong.audioFile
    && dom.realAudioElement
    && dom.realAudioElement.src
    && dom.realAudioElement.src.includes(targetSong.audioFile);

  if (!sameAudioPlaying) {
    stopRehearsalAudio();
  }

  if (originScreen) {
    appState.stageOriginScreen = originScreen;
  } else if (appState.currentScreen && appState.currentScreen !== "stage") {
    appState.stageOriginScreen = appState.currentScreen;
  } else if (!appState.stageOriginScreen) {
    appState.stageOriginScreen = "masses";
  }

  appState.currentStageIndex = songIndex;
  appState.currentScreen = "stage";

  // Esconder categoricamente todas as outras telas para garantir 100% de tela cheia no celular
  hideAllScreens();
  if (dom.stageScreen) dom.stageScreen.classList.remove("hidden");
  updateGlobalMiniPlayer();
  requestStageWakeLock();

  // Ajustar o botão de voltar do header do palco
  if (dom.btnBackFromStage) {
    if (appState.stageOriginScreen === "masses") {
      dom.btnBackFromStage.innerHTML = `<span>←</span> Missas`;
      dom.btnBackFromStage.title = "Voltar à seleção de missas";
    } else if (appState.stageOriginScreen === "audio") {
      dom.btnBackFromStage.innerHTML = `<span>←</span> Áudios`;
      dom.btnBackFromStage.title = "Voltar ao Estúdio de Áudio";
    } else {
      dom.btnBackFromStage.innerHTML = `<span>←</span> Roteiro`;
      dom.btnBackFromStage.title = "Voltar ao Roteiro da Missa";
    }
  }

  renderMomentsStepper();
  renderCurrentStageSong();

  if (preserveFocus && typeof setStageFocusMode === "function") {
    setStageFocusMode(true);
  }

  // Rola o conteúdo suavemente para o topo
  if (dom.stageContentScroll) {
    dom.stageContentScroll.scrollTop = 0;
  }
}

// Renderizar o Stepper de Momentos no topo
function renderMomentsStepper() {
  dom.momentsStepper.innerHTML = "";

  appState.activeMissa.forEach((song, idx) => {
    const chip = document.createElement("button");
    chip.className = `step-chip ${idx === appState.currentStageIndex ? "active" : ""}`;
    chip.innerText = `${song.step}. ${song.moment}`;

    chip.addEventListener("click", () => {
      openStageMode(idx, appState.stageOriginScreen);
    });

    dom.momentsStepper.appendChild(chip);
  });

  // Centralizar o chip ativo no scroll horizontal
  const activeChip = dom.momentsStepper.children[appState.currentStageIndex];
  if (activeChip) {
    activeChip.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }
}

// ========================================================
// PERSISTÊNCIA DE TOM & NOTIFICAÇÕES TOAST
// ========================================================
let toastTimer = null;
function showToast(message, duration = 2500) {
  if (!dom.appToast) return;
  dom.appToast.innerText = message;
  dom.appToast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    dom.appToast.classList.add("hidden");
  }, duration);
}

function getToneStorageKey(songId) {
  return `tom_missa_${appState.activeDateKey}_${songId}`;
}

function getCapoStorageKey(songId) {
  return `capo_missa_${appState.activeDateKey}_${songId}`;
}

function saveCurrentStageTone() {
  const song = appState.activeMissa[appState.currentStageIndex];
  const transposition = appState.stageTranspositions[song.id] || 0;
  const capo = appState.stageCapos[song.id] || 0;

  localStorage.setItem(getToneStorageKey(song.id), transposition);
  localStorage.setItem(getCapoStorageKey(song.id), capo);
  if (song.isSwapped) {
    const swappedMap = getSwappedSongsMap(appState.activeDateKey);
    swappedMap[song.id] = {
      title: song.title,
      author: song.author,
      rhythm: song.rhythm || "",
      tone: song.tone,
      audioFile: song.audioFile || "",
      folhetoLabel: song.folhetoLabel || "",
      cifra: song.factoryCifra || song.cifra
    };
    saveSwappedSongsMap(swappedMap, appState.activeDateKey);
  }
  renderHomeSongs();

  const currentTone = transposeChord(song.tone, transposition);
  if (capo > 0) {
    const fingeringChord = transposeChord(currentTone, -capo);
    showToast(`💾 Tom [${currentTone}] (Capo ${capo}ª • Forma de ${fingeringChord}) salvo para ${song.moment}!`);
  } else {
    showToast(`💾 Tom [${currentTone}] salvo para ${song.moment}!`);
  }
}

function changeStageCapo(delta) {
  const currentSong = appState.activeMissa[appState.currentStageIndex];
  const currentCapo = appState.stageCapos[currentSong.id] || 0;
  let newCapo = currentCapo + delta;
  if (newCapo < 0) newCapo = 0;
  if (newCapo > 7) newCapo = 7;

  appState.stageCapos[currentSong.id] = newCapo;
  localStorage.setItem(getCapoStorageKey(currentSong.id), newCapo);
  renderCurrentStageSong();
  renderHomeSongs();

  if (newCapo > 0) {
    showToast(`🎸 Capotraste na ${newCapo}ª casa ativado!`);
  } else {
    showToast(`🎸 Capotraste desativado`);
  }
}

// ========================================================
// 🎯 STAGE UX V2 (Padrão Global: Auto-Fit sem quebra, Paisagem Compacto & Modo Foco)
// ========================================================
function isStageUxV2Mass() {
  return true;
}

function setStageFocusMode(enabled) {
  const isV2 = isStageUxV2Mass();
  const active = Boolean(enabled && isV2);
  appState.stageFocusMode = active;
  if (dom.stageScreen) {
    dom.stageScreen.classList.toggle("stage-focus-mode", active);
  }
  const exitBtn = document.getElementById("btnExitFocusFloating");
  if (exitBtn) {
    exitBtn.classList.toggle("hidden", !active);
  }
  const focusNav = document.getElementById("focusNavFloating");
  if (focusNav) {
    focusNav.classList.toggle("hidden", !active);
  }
  if (!active && dom.stageScreen) {
    // Força repintura/reflow imediata da barra inferior ao sair do Modo Foco em navegadores mobile
    const footer = dom.stageScreen.querySelector(".stage-footer");
    if (footer) {
      void footer.offsetHeight;
    }
  }
  const song = appState.activeMissa && appState.activeMissa[appState.currentStageIndex];
  if (isV2 && song && !appState.stageManualFontOverride) {
    requestAnimationFrame(() => applyStageAutoFitFont(song));
  }
}

function applyStageAutoFitFont(song) {
  if (!isStageUxV2Mass() || !song || !dom.stageCifraPre) return;
  const cifraBox = dom.stageCifraPre.closest(".stage-cifra-box");
  if (!cifraBox) return;
  const boxWidth = cifraBox.clientWidth - 26;
  if (!boxWidth || boxWidth <= 100) return;

  const lines = String(song.cifra || "").split(/\r?\n/);
  let maxChars = 0;
  lines.forEach(l => {
    const len = l.replace(/\s+$/, "").length;
    if (len > maxChars) maxChars = len;
  });
  if (maxChars < 20) maxChars = 20;

  // JetBrains Mono char width ~ 0.615 * fontSize
  const idealPx = boxWidth / (maxChars * 0.615);
  const clampedPx = Math.max(10.5, Math.min(appState.stageFontSize || 14, Math.floor(idealPx * 10) / 10));
  dom.stageCifraPre.style.fontSize = `${clampedPx}px`;
}

function setupStageUxV2Events() {
  const btnFocus = document.getElementById("btnStageFocusMode");
  const btnExitFocus = document.getElementById("btnExitFocusFloating");
  const btnFocusPrev = document.getElementById("btnFocusPrev");
  const btnFocusNext = document.getElementById("btnFocusNext");
  if (btnFocus && btnFocus.dataset.bound !== "1") {
    btnFocus.dataset.bound = "1";
    btnFocus.addEventListener("click", () => setStageFocusMode(!appState.stageFocusMode));
  }
  if (btnExitFocus && btnExitFocus.dataset.bound !== "1") {
    btnExitFocus.dataset.bound = "1";
    btnExitFocus.addEventListener("click", () => setStageFocusMode(false));
  }
  if (btnFocusPrev && btnFocusPrev.dataset.bound !== "1") {
    btnFocusPrev.dataset.bound = "1";
    btnFocusPrev.addEventListener("click", () => {
      if (appState.currentStageIndex > 0) {
        openStageMode(appState.currentStageIndex - 1, appState.stageOriginScreen, { preserveFocus: true });
      }
    });
  }
  if (btnFocusNext && btnFocusNext.dataset.bound !== "1") {
    btnFocusNext.dataset.bound = "1";
    btnFocusNext.addEventListener("click", () => {
      if (appState.activeMissa && appState.currentStageIndex < appState.activeMissa.length - 1) {
        openStageMode(appState.currentStageIndex + 1, appState.stageOriginScreen, { preserveFocus: true });
      }
    });
  }
  if (!window._stageUxV2ResizeBound) {
    window._stageUxV2ResizeBound = true;
    const onResize = () => {
      if (appState.currentScreen === "stage" && isStageUxV2Mass() && !appState.stageManualFontOverride) {
        const song = appState.activeMissa && appState.activeMissa[appState.currentStageIndex];
        if (song) applyStageAutoFitFont(song);
      }
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", () => setTimeout(onResize, 120));
  }
}

// Renderizar a música ativa no Modo Palco
function renderCurrentStageSong() {
  const song = appState.activeMissa[appState.currentStageIndex];

  // Ativar UX V2 globalmente no Modo Palco
  const isV2 = isStageUxV2Mass();
  if (dom.stageScreen) {
    dom.stageScreen.classList.toggle("stage-ux-v2", isV2);
  }
  const btnFocus = document.getElementById("btnStageFocusMode");
  if (btnFocus) {
    btnFocus.classList.toggle("hidden", !isV2);
  }
  if (!isV2 && appState.stageFocusMode) {
    setStageFocusMode(false);
  }
  setupStageUxV2Events();
  appState.stageManualFontOverride = false;

  // Recupera tom e capo salvos previamente para esta música nesta celebração
  if (appState.stageTranspositions[song.id] === undefined) {
    const saved = localStorage.getItem(getToneStorageKey(song.id));
    appState.stageTranspositions[song.id] = (saved !== null) ? parseInt(saved, 10) : 0;
  }
  if (appState.stageCapos[song.id] === undefined) {
    const savedCapo = localStorage.getItem(getCapoStorageKey(song.id));
    appState.stageCapos[song.id] = (savedCapo !== null) ? parseInt(savedCapo, 10) : 0;
  }

  const transposition = appState.stageTranspositions[song.id] || 0;
  const capo = appState.stageCapos[song.id] || 0;

  // Transposição de dedilhado para violão/guitarra com capotraste
  // Se o tom real é D e o capo é 2, os dedos tocam acorde C (transposition - capo)
  const fingeringTransposition = transposition - capo;

  // Informações do Header da Música
  const cleanMomentLabel = /^canto\b/i.test(song.moment) ? song.moment : song.moment;
  dom.stageMomentBadge.innerText = `${song.step}. ${cleanMomentLabel}`;
  dom.stageFolhetoTag.innerText = song.folhetoLabel || "Igreja em Oração";
  dom.stageSongTitle.innerText = song.title;
  if (dom.btnSwapSongTrigger) {
    dom.btnSwapSongTrigger.classList.toggle("hidden", getHomologatedAlternativesForSong(song).length < 2);
  }
  if (dom.stageEditedBadge) {
    dom.stageEditedBadge.classList.toggle("hidden", !isStageSongCustomized(song));
  }

  // Tom Atual Transposto (Real que soa para a assembleia)
  const currentTone = transposeChord(song.tone, transposition);
  const fingeringTone = capo > 0 ? transposeChord(currentTone, -capo) : currentTone;
  dom.stageToneDisplay.innerText = currentTone;
  if (dom.stageCapoDisplay) {
    dom.stageCapoDisplay.innerText = capo;
  }

  const rhythmLabel = song.rhythm ? ` • Ritmo: ${song.rhythm}` : "";
  if (capo > 0) {
    dom.stageSongAuthor.innerText = `${song.author}${rhythmLabel} • Tom Real: ${currentTone} • Capo: ${capo}ª casa (Forma de ${fingeringTone}) • Original: ${song.tone}`;
  } else {
    dom.stageSongAuthor.innerText = `${song.author}${rhythmLabel} • Tom: ${currentTone} • Original: ${song.tone}`;
  }

  // Se o editor interativo de cifras estiver aberto para esta música, transpor também os acordes em edição
  if (stageEditorState && stageEditorState.active && stageEditorState.songId === song.id) {
    const deltaShift = fingeringTransposition - stageEditorState.baseDisplayedSemitones;
    if (deltaShift !== 0) {
      if (stageEditorState.mode === "text") {
        const ta = document.getElementById("stageEditorTextarea");
        if (ta) stageEditorState.lines = ta.value.split(/\r?\n/);
      }
      const nextScale = getScaleForRoot(fingeringTone);
      stageEditorState.lines = stageEditorState.lines.map(l =>
        isPureChordLine(l) ? transposeLineTokens(l, deltaShift, nextScale) : l
      );
      stageEditorState.baseDisplayedSemitones = fingeringTransposition;
      stageEditorState.baseShapeKey = fingeringTone;
      renderStageEditor();
    }
  } else {
    // Renderizar a Cifra com os acordes dedilhados (com ou sem capo) e escala enarmônica exata
    dom.stageCifraPre.innerHTML = formatCifraDisplay(song.cifra, fingeringTransposition, fingeringTone);
    dom.stageCifraPre.style.fontSize = `${appState.stageFontSize}px`;
    if (isV2 && !appState.stageManualFontOverride) {
      requestAnimationFrame(() => applyStageAutoFitFont(song));
    }
  }

  // Tratamento Híbrido de Mídia:
  // 1. Cântico com Vídeo do YouTube (O Domingo / Paulus / Streaming)
  if (song.youtubeId) {
    if (dom.rehearsalAudioPlayer) dom.rehearsalAudioPlayer.classList.add("hidden");
    if (dom.stageYoutubeContainer) dom.stageYoutubeContainer.classList.remove("hidden");

    if (dom.stageYoutubeIframe) {
      const targetSrc = `https://www.youtube-nocookie.com/embed/${song.youtubeId}`;
      if (!dom.stageYoutubeIframe.src || !dom.stageYoutubeIframe.src.includes(song.youtubeId)) {
        dom.stageYoutubeIframe.src = targetSrc;
      }
    }

    if (dom.youtubeTagTitle) {
      dom.youtubeTagTitle.innerText = `Vídeo de Ensaio Oficial: ${song.title}`;
    }

    // Chips de Streaming (Spotify e YouTube)
    if (dom.chipSpotifyLink) {
      if (song.spotifyUrl) {
        dom.chipSpotifyLink.href = song.spotifyUrl;
        dom.chipSpotifyLink.style.display = "inline-flex";
      } else {
        dom.chipSpotifyLink.style.display = "none";
      }
    }
    if (dom.chipYoutubeLink) {
      if (song.youtubeUrl || song.youtubeId) {
        dom.chipYoutubeLink.href = song.youtubeUrl || `https://www.youtube.com/watch?v=${song.youtubeId}`;
        dom.chipYoutubeLink.style.display = "inline-flex";
      } else {
        dom.chipYoutubeLink.style.display = "none";
      }
    }

    // Pausar MP3 caso estivesse tocando
    if (dom.realAudioElement) {
      try { dom.realAudioElement.pause(); } catch(e){}
      dom.realAudioElement.src = "";
    }
  } else {
    // 2. Cântico com MP3 da Comunidade ou Tom Guia Harmônico
    if (dom.stageYoutubeContainer) {
      dom.stageYoutubeContainer.classList.add("hidden");
      if (dom.stageYoutubeIframe) dom.stageYoutubeIframe.src = "";
    }
    if (dom.rehearsalAudioPlayer) dom.rehearsalAudioPlayer.classList.remove("hidden");

    // Manter áudio contínuo se já estiver tocando exatamente esta faixa; caso contrário preparar para a nova faixa
    const isSameLoadedAudio = song.audioFile
      && dom.realAudioElement
      && dom.realAudioElement.src
      && dom.realAudioElement.src.includes(song.audioFile);

    if (dom.realAudioElement) {
      if (!isSameLoadedAudio) {
        try { dom.realAudioElement.pause(); } catch(e){}
        dom.realAudioElement.src = song.audioFile || "";
      }
    }

    // Atualizar etiqueta de áudio
    if (dom.stageAudioTagText) {
      if (song.audioFile) {
        dom.stageAudioTagText.innerText = "Áudio de Ensaio (Melodia & Ritmo)";
      } else {
        dom.stageAudioTagText.innerText = "Tom Guia Harmônico (Sem áudio MP3)";
      }
    }

    // Atualizar Player de Áudio para a música atual
    if (isSameLoadedAudio && appState.hasActiveAudioSession) {
      appState.audioCurrentTime = dom.realAudioElement.currentTime || 0;
      appState.audioDuration = (dom.realAudioElement.duration && !isNaN(dom.realAudioElement.duration))
        ? dom.realAudioElement.duration
        : (appState.audioDuration || 0);
    } else {
      appState.audioDuration = 0;
      appState.audioCurrentTime = 0;
    }
    updateAudioDisplay();
  }

  // Atualizar Botões de Navegação Inferior e do Modo Foco
  dom.btnStagePrev.disabled = (appState.currentStageIndex === 0);
  dom.btnStagePrev.style.opacity = (appState.currentStageIndex === 0) ? "0.5" : "1";

  if (appState.currentStageIndex < appState.activeMissa.length - 1) {
    const nextSong = appState.activeMissa[appState.currentStageIndex + 1];
    dom.nextButtonLabel.innerText = `Próximo: ${nextSong.moment}`;
  } else {
    dom.nextButtonLabel.innerText = "Concluir Missa";
  }

  const focusCounter = document.getElementById("focusNavCounter");
  const btnFocusPrev = document.getElementById("btnFocusPrev");
  const btnFocusNext = document.getElementById("btnFocusNext");
  if (focusCounter) {
    focusCounter.innerText = `${appState.currentStageIndex + 1}/${appState.activeMissa.length}`;
  }
  if (btnFocusPrev) {
    btnFocusPrev.disabled = (appState.currentStageIndex === 0);
  }
  if (btnFocusNext) {
    btnFocusNext.disabled = (appState.currentStageIndex >= appState.activeMissa.length - 1);
  }
}

// Transposição de Tom (com salvamento automático para o músico)
function transposeStageSong(semitones) {
  const currentSong = appState.activeMissa[appState.currentStageIndex];
  const currentVal = appState.stageTranspositions[currentSong.id] || 0;
  const newVal = currentVal + semitones;
  appState.stageTranspositions[currentSong.id] = newVal;
  
  // Salva automaticamente ao mudar o tom
  localStorage.setItem(getToneStorageKey(currentSong.id), newVal);
  
  renderCurrentStageSong();
  renderHomeSongs();
}

// ========================================================
// WIDGET FLUTUANTE DE ROLAGEM AUTOMÁTICA (AUTO-SCROLL)
// ========================================================
const SCROLL_SPEEDS = [14, 24, 40, 62, 90]; // Níveis 1 a 5 (pixels por segundo)

function updateScrollSpeedUI() {
  if (dom.scrollSpeedDisplay) {
    dom.scrollSpeedDisplay.innerText = `Vel ${appState.autoScrollSpeedLevel}`;
  }
}

function changeScrollSpeed(delta) {
  let newLevel = appState.autoScrollSpeedLevel + delta;
  if (newLevel < 1) newLevel = 1;
  if (newLevel > 5) newLevel = 5;
  appState.autoScrollSpeedLevel = newLevel;
  try { localStorage.setItem("liturgia_autoscroll_speed", newLevel); } catch (e) {}
  updateScrollSpeedUI();
}

function toggleAutoScroll() {
  if (appState.autoScrollActive) {
    pauseAutoScroll();
  } else {
    startAutoScroll();
  }
}

function startAutoScroll() {
  appState.autoScrollActive = true;
  appState.lastScrollTimestamp = null;
  appState.fractionalScrollAccumulator = 0;

  if (dom.autoscrollWidget) {
    dom.autoscrollWidget.classList.add("is-scrolling");
  }
  if (dom.autoscrollToggleBtn) {
    dom.autoscrollToggleBtn.classList.add("scrolling");
  }
  if (dom.autoscrollBtnText) {
    dom.autoscrollBtnText.innerText = "Pausar";
  }

  function scrollLoop(timestamp) {
    if (!appState.autoScrollActive) return;

    if (!appState.lastScrollTimestamp) {
      appState.lastScrollTimestamp = timestamp;
    }

    const elapsedMs = Math.min(timestamp - appState.lastScrollTimestamp, 100);
    appState.lastScrollTimestamp = timestamp;

    const speedPxPerSec = SCROLL_SPEEDS[appState.autoScrollSpeedLevel - 1] || 24;
    const pixelsToMove = (speedPxPerSec * elapsedMs) / 1000;
    appState.fractionalScrollAccumulator += pixelsToMove;

    const wholePixels = Math.floor(appState.fractionalScrollAccumulator);
    if (wholePixels >= 1) {
      appState.fractionalScrollAccumulator -= wholePixels;

      const container = dom.stageContentScroll;
      let atBottom = false;

      if (container && container.scrollHeight > container.clientHeight) {
        container.scrollTop += wholePixels;
        if (container.scrollTop + container.clientHeight >= container.scrollHeight - 2) {
          atBottom = true;
        }
      } else {
        window.scrollBy(0, wholePixels);
        const scrollPos = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
        if (window.innerHeight + scrollPos >= (document.documentElement.scrollHeight || document.body.offsetHeight) - 5) {
          atBottom = true;
        }
      }

      if (atBottom) {
        pauseAutoScroll();
        showToast("Fim da letra alcançado!");
        return;
      }
    }

    appState.autoScrollAnimFrame = requestAnimationFrame(scrollLoop);
  }

  appState.autoScrollAnimFrame = requestAnimationFrame(scrollLoop);
}

function pauseAutoScroll() {
  appState.autoScrollActive = false;
  if (appState.autoScrollAnimFrame) {
    cancelAnimationFrame(appState.autoScrollAnimFrame);
    appState.autoScrollAnimFrame = null;
  }
  if (dom.autoscrollWidget) {
    dom.autoscrollWidget.classList.remove("is-scrolling");
  }
  if (dom.autoscrollToggleBtn) {
    dom.autoscrollToggleBtn.classList.remove("scrolling");
  }
  if (dom.autoscrollBtnText) {
    dom.autoscrollBtnText.innerText = "Rolar";
  }
}

function stopAutoScroll() {
  pauseAutoScroll();
}

// ========================================================
// PLAYER DE ÁUDIO DE ENSAIO (MP3 REAL + MEDIA SESSION + MINI-PLAYER)
// ========================================================
let lastMediaPositionUpdateTs = 0;

function getCurrentAudioTrackIndex() {
  return appState.audioOwner === "stage"
    ? appState.currentStageIndex
    : appState.currentAudioTrackIndex;
}

function getCurrentAudioSong() {
  if (!appState.activeMissa || appState.activeMissa.length === 0) return null;
  const idx = getCurrentAudioTrackIndex();
  return appState.activeMissa[idx] || appState.activeMissa[0] || null;
}

function updateMediaSession(song) {
  if (!("mediaSession" in navigator) || !song) return;
  try {
    const catalog = getActiveCatalog();
    const mass = catalog[appState.activeDateKey];
    const massLabel = mass ? mass.title.split("—")[0].trim() : "Músicas Litúrgicas";
    const icon192 = new URL("icons/icon-192.png", window.location.href).href;
    const icon512 = new URL("icons/icon-512.png", window.location.href).href;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: song.title || "Canto Litúrgico",
      artist: song.author || "Comunidade Virgem da Piedade",
      album: `${massLabel} • ${song.moment || "Liturgia"}`,
      artwork: [
        { src: icon192, sizes: "192x192", type: "image/png" },
        { src: icon512, sizes: "512x512", type: "image/png" }
      ]
    });
  } catch (e) {}
}

function updateMediaSessionPositionState() {
  if (!("mediaSession" in navigator) || typeof navigator.mediaSession.setPositionState !== "function") return;
  const audioEl = dom.realAudioElement;
  if (!audioEl || !audioEl.duration || isNaN(audioEl.duration) || !isFinite(audioEl.duration) || audioEl.duration <= 0) return;
  try {
    navigator.mediaSession.setPositionState({
      duration: audioEl.duration,
      playbackRate: audioEl.playbackRate || 1.0,
      position: Math.max(0, Math.min(audioEl.currentTime || 0, audioEl.duration))
    });
  } catch (e) {}
}

function initMediaSessionHandlers() {
  if (!("mediaSession" in navigator)) return;
  const actions = {
    play: () => startRehearsalAudio({ keepOwner: true }),
    pause: () => stopRehearsalAudio(),
    previoustrack: () => {
      if (!appState.activeMissa || appState.activeMissa.length === 0) return;
      const cur = getCurrentAudioTrackIndex();
      const prevIdx = cur > 0 ? cur - 1 : appState.activeMissa.length - 1;
      if (appState.audioOwner === "stage" && appState.currentScreen === "stage") {
        openStageMode(prevIdx, appState.stageOriginScreen);
        startRehearsalAudio({ forceReloadSrc: true, resetTime: true });
      } else {
        loadAudioStudioTrack(prevIdx, true, { seamless: true });
      }
    },
    nexttrack: () => {
      if (!appState.activeMissa || appState.activeMissa.length === 0) return;
      const nextIdx = (getCurrentAudioTrackIndex() + 1) % appState.activeMissa.length;
      if (appState.audioOwner === "stage" && appState.currentScreen === "stage") {
        openStageMode(nextIdx, appState.stageOriginScreen);
        startRehearsalAudio({ forceReloadSrc: true, resetTime: true });
      } else {
        loadAudioStudioTrack(nextIdx, true, { seamless: true });
      }
    },
    seekbackward: (details) => {
      const offset = (details && details.seekOffset) || 10;
      const nextTime = Math.max(0, (dom.realAudioElement ? dom.realAudioElement.currentTime : appState.audioCurrentTime) - offset);
      appState.audioCurrentTime = nextTime;
      if (dom.realAudioElement && !isNaN(dom.realAudioElement.duration)) {
        dom.realAudioElement.currentTime = nextTime;
      }
      updateAudioDisplay();
      updateMediaSessionPositionState();
    },
    seekforward: (details) => {
      const offset = (details && details.seekOffset) || 10;
      const dur = (dom.realAudioElement && !isNaN(dom.realAudioElement.duration)) ? dom.realAudioElement.duration : appState.audioDuration;
      const nextTime = Math.min(dur || 0, (dom.realAudioElement ? dom.realAudioElement.currentTime : appState.audioCurrentTime) + offset);
      appState.audioCurrentTime = nextTime;
      if (dom.realAudioElement && !isNaN(dom.realAudioElement.duration)) {
        dom.realAudioElement.currentTime = nextTime;
      }
      updateAudioDisplay();
      updateMediaSessionPositionState();
    },
    seekto: (details) => {
      if (!details || typeof details.seekTime !== "number") return;
      appState.audioCurrentTime = details.seekTime;
      if (dom.realAudioElement && !isNaN(dom.realAudioElement.duration)) {
        dom.realAudioElement.currentTime = Math.max(0, Math.min(details.seekTime, dom.realAudioElement.duration));
      }
      updateAudioDisplay();
      updateMediaSessionPositionState();
    },
    stop: () => {
      stopRehearsalAudio();
      appState.hasActiveAudioSession = false;
      updateGlobalMiniPlayer();
    }
  };

  Object.entries(actions).forEach(([action, handler]) => {
    try {
      navigator.mediaSession.setActionHandler(action, handler);
    } catch (e) {}
  });
}

function updateGlobalMiniPlayer() {
  if (!dom.globalMiniPlayer) return;
  const allowedScreen = appState.currentScreen === "masses" || appState.currentScreen === "home";
  const song = getCurrentAudioSong();
  const shouldShow = Boolean(appState.hasActiveAudioSession && song && allowedScreen);

  dom.globalMiniPlayer.classList.toggle("hidden", !shouldShow);
  if (dom.appShell) {
    dom.appShell.classList.toggle("has-mini-player", shouldShow);
  }
  if (!shouldShow) return;

  if (dom.miniPlayerTitle) dom.miniPlayerTitle.innerText = song.title || "Canto Litúrgico";
  if (dom.miniPlayerSubtitle) {
    const stepNum = song.step || (getCurrentAudioTrackIndex() + 1);
    dom.miniPlayerSubtitle.innerText = `${stepNum}. ${song.moment}`;
  }
  if (dom.btnMiniPlayPause) {
    dom.btnMiniPlayPause.innerText = appState.isPlayingAudio ? "⏸" : "▶";
  }
}

function setupGlobalMiniPlayerEvents() {
  if (dom.miniPlayerOpenAudio) {
    dom.miniPlayerOpenAudio.addEventListener("click", () => {
      openAudioScreen(getCurrentAudioTrackIndex(), false);
    });
  }
  if (dom.btnMiniPlayPause) {
    dom.btnMiniPlayPause.addEventListener("click", (e) => {
      e.stopPropagation();
      if (appState.isPlayingAudio) {
        stopRehearsalAudio();
      } else {
        startRehearsalAudio({ keepOwner: true });
      }
      updateGlobalMiniPlayer();
    });
  }
  if (dom.btnMiniNext) {
    dom.btnMiniNext.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!appState.activeMissa || appState.activeMissa.length === 0) return;
      const nextIdx = (getCurrentAudioTrackIndex() + 1) % appState.activeMissa.length;
      loadAudioStudioTrack(nextIdx, true, { seamless: true });
    });
  }
  if (dom.btnMiniClose) {
    dom.btnMiniClose.addEventListener("click", (e) => {
      e.stopPropagation();
      stopRehearsalAudio();
      appState.hasActiveAudioSession = false;
      appState.audioPlayingDateKey = null;
      updateGlobalMiniPlayer();
    });
  }
}

function syncAudioUiState(playing) {
  appState.isPlayingAudio = playing;
  if (dom.audioPlayIcon) dom.audioPlayIcon.innerText = playing ? "⏸" : "▶";
  if (dom.deckPlayIcon) dom.deckPlayIcon.innerText = playing ? "⏸" : "▶";

  const song = getCurrentAudioSong();
  if (dom.deckStatusBadge && song) {
    if (playing) {
      dom.deckStatusBadge.innerText = song.audioFile ? "🔊 Tocando MP3 Oficial" : "🎵 Tocando Guia Harmônico";
    } else {
      dom.deckStatusBadge.innerText = song.audioFile ? "🔊 MP3 Oficial Pronto" : "🎵 Tom Guia Harmônico";
    }
  }

  if ("mediaSession" in navigator) {
    try {
      navigator.mediaSession.playbackState = playing ? "playing" : "paused";
    } catch (e) {}
  }

  updateGlobalMiniPlayer();
  if (appState.currentScreen === "audio") {
    renderAudioTracksList();
  }
}

function setupRealAudioElementEvents() {
  const audioEl = dom.realAudioElement;
  if (!audioEl || audioEl.dataset.listenersAttached === "1") return;
  audioEl.dataset.listenersAttached = "1";

  audioEl.addEventListener("loadedmetadata", () => {
    if (audioEl.duration && !isNaN(audioEl.duration) && isFinite(audioEl.duration)) {
      appState.audioDuration = audioEl.duration;
      updateAudioDisplay();
      updateMediaSessionPositionState();
    }
  });

  audioEl.addEventListener("timeupdate", () => {
    appState.audioCurrentTime = audioEl.currentTime || 0;
    if (audioEl.duration && !isNaN(audioEl.duration) && isFinite(audioEl.duration)) {
      appState.audioDuration = audioEl.duration;
    }
    updateAudioDisplay();
    const nowTs = Date.now();
    if (nowTs - lastMediaPositionUpdateTs > 1500) {
      lastMediaPositionUpdateTs = nowTs;
      updateMediaSessionPositionState();
    }
  });

  audioEl.addEventListener("play", () => {
    const song = getCurrentAudioSong();
    appState.hasActiveAudioSession = true;
    appState.audioPlayingDateKey = appState.activeDateKey;
    if (song) updateMediaSession(song);
    syncAudioUiState(true);
    updateMediaSessionPositionState();
  });

  audioEl.addEventListener("pause", () => {
    // Evita piscar estado pausado durante troca contínua de faixa no fim do áudio
    if (appState.isSwitchingTrack) return;
    syncAudioUiState(false);
  });

  audioEl.addEventListener("ended", () => {
    handleAudioTrackEnded();
  });
}

function toggleRehearsalAudio() {
  if (appState.isPlayingAudio) {
    stopRehearsalAudio();
  } else {
    startRehearsalAudio();
  }
}

function handleAudioTrackEnded() {
  const shouldAdvance = appState.audioAutoPlaySequence
    && appState.audioOwner === "audio"
    && appState.activeMissa
    && appState.activeMissa.length > 0;

  if (shouldAdvance) {
    const nextIdx = (appState.currentAudioTrackIndex + 1) % appState.activeMissa.length;
    appState.audioCurrentTime = 0;
    // Avança sem chamar .pause() para preservar a sessão de áudio em segundo plano no celular
    loadAudioStudioTrack(nextIdx, true, { seamless: true });
    return;
  }

  stopRehearsalAudio();
  appState.audioCurrentTime = 0;
  updateAudioDisplay();
}

function startRehearsalAudio(options = {}) {
  if (!options.keepOwner) {
    appState.audioOwner = appState.currentScreen === "stage" ? "stage" : "audio";
  }
  const activeIdx = getCurrentAudioTrackIndex();
  const song = appState.activeMissa[activeIdx] || appState.activeMissa[0];

  appState.hasActiveAudioSession = true;
  appState.audioPlayingDateKey = appState.activeDateKey;
  if (song) updateMediaSession(song);
  syncAudioUiState(true);

  // Se a música possuir arquivo MP3 real mapeado
  if (song && song.audioFile && dom.realAudioElement) {
    appState.isSwitchingTrack = true;
    const currentSrcDecoded = (() => {
      try { return decodeURIComponent(dom.realAudioElement.src || ""); } catch (e) { return dom.realAudioElement.src || ""; }
    })();
    const needsNewSrc = options.forceReloadSrc
      || !dom.realAudioElement.src
      || !currentSrcDecoded.includes(song.audioFile);

    if (needsNewSrc) {
      dom.realAudioElement.src = song.audioFile;
    }
    dom.realAudioElement.playbackRate = appState.audioPlaybackRate;
    if (options.resetTime) {
      dom.realAudioElement.currentTime = 0;
      appState.audioCurrentTime = 0;
    } else if (needsNewSrc && appState.audioCurrentTime > 0 && !isNaN(dom.realAudioElement.duration)) {
      dom.realAudioElement.currentTime = appState.audioCurrentTime;
    } else if (!needsNewSrc && appState.audioCurrentTime > 0 && !isNaN(dom.realAudioElement.duration) && Math.abs((dom.realAudioElement.currentTime || 0) - appState.audioCurrentTime) > 1.5) {
      dom.realAudioElement.currentTime = appState.audioCurrentTime;
    }

    const playPromise = dom.realAudioElement.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise.then(() => {
        appState.isSwitchingTrack = false;
        syncAudioUiState(true);
        updateMediaSessionPositionState();
      }).catch(err => {
        appState.isSwitchingTrack = false;
        console.log("Nota: executando sintetizador harmônico como alternativa:", err);
        playHarmonicArpeggio();
      });
    } else {
      appState.isSwitchingTrack = false;
    }
  } else {
    // Fallback: Sintetizador acústico harmônico em tempo real
    if (appState.audioDuration <= 0) appState.audioDuration = 36;
    if (appState.audioInterval) {
      clearInterval(appState.audioInterval);
      appState.audioInterval = null;
    }
    playHarmonicArpeggio();
    appState.audioInterval = setInterval(() => {
      appState.audioCurrentTime += 0.5 * appState.audioPlaybackRate;
      if (appState.audioCurrentTime >= appState.audioDuration) {
        handleAudioTrackEnded();
        return;
      }
      updateAudioDisplay();
    }, 500);
  }
}

function stopRehearsalAudio() {
  appState.isSwitchingTrack = false;
  if (dom.realAudioElement) {
    try {
      if (!isNaN(dom.realAudioElement.currentTime) && dom.realAudioElement.currentTime > 0) {
        appState.audioCurrentTime = dom.realAudioElement.currentTime;
      }
      dom.realAudioElement.pause();
    } catch(e){}
  }
  if (appState.audioInterval) {
    clearInterval(appState.audioInterval);
    appState.audioInterval = null;
  }
  if (dom.stageYoutubeIframe && dom.stageYoutubeIframe.contentWindow) {
    try {
      dom.stageYoutubeIframe.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
    } catch(e){}
  }
  syncAudioUiState(false);
}

function updateAudioDisplay() {
  const hasRealDuration = appState.audioDuration > 0 && !isNaN(appState.audioDuration) && isFinite(appState.audioDuration);
  const currentMin = Math.floor(appState.audioCurrentTime / 60);
  const currentSec = Math.floor(appState.audioCurrentTime % 60).toString().padStart(2, "0");
  const durLabel = hasRealDuration
    ? `${Math.floor(appState.audioDuration / 60)}:${Math.floor(appState.audioDuration % 60).toString().padStart(2, "0")}`
    : "--:--";

  if (dom.audioTimeDisplay) {
    dom.audioTimeDisplay.innerText = `${currentMin}:${currentSec} / ${durLabel}`;
  }

  const pct = hasRealDuration ? Math.min(100, (appState.audioCurrentTime / appState.audioDuration) * 100) : 0;
  if (dom.audioProgressBar) {
    dom.audioProgressBar.style.width = `${pct}%`;
  }

  // Atualizar também o Master Audio Deck na Tela 3 (Ouvir Músicas)
  if (dom.deckCurrentTime) {
    dom.deckCurrentTime.innerText = `${currentMin}:${currentSec}`;
  }
  if (dom.deckTotalTime) {
    dom.deckTotalTime.innerText = durLabel;
  }
  if (dom.deckProgressBar) {
    dom.deckProgressBar.style.width = `${pct}%`;
  }
}

function seekRehearsalAudio(e) {
  const rect = dom.audioProgressContainer.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const pct = Math.max(0, Math.min(1, clickX / rect.width));
  appState.audioCurrentTime = pct * appState.audioDuration;

  if (dom.realAudioElement && !isNaN(dom.realAudioElement.duration)) {
    dom.realAudioElement.currentTime = appState.audioCurrentTime;
  }
  updateAudioDisplay();
}

function cycleAudioSpeed() {
  const speeds = [1.0, 1.25, 0.75];
  const currentIdx = speeds.indexOf(appState.audioPlaybackRate);
  appState.audioPlaybackRate = speeds[(currentIdx + 1) % speeds.length];
  if (dom.btnAudioSpeed) dom.btnAudioSpeed.innerText = `${appState.audioPlaybackRate}x`;

  if (dom.realAudioElement) {
    dom.realAudioElement.playbackRate = appState.audioPlaybackRate;
  }
}

// Síntese acústica para tocar um arpejo suave no tom do cântico
function playHarmonicArpeggio() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    if (!appState.audioCtx) appState.audioCtx = new AudioContext();

    if (appState.audioCtx.state === "suspended") {
      appState.audioCtx.resume();
    }

    const activeIdx = appState.currentScreen === "audio" ? appState.currentAudioTrackIndex : appState.currentStageIndex;
    const currentSong = appState.activeMissa[activeIdx] || appState.activeMissa[0];
    if (!currentSong) return;

    const transposition = appState.stageTranspositions[currentSong.id] || 0;
    const effectiveTone = transposeChord(currentSong.tone, transposition);

    // Mapeamento de frequência básica (sustenidos e bemóis)
    const noteFreqs = {
      "C": 261.63, "C#": 277.18, "Db": 277.18, "D": 293.66, "D#": 311.13, "Eb": 311.13,
      "E": 329.63, "F": 349.23, "F#": 369.99, "Gb": 369.99, "G": 392.00,
      "G#": 415.30, "Ab": 415.30, "A": 440.00, "A#": 466.16, "Bb": 466.16, "B": 493.88
    };

    const rootMatch = effectiveTone.match(/^[A-G][#b]?/);
    const rootNote = rootMatch ? rootMatch[0] : "G";
    const baseFreq = noteFreqs[rootNote] || 392.00;

    // Toca acorde suave arpejado (fundamental, terça, quinta)
    const offsets = [1, 1.25, 1.5, 2];
    offsets.forEach((ratio, i) => {
      const osc = appState.audioCtx.createOscillator();
      const gain = appState.audioCtx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(baseFreq * ratio, appState.audioCtx.currentTime + (i * 0.18));

      gain.gain.setValueAtTime(0, appState.audioCtx.currentTime + (i * 0.18));
      gain.gain.linearRampToValueAtTime(0.12, appState.audioCtx.currentTime + (i * 0.18) + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, appState.audioCtx.currentTime + (i * 0.18) + 1.2);

      osc.connect(gain);
      gain.connect(appState.audioCtx.destination);

      osc.start(appState.audioCtx.currentTime + (i * 0.18));
      osc.stop(appState.audioCtx.currentTime + (i * 0.18) + 1.3);
    });
  } catch (err) {
    console.log("Audio synthesis notice:", err);
  }
}

// ========================================================
// MODAL DE TROCA PONTUAL DE MÚSICA [⇄ Trocar]
// ========================================================
function applySongSwapAndRefresh(updatedSong, toastMessage, persistSwapData = null) {
  stopRehearsalAudio();
  if (typeof closeStageSongEditor === "function" && stageEditorState && stageEditorState.active) {
    closeStageSongEditor();
  }

  // Limpar sessão/cache do elemento <audio> para garantir que a guia "Ouvir Músicas" carregue o novo MP3
  appState.hasActiveAudioSession = false;
  appState.audioPlayingDateKey = null;
  appState.audioCurrentTime = 0;
  appState.audioDuration = 0;
  if (dom.realAudioElement) {
    try {
      dom.realAudioElement.pause();
      if (updatedSong.audioFile) {
        dom.realAudioElement.src = updatedSong.audioFile;
      } else {
        dom.realAudioElement.removeAttribute("src");
      }
      dom.realAudioElement.load();
    } catch (e) {}
  }

  appState.activeMissa[appState.currentStageIndex] = updatedSong;

  // Persistir ou remover troca no localStorage para esta missa
  const swappedMap = getSwappedSongsMap(appState.activeDateKey);
  if (persistSwapData) {
    swappedMap[updatedSong.id] = persistSwapData;
  } else {
    delete swappedMap[updatedSong.id];
  }
  saveSwappedSongsMap(swappedMap, appState.activeDateKey);

  // Resetar transposição e capo da música substituída e remover ajuste personalizado anterior desse slot
  appState.stageTranspositions[updatedSong.id] = 0;
  appState.stageCapos[updatedSong.id] = 0;
  localStorage.removeItem(`tom_missa_${appState.activeDateKey}_${updatedSong.id}`);
  localStorage.removeItem(`capo_missa_${appState.activeDateKey}_${updatedSong.id}`);
  const customMap = getCustomCifrasMap(appState.activeDateKey);
  if (customMap[updatedSong.id]) {
    delete customMap[updatedSong.id];
    saveCustomCifrasMap(customMap, appState.activeDateKey);
  }

  dom.swapModal.classList.add("hidden");
  renderMomentsStepper();
  renderCurrentStageSong();
  renderHomeSongs();
  renderAudioTracksList();

  // Sincronizar o deck da Tela 3 (Ouvir Músicas) caso esteja apontando para esta mesma faixa
  if (appState.currentAudioTrackIndex === appState.currentStageIndex) {
    if (dom.deckMomentBadge) dom.deckMomentBadge.innerText = `${updatedSong.step || (appState.currentStageIndex + 1)}. ${updatedSong.moment}`;
    if (dom.deckSongTitle) dom.deckSongTitle.innerText = updatedSong.title;
    const rhythmPart = updatedSong.rhythm ? ` • Ritmo: ${updatedSong.rhythm}` : "";
    if (dom.deckSongMeta) dom.deckSongMeta.innerText = `${updatedSong.author} • Tom Original: ${updatedSong.tone}${rhythmPart}`;
    if (dom.deckLyricsText) dom.deckLyricsText.innerText = extractCleanLyrics(updatedSong.cifra);
    if (dom.deckStatusBadge) dom.deckStatusBadge.innerText = updatedSong.audioFile ? "🔊 Pronto para Ouvir" : "🎹 Sintetizador de Apoio";
  }

  updateAudioDisplay();
  updateGlobalMiniPlayer();
  showToast(toastMessage);
}

function openSwapModal() {
  const currentSong = appState.activeMissa[appState.currentStageIndex];
  const alternatives = getHomologatedAlternativesForSong(currentSong);
  if (!alternatives || (alternatives.length < 2 && !currentSong.isSwapped)) {
    showToast("Este momento possui apenas o canto oficial homologado.");
    return;
  }

  dom.swapModalTitle.innerText = `Trocar: ${currentSong.moment}`;
  dom.swapOptionsContainer.innerHTML = "";

  // Se o canto foi trocado, oferecer botão de restauração do padrão da missa
  if (currentSong.isSwapped && currentSong.factoryDefault) {
    const restoreCard = document.createElement("div");
    restoreCard.className = "swap-item-card";
    restoreCard.style.borderColor = "var(--accent, #2e7d32)";
    restoreCard.innerHTML = `
      <div class="swap-item-info">
        <h4>↩️ Restaurar padrão da missa: ${currentSong.factoryDefault.title}</h4>
        <p>${currentSong.factoryDefault.author} • Tom: ${currentSong.factoryDefault.tone}</p>
      </div>
      <button class="btn-select-swap">Restaurar</button>
    `;
    restoreCard.addEventListener("click", () => {
      const def = currentSong.factoryDefault;
      const restoredSong = {
        ...currentSong,
        title: def.title,
        author: def.author,
        rhythm: def.rhythm,
        tone: def.tone,
        audioFile: def.audioFile,
        folhetoLabel: def.folhetoLabel,
        cifra: def.cifra,
        factoryCifra: def.cifra,
        isSwapped: false
      };
      applySongSwapAndRefresh(restoredSong, `↩️ "${def.title}" restaurado para ${currentSong.moment}!`, null);
    });
    dom.swapOptionsContainer.appendChild(restoreCard);
  }

  alternatives.forEach(alt => {
    const isCurrent = String(alt.title || "").trim().toLowerCase() === String(currentSong.title || "").trim().toLowerCase();
    const card = document.createElement("div");
    card.className = "swap-item-card";
    const audioBadge = alt.audioFile ? " • 🎧 Áudio" : " • 🎹 Sem MP3";
    card.innerHTML = `
      <div class="swap-item-info">
        <h4>${alt.title}${isCurrent ? " ✅" : ""}</h4>
        <p>${alt.author} • Tom: ${alt.tone} • ${alt.folhetoLabel}${audioBadge}</p>
      </div>
      <button class="btn-select-swap">${isCurrent ? "Em uso" : "Escolher"}</button>
    `;

    card.addEventListener("click", () => {
      const swapData = {
        title: alt.title,
        author: alt.author,
        rhythm: alt.rhythm || currentSong.rhythm || "",
        tone: alt.tone,
        audioFile: alt.audioFile !== undefined ? alt.audioFile : "",
        folhetoLabel: `${alt.folhetoLabel} (Personalizado)`,
        cifra: alt.cifra
      };
      const updatedSong = {
        ...currentSong,
        ...swapData,
        factoryCifra: alt.cifra,
        isSwapped: true
      };
      applySongSwapAndRefresh(updatedSong, `✅ "${alt.title}" definido para ${currentSong.moment}!`, swapData);
    });

    dom.swapOptionsContainer.appendChild(card);
  });

  dom.swapModal.classList.remove("hidden");
}

// ========================================================
// FUNÇÕES AUXILIARES DE TRANSPOSIÇÃO & CIFRAS (PADRÃO HTML REVISADO)
// ========================================================
function getScaleForRoot(rootKey) {
  if (!rootKey) return SCALE_SHARP;
  const cleanKey = rootKey.trim();
  if (FLAT_KEYS.includes(cleanKey) || cleanKey.includes("b")) {
    return SCALE_FLAT;
  }
  return SCALE_SHARP;
}

function transposeChord(rootNote, semitones, preferScale = null) {
  if (!rootNote || semitones === 0) return rootNote;
  const match = rootNote.trim().match(/^([A-G][#b]?)(.*)$/);
  if (!match) return rootNote;

  const originalRoot = match[1];
  const suffix = match[2];
  if (!(originalRoot in NOTE_MAP)) return rootNote;

  const currentIndex = NOTE_MAP[originalRoot];
  const newIndex = (currentIndex + semitones + 120) % 12;
  const scale = preferScale || ((semitones < 0 || FLAT_KEYS.includes(rootNote.trim()) || originalRoot.includes("b")) ? SCALE_FLAT : SCALE_SHARP);
  return scale[newIndex] + suffix;
}

function transposeChordString(chordString, semitones, preferScale = null) {
  if (!chordString || semitones === 0) return chordString;
  const parts = chordString.split("/");
  const mainChord = transposeChord(parts[0], semitones, preferScale);
  if (parts.length > 1) {
    const bassNote = transposeChord(parts[1], semitones, preferScale);
    return `${mainChord}/${bassNote}`;
  }
  return mainChord;
}

// Reconhecimento de acordes musicais (incluindo acordes alterados como Am7(b5), D7/F#, Bm/D, Edim, Gm6, Dsus4)
const CHORD_TOKEN_REGEX = /^[A-G][b#]?(?:(?:M|m|maj|min|dim|aug|sus[24]?|add\d+|º|°|\+|\d+)+)?(?:\([b#]?\d+(?:[,/][b#]?\d+)*\))?(?:\/[A-G][b#]?)?$/;
const CHORD_GLOBAL_REGEX = /(?<![A-Za-z0-9#b])([A-G][b#]?(?:(?:M|m|maj|min|dim|aug|sus[24]?|add\d+|º|°|\+|\d+)+)?(?:\([b#]?\d+(?:[,/][b#]?\d+)*\))?(?:\/[A-G][b#]?)?)(?![A-Za-z0-9#b])/g;

function isChordToken(token) {
  if (!token) return false;
  const cleaned = token.replace(/^[|,]+|[|,]+$/g, "");
  return CHORD_TOKEN_REGEX.test(cleaned);
}

function isInlineBracketChordLine(line) {
  const bracketMatches = line.match(/\[([^\]]+)\]/g);
  if (!bracketMatches) return false;
  return bracketMatches.some(b => CHORD_TOKEN_REGEX.test(b.slice(1, -1).trim()));
}

function isPureChordLine(line) {
  const trimmed = (line || "").trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("[") || /^Solo:/i.test(trimmed) || /^Todos:/i.test(trimmed) || /^\d+\./.test(trimmed)) {
    return false;
  }

  const tokens = trimmed.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return false;

  let chordCount = 0;
  let wordCount = 0;

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (/^(?:\||\/|\(?(\d+ª|\d+x|bis|R\.|D\.C\.|\*|\+)\)?)$/i.test(t)) {
      continue;
    }
    // Remove parênteses externos apenas se envolverem o acorde inteiro, ex: (G7)
    const unwrapped = (t.startsWith("(") && t.endsWith(")") && !t.slice(1, -1).includes("("))
      ? t.slice(1, -1)
      : t.replace(/[,;:]+$/g, "");

    if (isChordToken(unwrapped)) {
      chordCount++;
    } else {
      wordCount++;
    }
  }

  return chordCount > 0 && wordCount === 0;
}

// Formatação e transposição completa da cifra (fiel ao padrão HTML revisado)
function formatCifraDisplay(cifraText, transposition = 0, targetKey = "") {
  if (!cifraText) return "";
  const preferScale = getScaleForRoot(targetKey);

  return cifraText.split(/\r?\n/).map(line => {
    const trimmed = line.trim();
    if (!trimmed) return "";

    // 1. Acordes entre colchetes embutidos (formato legado): [G], [Am7], [D/F#]
    if (isInlineBracketChordLine(line)) {
      return line.replace(/\[([^\]]+)\]/g, (match, inner) => {
        if (CHORD_TOKEN_REGEX.test(inner.trim())) {
          const transChord = transposeChordString(inner.trim(), transposition, preferScale);
          return `<span class="cifra-chord">${transChord}</span>`;
        }
        return `<span class="cifra-section-tag">${match}</span>`;
      });
    }

    // 2. Tags de Seção Litúrgica: [Intro], [Refrão], [Refrão Final], [Estrofe 1], [Versículo], etc.
    if (trimmed.startsWith("[")) {
      const tagMatch = line.match(/^(\s*\[[^\]]+\])(.*)$/);
      if (tagMatch) {
        const tag = `<span class="cifra-section-tag">${tagMatch[1].trim()}</span>`;
        const rest = tagMatch[2];
        if (!rest.trim()) return tag;
        const restFormatted = rest.replace(CHORD_GLOBAL_REGEX, m => {
          const trans = transposeChordString(m, transposition, preferScale);
          return `<span class="cifra-chord">${trans}</span>`;
        });
        return tag + restFormatted;
      }
    }

    // 3. Linha de acordes tradicionais acima da letra (incluindo Am7(b5), D7/F#, Bm/D, Gm6, etc.)
    if (isPureChordLine(line)) {
      return line.replace(CHORD_GLOBAL_REGEX, m => {
        const trans = transposeChordString(m, transposition, preferScale);
        return `<span class="cifra-chord">${trans}</span>`;
      });
    }

    return line;
  }).join("\n");
}

// ========================================================
// ✏️ MOTOR DE EDIÇÃO INTERATIVA DE LETRAS E CIFRAS (PADRÃO HTML REVISADO)
// Modos: 🎯 Mover Cifras (Arraste/Setas/Toque na Sílaba) e 📝 Editar Letra e Cifra
// ========================================================
let stageEditorState = {
  active: false,
  songId: null,
  mode: "visual", // "visual" | "text"
  lines: [],
  baseDisplayedSemitones: 0,
  baseShapeKey: "C",
  selectedLine: null,
  selectedIdx: null,
  dialogMode: null, // null | "rename" | "add"
  dialogLine: null,
  confirmRestore: false
};

let stagePointerDrag = null;

function getCustomCifrasStorageKey(dateKey = appState.activeDateKey) {
  return `liturgia_custom_cifras_${dateKey || "2026-12-23"}`;
}

function getCustomCifrasMap(dateKey = appState.activeDateKey) {
  try {
    const raw = localStorage.getItem(getCustomCifrasStorageKey(dateKey));
    return raw ? (JSON.parse(raw) || {}) : {};
  } catch (e) {
    return {};
  }
}

function saveCustomCifrasMap(map, dateKey = appState.activeDateKey) {
  try {
    localStorage.setItem(getCustomCifrasStorageKey(dateKey), JSON.stringify(map || {}));
  } catch (e) {}
}

function isStageSongCustomized(song) {
  if (!song) return false;
  if (song.factoryCifra && song.cifra !== song.factoryCifra) return true;
  const map = getCustomCifrasMap(appState.activeDateKey);
  return Boolean(map[song.id] && (!song.factoryCifra || map[song.id] !== song.factoryCifra));
}

function escapeEditorHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function parseChordLineTokens(line) {
  const tokens = [];
  const re = /\S+/g;
  let m;
  while ((m = re.exec(line || "")) !== null) {
    tokens.push({
      col: m.index,
      text: m[0]
    });
  }
  return tokens;
}

function serializeChordLineTokens(tokens) {
  if (!tokens || tokens.length === 0) return "";
  let out = "";
  for (let i = 0; i < tokens.length; i++) {
    const minCol = (i === 0) ? 0 : (out.length + 1);
    const targetCol = Math.max(minCol, tokens[i].col);
    if (targetCol > out.length) {
      out += " ".repeat(targetCol - out.length);
    }
    out += tokens[i].text;
  }
  return out;
}

function transposeChordTokenSafely(rawToken, semitones, preferScale) {
  if (!rawToken || semitones === 0) return rawToken;
  return String(rawToken).replace(CHORD_GLOBAL_REGEX, m => transposeChordString(m, semitones, preferScale));
}

function transposeLineTokens(line, semitones, preferScale) {
  if (!isPureChordLine(line) || semitones === 0) return line;
  const tokens = parseChordLineTokens(line);
  const transposed = tokens.map(tok => ({
    col: tok.col,
    text: transposeChordTokenSafely(tok.text, semitones, preferScale)
  }));
  return serializeChordLineTokens(transposed);
}

function transposeFullCifraText(text, semitones, preferScale) {
  if (!text || semitones === 0) return text;
  return text.split(/\r?\n/).map(line => {
    const trimmed = line.trim();
    if (!trimmed) return "";
    if (trimmed.startsWith("[")) {
      const tagMatch = line.match(/^(\s*\[[^\]]+\])(.*)$/);
      if (tagMatch && tagMatch[2].trim()) {
        return tagMatch[1] + tagMatch[2].replace(CHORD_GLOBAL_REGEX, m => transposeChordString(m, semitones, preferScale));
      }
      return line;
    }
    if (isPureChordLine(line)) {
      return transposeLineTokens(line, semitones, preferScale);
    }
    return line;
  }).join("\n");
}

function toggleStageSongEditor() {
  const song = appState.activeMissa[appState.currentStageIndex];
  if (!song) return;

  if (stageEditorState.active && stageEditorState.songId === song.id) {
    closeStageSongEditor();
    return;
  }

  stopAutoScroll();

  const transposition = appState.stageTranspositions[song.id] || 0;
  const capo = appState.stageCapos[song.id] || 0;
  const displayedSemitones = transposition - capo;
  const soundingKey = transposeChord(song.tone, transposition);
  const shapeKey = capo > 0 ? transposeChord(soundingKey, -capo) : soundingKey;
  const displayedText = transposeFullCifraText(song.cifra, displayedSemitones, getScaleForRoot(shapeKey));

  stageEditorState = {
    active: true,
    songId: song.id,
    mode: "visual",
    lines: displayedText.split(/\r?\n/),
    baseDisplayedSemitones: displayedSemitones,
    baseShapeKey: shapeKey,
    selectedLine: null,
    selectedIdx: null,
    dialogMode: null,
    dialogLine: null,
    confirmRestore: false
  };

  if (dom.btnToggleChordEditor) {
    dom.btnToggleChordEditor.classList.add("editing-active");
    dom.btnToggleChordEditor.innerHTML = `<span>✏️ Editando...</span>`;
  }

  renderStageEditor();
  showToast("✏️ Modo de edição ativado! Arraste ou toque nos acordes.");
}

function closeStageSongEditor() {
  try {
    if (typeof stageEditorState === "undefined" || !stageEditorState) return;
  } catch (e) {
    return;
  }
  const wasActive = stageEditorState && stageEditorState.active;
  stageEditorState.active = false;
  stageEditorState.songId = null;
  stageEditorState.dialogMode = null;

  if (dom.stageEditorPanel) {
    dom.stageEditorPanel.classList.add("hidden");
    dom.stageEditorPanel.innerHTML = "";
  }
  if (dom.stageEditorBody) {
    dom.stageEditorBody.classList.add("hidden");
    dom.stageEditorBody.innerHTML = "";
  }
  if (dom.stageCifraPre) {
    dom.stageCifraPre.classList.remove("hidden");
  }
  if (dom.btnToggleChordEditor) {
    dom.btnToggleChordEditor.classList.remove("editing-active");
    dom.btnToggleChordEditor.innerHTML = `<span>✏️ Editar Cifra</span>`;
  }

  if (wasActive && appState.activeMissa && appState.activeMissa[appState.currentStageIndex]) {
    renderCurrentStageSong();
  }
}

function switchStageEditorMode(mode) {
  if (!stageEditorState.active || stageEditorState.mode === mode) return;
  if (stageEditorState.mode === "text") {
    const ta = document.getElementById("stageEditorTextarea");
    if (ta) {
      stageEditorState.lines = ta.value.split(/\r?\n/);
    }
  }
  stageEditorState.mode = mode;
  stageEditorState.selectedLine = null;
  stageEditorState.selectedIdx = null;
  stageEditorState.dialogMode = null;
  renderStageEditor();
}

function renderStageEditor() {
  const song = appState.activeMissa[appState.currentStageIndex];
  if (!song || !dom.stageEditorPanel || !dom.stageEditorBody) return;

  dom.stageEditorPanel.classList.remove("hidden");
  dom.stageEditorPanel.innerHTML = buildStageEditorToolbarHtml(song);

  if (dom.stageCifraPre) dom.stageCifraPre.classList.add("hidden");
  dom.stageEditorBody.classList.remove("hidden");

  if (stageEditorState.mode === "visual") {
    dom.stageEditorBody.innerHTML = buildStageVisualEditorSurfaceHtml();
  } else {
    const joined = stageEditorState.lines.join("\n");
    dom.stageEditorBody.innerHTML =
      `<textarea class="cifra-editor-textarea" id="stageEditorTextarea" spellcheck="false" style="font-size:${appState.stageFontSize}px;">${escapeEditorHtml(joined)}</textarea>` +
      `<div class="editor-hint-footer">💡 Dica: Use espaços para posicionar os acordes exatamente sobre as sílabas. Você pode alternar de volta para "🎯 Mover Cifras" a qualquer momento!</div>`;
  }
}

function buildStageEditorToolbarHtml(song) {
  const isVisual = (stageEditorState.mode === "visual");
  let selectedToken = null;
  if (isVisual && stageEditorState.selectedLine !== null && stageEditorState.selectedIdx !== null) {
    const lineStr = stageEditorState.lines[stageEditorState.selectedLine] || "";
    const toks = parseChordLineTokens(lineStr);
    if (toks[stageEditorState.selectedIdx]) {
      selectedToken = toks[stageEditorState.selectedIdx];
    }
  }

  const hasSel = Boolean(selectedToken);
  const disAttr = hasSel ? "" : "disabled";
  const customized = isStageSongCustomized(song);

  let dialogHtml = "";
  if (stageEditorState.dialogMode === "rename" && hasSel) {
    dialogHtml =
      `<span class="inline-chord-Dialog">` +
        `<input type="text" id="stageInlineChordInput" class="inline-chord-input" value="${escapeEditorHtml(selectedToken.text)}" placeholder="Ex: B7" onkeydown="onStageInlineChordKey(event)" />` +
        `<button type="button" class="btn-nudge" onclick="confirmStageInlineChordDialog()">OK</button>` +
        `<button type="button" class="btn-nudge" onclick="cancelStageInlineChordDialog()">✖</button>` +
      `</span>`;
  } else if (stageEditorState.dialogMode === "add") {
    dialogHtml =
      `<span class="inline-chord-Dialog">` +
        `<input type="text" id="stageInlineChordInput" class="inline-chord-input" value="" placeholder="Novo (ex: G7)" onkeydown="onStageInlineChordKey(event)" />` +
        `<button type="button" class="btn-nudge" onclick="confirmStageInlineChordDialog()">Inserir</button>` +
        `<button type="button" class="btn-nudge" onclick="cancelStageInlineChordDialog()">✖</button>` +
      `</span>`;
  }

  const moverRowHtml = isVisual ? (
    `<div class="editor-mover-bar">` +
      `<div class="mover-status" id="stageMoverStatus">` +
        (hasSel
          ? (`Acorde selecionado: <span class="selected-chord-pill">${escapeEditorHtml(selectedToken.text)}</span> <span style="opacity:0.85;">(Coluna ${selectedToken.col + 1} • ou toque na sílaba abaixo!)</span>`)
          : `👆 <span>Arraste qualquer acorde para os lados, ou toque nele para usar as setas:</span>`) +
      `</div>` +
      `<div class="mover-controls">` +
        dialogHtml +
        `<button type="button" class="btn-nudge" ${disAttr} onclick="nudgeStageSelectedChord(-3)" title="Mover 3 espaços p/ esquerda">⏪ -3</button>` +
        `<button type="button" class="btn-nudge" ${disAttr} onclick="nudgeStageSelectedChord(-1)" title="Mover 1 espaço p/ esquerda (Seta ←)">◀ -1</button>` +
        `<button type="button" class="btn-nudge" ${disAttr} onclick="nudgeStageSelectedChord(1)" title="Mover 1 espaço p/ direita (Seta →)">+1 ▶</button>` +
        `<button type="button" class="btn-nudge" ${disAttr} onclick="nudgeStageSelectedChord(3)" title="Mover 3 espaços p/ direita">+3 ⏩</button>` +
        `<button type="button" class="btn-nudge" ${disAttr} onclick="openStageRenameChordDialog()" title="Trocar nota/acorde">✏️ Trocar</button>` +
        `<button type="button" class="btn-nudge btn-nudge-danger" ${disAttr} onclick="deleteStageSelectedChord()" title="Remover este acorde">🗑️</button>` +
      `</div>` +
    `</div>`
  ) : "";

  const restoreBtnHtml = customized ? (
    stageEditorState.confirmRestore
      ? `<button type="button" class="btn-editor-restore" onclick="restoreFactoryStageSong()">⚠️ Confirmar Original?</button>`
      : `<button type="button" class="btn-editor-restore" onclick="askRestoreFactoryStageSong()" title="Voltar cifra original da partitura">↩️ Restaurar Original</button>`
  ) : "";

  return `<div class="editor-top-row">` +
      `<div class="editor-mode-tabs">` +
        `<button type="button" class="editor-mode-btn ${isVisual ? "active" : ""}" onclick="switchStageEditorMode('visual')">🎯 Mover Cifras</button>` +
        `<button type="button" class="editor-mode-btn ${!isVisual ? "active" : ""}" onclick="switchStageEditorMode('text')">📝 Editar Letra e Cifra</button>` +
      `</div>` +
      `<div class="editor-actions-group">` +
        `<button type="button" class="btn-editor-save" onclick="saveStageSongEdits()">✅ Salvar Ajustes</button>` +
        `<button type="button" class="btn-editor-secondary" onclick="copyStageSongCifra()" title="Copiar cifra ajustada">📋 Copiar</button>` +
        restoreBtnHtml +
        `<button type="button" class="btn-editor-secondary" onclick="closeStageSongEditor()">✖ Cancelar</button>` +
      `</div>` +
    `</div>` +
    moverRowHtml;
}

function buildStageChordLineInnerHtml(lineIdx, lineStr) {
  const tokens = parseChordLineTokens(lineStr);
  let html = "";
  let cursor = 0;
  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (tok.col > cursor) {
      html += " ".repeat(tok.col - cursor);
    }
    const isSel = (stageEditorState.selectedLine === lineIdx && stageEditorState.selectedIdx === i);
    html += `<span class="editable-chord${isSel ? " selected" : ""}" data-line="${lineIdx}" data-idx="${i}">${escapeEditorHtml(tok.text)}</span>`;
    cursor = tok.col + tok.text.length;
  }
  html += `<button type="button" class="ve-add-chord-btn" onclick="openStageAddChordDialog(${lineIdx})" title="Adicionar acorde nesta linha">+ acorde</button>`;
  return html;
}

function buildStageVisualEditorSurfaceHtml() {
  const lines = stageEditorState.lines;
  let rowsHtml = "";

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    if (trimmed.startsWith("[")) {
      rowsHtml += `<div class="ve-line"><span class="cifra-section-tag">${escapeEditorHtml(line)}</span></div>`;
    } else if (isPureChordLine(line)) {
      rowsHtml += `<div class="ve-line ve-chord-line" id="stage-ve-line-${i}" data-line="${i}">${buildStageChordLineInnerHtml(i, line)}</div>`;
    } else {
      const prevIsChord = (i > 0 && isPureChordLine(lines[i - 1]));
      if (prevIsChord && trimmed.length > 0) {
        rowsHtml += `<div class="ve-line ve-lyric-clickable" data-lyric-line="${i}" onclick="onStageLyricLineTap(event, ${i})" title="Com um acorde selecionado acima, toque na sílaba desejada para alinhá-lo aqui">${escapeEditorHtml(line)}</div>`;
      } else if (!prevIsChord && trimmed.length > 0) {
        rowsHtml += `<div class="ve-line">${escapeEditorHtml(line)}<button type="button" class="ve-add-chord-btn" onclick="insertStageNewChordLineAbove(${i})" title="Criar linha de cifras acima desta frase">+ cifra acima</button></div>`;
      } else {
        rowsHtml += `<div class="ve-line">${escapeEditorHtml(line)}</div>`;
      }
    }
  }

  return `<div class="visual-cifra-wrap" id="stageVisualWrap" style="font-size:${appState.stageFontSize}px;">` +
    `<span class="char-ruler" id="stageCharRuler">MMMMMMMMMM</span>` +
    rowsHtml +
    `</div>`;
}

function measureStageCharWidth() {
  const ruler = document.getElementById("stageCharRuler");
  if (!ruler) return 9.6;
  const w = ruler.getBoundingClientRect().width / 10;
  return w > 2 ? w : 9.6;
}

function moveTokenInList(tokens, idx, targetCol) {
  if (!tokens[idx]) return;
  const minAllowed = (idx === 0) ? 0 : (tokens[idx - 1].col + tokens[idx - 1].text.length + 1);
  const clamped = Math.max(minAllowed, Math.min(160, targetCol));
  tokens[idx].col = clamped;
  for (let j = idx + 1; j < tokens.length; j++) {
    const reqMin = tokens[j - 1].col + tokens[j - 1].text.length + 1;
    if (tokens[j].col < reqMin) {
      tokens[j].col = reqMin;
    }
  }
}

function refreshStageSingleChordLineAndToolbar(lineIdx) {
  if (!stageEditorState.active) return;
  const lineEl = document.getElementById(`stage-ve-line-${lineIdx}`);
  if (lineEl) {
    lineEl.innerHTML = buildStageChordLineInnerHtml(lineIdx, stageEditorState.lines[lineIdx]);
  }
  const song = appState.activeMissa[appState.currentStageIndex];
  if (dom.stageEditorPanel && song) {
    dom.stageEditorPanel.innerHTML = buildStageEditorToolbarHtml(song);
    if (stageEditorState.dialogMode) {
      const inp = document.getElementById("stageInlineChordInput");
      if (inp) { inp.focus(); inp.select(); }
    }
  }
}

function nudgeStageSelectedChord(delta) {
  if (!stageEditorState.active || stageEditorState.mode !== "visual") return;
  const lIdx = stageEditorState.selectedLine;
  const tIdx = stageEditorState.selectedIdx;
  if (lIdx === null || tIdx === null) return;

  const tokens = parseChordLineTokens(stageEditorState.lines[lIdx] || "");
  if (!tokens[tIdx]) return;

  moveTokenInList(tokens, tIdx, tokens[tIdx].col + delta);
  stageEditorState.lines[lIdx] = serializeChordLineTokens(tokens);
  refreshStageSingleChordLineAndToolbar(lIdx);
}

function onStageLyricLineTap(event, lyricLineIdx) {
  if (!stageEditorState.active || stageEditorState.mode !== "visual") return;
  const chordLineIdx = lyricLineIdx - 1;
  if (stageEditorState.selectedLine !== chordLineIdx || stageEditorState.selectedIdx === null) return;

  const lineEl = event.currentTarget;
  const rect = lineEl.getBoundingClientRect();
  const charW = measureStageCharWidth();
  const targetCol = Math.max(0, Math.floor((event.clientX - rect.left) / charW));

  const tokens = parseChordLineTokens(stageEditorState.lines[chordLineIdx] || "");
  if (!tokens[stageEditorState.selectedIdx]) return;

  moveTokenInList(tokens, stageEditorState.selectedIdx, targetCol);
  stageEditorState.lines[chordLineIdx] = serializeChordLineTokens(tokens);
  refreshStageSingleChordLineAndToolbar(chordLineIdx);
}

function openStageRenameChordDialog() {
  if (stageEditorState.selectedLine === null || stageEditorState.selectedIdx === null) return;
  stageEditorState.dialogMode = "rename";
  stageEditorState.dialogLine = stageEditorState.selectedLine;
  refreshStageSingleChordLineAndToolbar(stageEditorState.selectedLine);
}

function openStageAddChordDialog(lineIdx) {
  stageEditorState.dialogMode = "add";
  stageEditorState.dialogLine = lineIdx;
  const song = appState.activeMissa[appState.currentStageIndex];
  if (dom.stageEditorPanel && song) {
    dom.stageEditorPanel.innerHTML = buildStageEditorToolbarHtml(song);
    const inp = document.getElementById("stageInlineChordInput");
    if (inp) inp.focus();
  }
}

function insertStageNewChordLineAbove(lyricLineIdx) {
  if (!stageEditorState.active) return;
  const song = appState.activeMissa[appState.currentStageIndex];
  const defaultChord = stageEditorState.baseShapeKey || (song ? song.tone : "C");
  stageEditorState.lines.splice(lyricLineIdx, 0, defaultChord);
  stageEditorState.selectedLine = lyricLineIdx;
  stageEditorState.selectedIdx = 0;
  stageEditorState.dialogMode = "rename";
  stageEditorState.dialogLine = lyricLineIdx;
  renderStageEditor();
  const inp = document.getElementById("stageInlineChordInput");
  if (inp) { inp.focus(); inp.select(); }
}

function cancelStageInlineChordDialog() {
  stageEditorState.dialogMode = null;
  stageEditorState.dialogLine = null;
  const song = appState.activeMissa[appState.currentStageIndex];
  if (dom.stageEditorPanel && song) {
    dom.stageEditorPanel.innerHTML = buildStageEditorToolbarHtml(song);
  }
}

function onStageInlineChordKey(e) {
  if (e.key === "Enter") {
    e.preventDefault();
    confirmStageInlineChordDialog();
  } else if (e.key === "Escape") {
    e.preventDefault();
    cancelStageInlineChordDialog();
  }
}

function confirmStageInlineChordDialog() {
  const inp = document.getElementById("stageInlineChordInput");
  const val = inp ? inp.value.trim() : "";
  if (!val) {
    cancelStageInlineChordDialog();
    return;
  }
  if (stageEditorState.dialogMode === "rename") {
    const lIdx = stageEditorState.selectedLine;
    const tIdx = stageEditorState.selectedIdx;
    const tokens = parseChordLineTokens(stageEditorState.lines[lIdx] || "");
    if (tokens[tIdx]) {
      tokens[tIdx].text = val;
      for (let j = tIdx + 1; j < tokens.length; j++) {
        const reqMin = tokens[j - 1].col + tokens[j - 1].text.length + 1;
        if (tokens[j].col < reqMin) tokens[j].col = reqMin;
      }
      stageEditorState.lines[lIdx] = serializeChordLineTokens(tokens);
    }
    stageEditorState.dialogMode = null;
    renderStageEditor();
  } else if (stageEditorState.dialogMode === "add") {
    const lIdx = stageEditorState.dialogLine;
    const tokens = parseChordLineTokens(stageEditorState.lines[lIdx] || "");
    const newCol = tokens.length > 0 ? (tokens[tokens.length - 1].col + tokens[tokens.length - 1].text.length + 4) : 0;
    tokens.push({ col: newCol, text: val });
    stageEditorState.lines[lIdx] = serializeChordLineTokens(tokens);
    stageEditorState.selectedLine = lIdx;
    stageEditorState.selectedIdx = tokens.length - 1;
    stageEditorState.dialogMode = null;
    renderStageEditor();
  }
}

function deleteStageSelectedChord() {
  if (stageEditorState.selectedLine === null || stageEditorState.selectedIdx === null) return;
  const lIdx = stageEditorState.selectedLine;
  const tIdx = stageEditorState.selectedIdx;
  const tokens = parseChordLineTokens(stageEditorState.lines[lIdx] || "");
  if (!tokens[tIdx]) return;

  tokens.splice(tIdx, 1);
  if (tokens.length === 0) {
    stageEditorState.lines.splice(lIdx, 1);
    stageEditorState.selectedLine = null;
    stageEditorState.selectedIdx = null;
  } else {
    stageEditorState.lines[lIdx] = serializeChordLineTokens(tokens);
    stageEditorState.selectedIdx = Math.min(tIdx, tokens.length - 1);
  }
  stageEditorState.dialogMode = null;
  renderStageEditor();
}

function saveStageSongEdits() {
  const song = appState.activeMissa[appState.currentStageIndex];
  if (!song) return;

  let editedDisplayedText = "";
  if (stageEditorState.mode === "text") {
    const ta = document.getElementById("stageEditorTextarea");
    editedDisplayedText = ta ? ta.value : stageEditorState.lines.join("\n");
  } else {
    editedDisplayedText = stageEditorState.lines.join("\n");
  }

  const origScale = getScaleForRoot(song.tone);
  const normalizedText = transposeFullCifraText(editedDisplayedText, -stageEditorState.baseDisplayedSemitones, origScale);

  if (!song.factoryCifra) {
    song.factoryCifra = song.cifra;
  }
  song.cifra = normalizedText;

  const customMap = getCustomCifrasMap(appState.activeDateKey);
  if (normalizedText === song.factoryCifra) {
    delete customMap[song.id];
  } else {
    customMap[song.id] = normalizedText;
  }
  saveCustomCifrasMap(customMap, appState.activeDateKey);

  closeStageSongEditor();
  renderCurrentStageSong();
  renderHomeSongs();
  showToast("✅ Ajustes de letra e cifra salvos neste dispositivo!");
}

function askRestoreFactoryStageSong() {
  stageEditorState.confirmRestore = true;
  const song = appState.activeMissa[appState.currentStageIndex];
  if (dom.stageEditorPanel && song) {
    dom.stageEditorPanel.innerHTML = buildStageEditorToolbarHtml(song);
  }
  setTimeout(() => {
    if (stageEditorState.active && stageEditorState.confirmRestore) {
      stageEditorState.confirmRestore = false;
      const curSong = appState.activeMissa[appState.currentStageIndex];
      if (dom.stageEditorPanel && curSong) {
        dom.stageEditorPanel.innerHTML = buildStageEditorToolbarHtml(curSong);
      }
    }
  }, 4000);
}

function restoreFactoryStageSong() {
  const song = appState.activeMissa[appState.currentStageIndex];
  if (!song || !song.factoryCifra) return;
  song.cifra = song.factoryCifra;

  const customMap = getCustomCifrasMap(appState.activeDateKey);
  delete customMap[song.id];
  saveCustomCifrasMap(customMap, appState.activeDateKey);

  closeStageSongEditor();
  renderCurrentStageSong();
  renderHomeSongs();
  showToast("↩️ Cifra original restaurada!");
}

function copyStageSongCifra() {
  const song = appState.activeMissa[appState.currentStageIndex];
  if (!song) return;

  let textToCopy = "";
  if (stageEditorState.active && stageEditorState.songId === song.id) {
    if (stageEditorState.mode === "text") {
      const ta = document.getElementById("stageEditorTextarea");
      textToCopy = ta ? ta.value : stageEditorState.lines.join("\n");
    } else {
      textToCopy = stageEditorState.lines.join("\n");
    }
  } else {
    textToCopy = song.cifra;
  }

  const header = `${song.step}. ${song.title} (Tom: ${stageEditorState.baseShapeKey || song.tone})\n\n`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(header + textToCopy).then(() => {
      showToast("📋 Cifra copiada para a área de transferência!");
    }).catch(() => {
      showToast("⚠️ Não foi possível copiar automaticamente.");
    });
  }
}

// Eventos Globais de Arraste (Pointer) e Setas do Teclado para o Editor Visual de Cifras
document.addEventListener("pointerdown", (e) => {
  if (!stageEditorState.active || stageEditorState.mode !== "visual") return;
  const chordEl = e.target.closest(".editable-chord");
  if (!chordEl) return;

  e.preventDefault();
  const lIdx = parseInt(chordEl.getAttribute("data-line"), 10);
  const tIdx = parseInt(chordEl.getAttribute("data-idx"), 10);
  if (isNaN(lIdx) || isNaN(tIdx)) return;

  stageEditorState.selectedLine = lIdx;
  stageEditorState.selectedIdx = tIdx;
  stageEditorState.dialogMode = null;

  const origTokens = parseChordLineTokens(stageEditorState.lines[lIdx] || "");
  const charW = measureStageCharWidth();

  stagePointerDrag = {
    pointerId: e.pointerId,
    startX: e.clientX,
    lineIdx: lIdx,
    tokIdx: tIdx,
    charW: charW,
    origCols: origTokens.map(t => t.col),
    lastDelta: 0
  };

  try { chordEl.setPointerCapture(e.pointerId); } catch (err) {}
  refreshStageSingleChordLineAndToolbar(lIdx);
});

document.addEventListener("pointermove", (e) => {
  if (!stagePointerDrag || e.pointerId !== stagePointerDrag.pointerId) return;
  const deltaCols = Math.round((e.clientX - stagePointerDrag.startX) / stagePointerDrag.charW);
  if (deltaCols === stagePointerDrag.lastDelta) return;
  stagePointerDrag.lastDelta = deltaCols;

  const lIdx = stagePointerDrag.lineIdx;
  const tIdx = stagePointerDrag.tokIdx;
  const tokens = parseChordLineTokens(stageEditorState.lines[lIdx] || "");
  if (!tokens[tIdx]) return;

  for (let i = 0; i < tokens.length; i++) {
    if (stagePointerDrag.origCols[i] !== undefined) {
      tokens[i].col = stagePointerDrag.origCols[i];
    }
  }
  moveTokenInList(tokens, tIdx, stagePointerDrag.origCols[tIdx] + deltaCols);
  stageEditorState.lines[lIdx] = serializeChordLineTokens(tokens);

  const lineEl = document.getElementById(`stage-ve-line-${lIdx}`);
  if (lineEl) {
    lineEl.innerHTML = buildStageChordLineInnerHtml(lIdx, stageEditorState.lines[lIdx]);
  }
  const statusEl = document.getElementById("stageMoverStatus");
  if (statusEl && tokens[tIdx]) {
    statusEl.innerHTML = `Movendo: <span class="selected-chord-pill">${escapeEditorHtml(tokens[tIdx].text)}</span> <span style="opacity:0.85;">(Coluna ${tokens[tIdx].col + 1})</span>`;
  }
});

function endStageChordPointerDrag(e) {
  if (!stagePointerDrag || (e && e.pointerId !== stagePointerDrag.pointerId)) return;
  const lIdx = stagePointerDrag.lineIdx;
  stagePointerDrag = null;
  refreshStageSingleChordLineAndToolbar(lIdx);
}
document.addEventListener("pointerup", endStageChordPointerDrag);
document.addEventListener("pointercancel", endStageChordPointerDrag);

document.addEventListener("keydown", (e) => {
  if (!stageEditorState.active || stageEditorState.mode !== "visual") return;
  const activeTag = document.activeElement ? document.activeElement.tagName : "";
  if (activeTag === "INPUT" || activeTag === "TEXTAREA") return;
  if (stageEditorState.selectedLine === null || stageEditorState.selectedIdx === null) return;

  if (e.key === "ArrowLeft") {
    e.preventDefault();
    nudgeStageSelectedChord(e.shiftKey ? -3 : -1);
  } else if (e.key === "ArrowRight") {
    e.preventDefault();
    nudgeStageSelectedChord(e.shiftKey ? 3 : 1);
  } else if (e.key === "Delete" || e.key === "Backspace") {
    e.preventDefault();
    deleteStageSelectedChord();
  }
});

// ========================================================
// EXPORTAÇÃO COMPLETA DO ROTEIRO EM PDF / IMPRESSÃO
// Inclui os tons transpostos e capotraste salvos pelo músico
// ========================================================
function exportMassRepertoireToPdf() {
  if (stageEditorState && stageEditorState.active) {
    closeStageSongEditor();
  }
  if (!appState.activeMissa || appState.activeMissa.length === 0) {
    alert("Nenhuma missa selecionada para exportar.");
    return;
  }

  const catalog = getActiveCatalog();
  const currentMass = catalog[appState.activeDateKey] || {
    title: "Missa Litúrgica",
    dateFormatted: "Data não definida",
    salmo: "Salmo Responsorial",
    cor: "Verde Litúrgico",
    bannerTheme: "green"
  };

  const pdfThemeColors = {
    gold: "#92600a",
    purple: "#4a148c",
    rose: "#880e4f",
    mariano: "#103366",
    green: "#1b5e20"
  };
  const pdfAccentColor = pdfThemeColors[currentMass.bannerTheme] || "#1b5e20";

  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("O navegador bloqueou a janela de impressão. Permita pop-ups para gerar o PDF.");
    return;
  }

  // Gera as páginas com as músicas na tonalidade configurada (hidratando também do localStorage)
  const songsHtml = appState.activeMissa.map((song, index) => {
    let transposition = appState.stageTranspositions[song.id];
    if (transposition === undefined) {
      const savedTone = localStorage.getItem(getToneStorageKey(song.id));
      transposition = (savedTone !== null) ? parseInt(savedTone, 10) : 0;
    }
    let capo = appState.stageCapos[song.id];
    if (capo === undefined) {
      const savedCapo = localStorage.getItem(getCapoStorageKey(song.id));
      capo = (savedCapo !== null) ? parseInt(savedCapo, 10) : 0;
    }
    const fingeringTransposition = transposition - capo;
    const effectiveRealTone = transposeChord(song.tone, transposition);
    const fingeringTone = capo > 0 ? transposeChord(effectiveRealTone, -capo) : effectiveRealTone;

    let toneInfoText = `Tom: ${effectiveRealTone}`;
    if (capo > 0) {
      toneInfoText += ` (Capo ${capo}ª casa • Forma de ${fingeringTone})`;
    }
    if (transposition !== 0) {
      toneInfoText += ` • Original: ${song.tone}`;
    }

    const formattedCifra = formatCifraDisplay(song.cifra, fingeringTransposition, fingeringTone);
    const rhythmPart = song.rhythm ? `<span>• Ritmo: ${song.rhythm}</span>` : "";

    return `
      <section class="pdf-song-block">
        <div class="pdf-song-header">
          <div class="pdf-moment-badge">${index + 1}. ${song.moment}</div>
          <h2 class="pdf-song-title">${song.title}</h2>
          <div class="pdf-song-meta">
            <span class="pdf-tone-badge"><strong>${toneInfoText}</strong></span>
            <span>${song.author || "Comunidade"}</span>
            ${rhythmPart}
            <span>• ${song.folhetoLabel || "Igreja em Oração"}</span>
          </div>
        </div>
        <pre class="pdf-cifra-content">${formattedCifra}</pre>
      </section>
    `;
  }).join("");

  const fullPrintHtml = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Roteiro Litúrgico - ${currentMass.title}</title>
  <style>
    @page {
      size: A4;
      margin: 15mm 15mm 18mm 15mm;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
      color: #1a1a1a;
      background: #ffffff;
      line-height: 1.4;
      padding: 10px;
    }
    .pdf-cover-header {
      border-bottom: 3px double ${pdfAccentColor};
      padding-bottom: 12px;
      margin-bottom: 20px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }
    .pdf-parish-title {
      font-size: 11pt;
      font-weight: 700;
      color: ${pdfAccentColor};
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .pdf-mass-title {
      font-size: 18pt;
      font-weight: 800;
      color: #111827;
      margin: 3px 0;
    }
    .pdf-mass-subtitle {
      font-size: 10.5pt;
      color: #4b5563;
    }
    .pdf-mass-salmo {
      font-size: 9.5pt;
      font-style: italic;
      color: #374151;
      margin-top: 4px;
    }
    .pdf-meta-right {
      text-align: right;
      font-size: 8.5pt;
      color: #6b7280;
    }
    .pdf-song-block {
      page-break-inside: avoid;
      margin-bottom: 26px;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      padding: 14px 16px;
      background: #fafafa;
    }
    .pdf-song-header {
      border-bottom: 1px solid #e5e7eb;
      padding-bottom: 8px;
      margin-bottom: 10px;
    }
    .pdf-moment-badge {
      display: inline-block;
      font-size: 8.5pt;
      font-weight: 800;
      text-transform: uppercase;
      color: ${pdfAccentColor};
      letter-spacing: 0.5px;
    }
    .pdf-song-title {
      font-size: 13.5pt;
      font-weight: 800;
      color: #111827;
      margin: 2px 0 4px;
    }
    .pdf-song-meta {
      font-size: 9pt;
      color: #4b5563;
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    .pdf-tone-badge {
      color: #b45309;
      background: #fef3c7;
      padding: 2px 6px;
      border-radius: 4px;
    }
    .pdf-cifra-content {
      font-family: "JetBrains Mono", Consolas, "Courier New", monospace;
      font-size: 9.5pt;
      white-space: pre-wrap;
      word-break: break-word;
      line-height: 1.5;
      color: #1f2937;
    }
    .cifra-chord {
      color: #166534;
      font-weight: 700;
    }
    .cifra-section-tag {
      color: #b45309;
      font-weight: 700;
      display: inline-block;
      margin-top: 6px;
    }
    .pdf-print-footer {
      margin-top: 25px;
      text-align: center;
      font-size: 8.5pt;
      color: #9ca3af;
      border-top: 1px solid #e5e7eb;
      padding-top: 8px;
    }
    @media print {
      body {
        padding: 0;
      }
      .no-print {
        display: none !important;
      }
    }
  </style>
</head>
<body>
  <div class="pdf-cover-header">
    <div>
      <div class="pdf-parish-title">✝ Pastoral Litúrgica • Comunidade Virgem da Piedade</div>
      <h1 class="pdf-mass-title">${currentMass.title}</h1>
      <p class="pdf-mass-subtitle">${currentMass.dateFormatted} • ${currentMass.ano || "Ano B"} • ${currentMass.cor || ""}</p>
      <p class="pdf-mass-salmo">${currentMass.salmo || ""}</p>
    </div>
    <div class="pdf-meta-right">
      <span>Folheto: Igreja em Oração</span><br>
      <span>Gerado em: ${new Date().toLocaleDateString("pt-BR")}</span>
    </div>
  </div>

  <div class="pdf-songs-container">
    ${songsHtml}
  </div>

  <div class="pdf-print-footer">
    Músicas Litúrgicas • Roteiro oficial de apoio aos músicos e animadores da celebração.
  </div>

  <script>
    window.addEventListener("load", () => {
      setTimeout(() => {
        window.print();
      }, 500);
    });
  </script>
</body>
</html>`;

  printWindow.document.open();
  printWindow.document.write(fullPrintHtml);
  printWindow.document.close();
}

// ========================================================
// INSTALAÇÃO DO APP (PWA 1-CLIQUE + GUIA iOS / ANDROID)
// ========================================================
let deferredInstallPrompt = null;

function isRunningStandalone() {
  return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches)
    || window.navigator.standalone === true;
}

function updateInstallButtonsVisibility() {
  const hide = isRunningStandalone();
  if (dom.btnInstallAppMasses) dom.btnInstallAppMasses.classList.toggle("hidden", hide);
  if (dom.btnInstallAppHome) dom.btnInstallAppHome.classList.toggle("hidden", hide);
}

function closeInstallGuideModal() {
  if (dom.installGuideModal) dom.installGuideModal.classList.add("hidden");
}

function openInstallGuideModal() {
  if (!dom.installGuideModal) return;
  const ua = navigator.userAgent || "";
  const isIos = /iphone|ipad|ipod/i.test(ua);
  const isAndroid = /android/i.test(ua);

  let stepsHtml = "";
  if (isIos) {
    stepsHtml = `
      <div class="install-step-item"><strong>1.</strong> No <strong>Safari</strong>, toque no botão <strong>Compartilhar</strong> (ícone de quadrado com seta para cima) na barra inferior.</div>
      <div class="install-step-item"><strong>2.</strong> Role para baixo e toque em <strong>“Adicionar à Tela de Início”</strong>, depois confirme em <strong>Adicionar</strong>.</div>
    `;
  } else if (isAndroid) {
    stepsHtml = `
      <div class="install-step-item"><strong>1.</strong> No navegador (<strong>Chrome</strong> ou Edge), toque no menu <strong>⋮</strong> no canto superior direito.</div>
      <div class="install-step-item"><strong>2.</strong> Toque em <strong>“Instalar aplicativo”</strong> ou <strong>“Adicionar à tela inicial”</strong> para criar o atalho oficial.</div>
    `;
  } else {
    stepsHtml = `
      <div class="install-step-item"><strong>1.</strong> No <strong>Chrome</strong> ou <strong>Microsoft Edge</strong>, clique no ícone de <strong>Instalar App</strong> na barra de endereços (ou no menu <strong>⋮ / …</strong>).</div>
      <div class="install-step-item"><strong>2.</strong> Confirme em <strong>“Instalar”</strong> para abrir o Músicas Litúrgicas em janela própria na tela cheia.</div>
    `;
  }

  if (dom.installGuideSteps) dom.installGuideSteps.innerHTML = stepsHtml;
  dom.installGuideModal.classList.remove("hidden");
}

async function triggerPwaInstall() {
  if (deferredInstallPrompt) {
    try {
      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      updateInstallButtonsVisibility();
      if (choice && choice.outcome === "accepted") {
        showToast("📲 Instalando Músicas Litúrgicas na tela inicial...");
      }
      return;
    } catch (e) {
      deferredInstallPrompt = null;
    }
  }
  openInstallGuideModal();
}

function setupPwaInstallEvents() {
  updateInstallButtonsVisibility();

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    updateInstallButtonsVisibility();
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    updateInstallButtonsVisibility();
    closeInstallGuideModal();
    showToast("📲 Aplicativo instalado na tela inicial!");
  });

  if (dom.btnInstallAppMasses) {
    dom.btnInstallAppMasses.addEventListener("click", triggerPwaInstall);
  }
  if (dom.btnInstallAppHome) {
    dom.btnInstallAppHome.addEventListener("click", triggerPwaInstall);
  }
  if (dom.btnCloseInstallModal) {
    dom.btnCloseInstallModal.addEventListener("click", closeInstallGuideModal);
  }
  if (dom.btnConfirmInstallClose) {
    dom.btnConfirmInstallClose.addEventListener("click", closeInstallGuideModal);
  }
  if (dom.installGuideModal) {
    dom.installGuideModal.addEventListener("click", (e) => {
      if (e.target === dom.installGuideModal) closeInstallGuideModal();
    });
  }
}

// ========================================================
// REGISTRO DO SERVICE WORKER (PWA & CACHE OFFLINE SEGURO)
// ========================================================
if ("serviceWorker" in navigator) {
  const isLocalHost = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
  if (window.location.protocol === "https:" || isLocalHost) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
}
