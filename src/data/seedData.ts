import type {
  ChatPlate,
  ChatStat,
  DeepTalkAnswer,
  DeepTalkQuestion,
  FullArchiveData,
  LetterItem,
  PhotoItem,
  PlaceItem,
  SiteConfig,
  TimeCapsule,
  TimelineChapter,
  WishItem,
} from "../types/archive";

export const SITE_CONFIG: SiteConfig = {
  id: "main",
  couple_title: "Fathur & Maya",
  partner_one_name: "Fathur",
  partner_two_name: "Maya",
  partner_one_birthday: "12 April",
  partner_two_birthday: "30 Juni",
  origin_timestamp: "2026-06-02T18:55:00+07:00",
  hero_eyebrow: "Untuk Cayangggku · Sejak 02 Juni 2026 · 18:55 WIB",
  hero_epigraph:
    "“Bubbeiiii, empat ratus dua puluh enam kilometer tuh jauh banget tauuu… tapi entah kenapa, setiap kali acuu nyariin kamuu dan kamuu bales, rasanya kamuu dekat banget di sebelah acuu.”",
  counter_caption: "Sudah selama ini acuu nemenin kamuu, sayanggg",
  poem_title: "Empat Ratus Dua Puluh Enam Kilometer",
  poem_subtitle: "Untuk Maya Azahra · Dari Tuban",
  poem_stanzas: [
    [
      "Awalnya cuma dua kata manja di layar tanpa nama,",
      "aku dari Jatim yang baru delapan belas, penuh canda—",
      "dan kamuu, dua puluh, yang langsung bikin hati acuu luluh,",
      "sampai pengin cepet-cepet tahu namamu sebelum malam jadi jauh.",
    ],
    [
      "Lalu kita pindah ke ruang yang lebih dekat di dada,",
      "panggil “princesss zhra” sampai “bubie” di senja dua puluh lima.",
      "Tepat nol-nol di akhir Juni, acuu sengaja nggak tidur dulu,",
      "biar jadi orang pertama yang bisikin selamat ulang tahun ke-21 untukmu.",
    ],
    [
      "Di peta, Tasikmalaya dan Kawali cuma berjarak dua puluh dua kilometer,",
      "sedang acuu di Tuban, empat ratus dua puluh enam kilometer kangen terus ke kamuu.",
      "Tapi seratus tujuh puluh sembilan hari tanpa satu pun jeda,",
      "rasanya kayak kamuu nggak pernah benar-benar jauh dari sebelah acuu.",
    ],
    [
      "Maafin acuu yaa kalau pernah bikin mata cantikmu basah,",
      "sini sebentar, acuu cuma pengin bilang terima kasih paling hangat—",
      "buat setiap “makaci bubeii” yang bikin acuu senyum sendirian malam-malam,",
      "dan suatu hari nanti, suapin acuu masakan mama sambil kita ketawa pelan.",
    ],
  ],
  poem_signature: "— yang paling sayang dan paling manja sama kamuu, Fathur",
  footer_dedication:
    "Dibuat hangat banget oleh acuu (Fathur), khusus untuk bubie tercinta (Maya Azahra).",
  footer_colophon: "Tasikmalaya · Kawali · Tuban · Sayang terus sejak 02 Juni 2026",
};

export const CHAT_PLATES: ChatPlate[] = [
  {
    id: 0,
    roman: "I",
    category: "awal-cerita",
    image_url: "/assets/01-anon-telegram.jpg",
    crop_class: "crop-anon",
    display_date: "02 Juni 2026 · 18:55",
    place_label: "Anonymous Chat @chatbot",
    title: "Dua huruf di ruang tanpa nama",
    story:
      'Sapaan gemas "co" dan "cewe" mempertemukan acuu dari Tuban, Jatim (18) sama kamuu (20). Candaan "berondong baik hati" ini langsung ngebuka 8.140 pesan pertama kita di Telegram.',
    correspondence_lines: [
      ["Fathur · 18:55", "co"],
      ["Maya · 18:55", "cewe"],
      ["Fathur · 18:56", "18 · aku dari jatim · berondong akuu"],
      ["Maya · 18:56", "20 · brondong baik atau jahat ini"],
      ["Fathur · 18:56", "baikk hati laaaa"],
    ],
    sort_order: 1,
  },
  {
    id: 1,
    roman: "II",
    category: "awal-cerita",
    image_url: "/assets/02-telegram-za.jpg",
    crop_class: "crop-tele",
    display_date: "02 Juni 2026 · 20:52",
    place_label: "Telegram Pribadi · za",
    title: "Pertama kali saling menyebut nama",
    story:
      'Baru satu jam lima puluh tujuh menit aja, acuu udah nggak tahan pengin keluar dari anon buat kenal kamuu. Kamuu sebut namamu zhra—dan langsung ada pesan tersemat gemas: "nyobain macakann mama bubieee".',
    correspondence_lines: [
      ["Fathur · 20:52", "haii · tebakk inii ciapaaa"],
      ["Maya · 20:52", "gtw · gk knl"],
      ["Maya · 20:57", "panggil acuuu zhra"],
      ["Fathur · 20:57", "okeiii princesss zhra"],
    ],
    sort_order: 2,
  },
  {
    id: 2,
    roman: "III",
    category: "awal-cerita",
    image_url: "/assets/03-whatsapp-tintaku.jpg",
    crop_class: "crop-wa",
    display_date: "25 Juni 2026 · 18:00",
    place_label: "WhatsApp · tintakuuuu",
    title: "Berpindah ke rumah yang lebih dekat",
    story:
      'Setelah 23 hari di Telegram, muncul satu baris manis banget: "tintakuuuu kini menjadi kontak". Dari situ deh 197.859 pesan manja kita tertulis selama 179 dari 179 hari tanpa putus.',
    correspondence_lines: [
      ["Sistem", "tintakuuuu kini menjadi kontak."],
      ["Maya · 18:00", "bubie"],
      ["Fathur · 18:01", "haiii sayanggg"],
      ["Maya · 18:42", "ilang apa loveee"],
      ["Fathur · 18:45", "bubbeii tantiknyaa ilang di pp"],
    ],
    sort_order: 3,
  },
  {
    id: 3,
    roman: "IV",
    category: "ngambek-lucu",
    image_url: "/assets/04-ngambek-ditinggal-bobo.jpg",
    crop_class: "crop-bobo",
    display_date: "28 Juli 2026 · 03:44",
    place_label: "WhatsApp · Dini Hari",
    title: "Ditinggal tidur tanpa selamat malam",
    story:
      "Malam itu acuu kirim stiker *betmut* terus masih melek sampai 03:44 dini hari gara-gara ngambek manja ditinggal bobo tanpa good night. Habisnya acuu kangen dan pengin ditemenin bubie tauuu…",
    correspondence_lines: [
      ["Fathur · 23:21", "boboo yang nyenyakk yaaa"],
      [
        "Fathur · 03:44",
        "itss finee, aku ditinggal bobo, aku tidaa diucapin good night…",
      ],
      ["Fathur · 03:45", "padahall acuu relaa menemani kamuu bubeii"],
    ],
    sort_order: 4,
  },
  {
    id: 4,
    roman: "V",
    category: "ngambek-lucu",
    image_url: "/assets/05-ngambek-kedua.jpg",
    crop_class: "crop-ngambek2",
    display_date: "Malam Ngambek Kedua",
    place_label: "WhatsApp · 21:16–21:51",
    title: "Bujuk lembut yang selalu meluluhkan",
    story:
      'Pas acuu cuma jawab singkat "ngga", bubie langsung panik gemas—nyuruh pake jaket, kirim stiker nangis, terus bujuk manja "jangan ngambek atuh bubeii". Acuu mana bisa nggak luluh coba?',
    correspondence_lines: [
      ["Fathur · 21:16", "ihh chatkuu tidaa dijawab · ngga"],
      ["Maya · 21:19", "pakeee jakett tidaa bubeiii"],
      ["Maya · 21:30", "maap bubeiii"],
      ["Maya · 21:51", "jangan ngambek atuh bubeii"],
    ],
    sort_order: 5,
  },
  {
    id: 5,
    roman: "VI",
    category: "hangat",
    image_url: "/assets/06-chat-hangat-tungguin.jpg",
    crop_class: "crop-hangat1",
    display_date: "Malam Hangat",
    place_label: "WhatsApp · 23:18–23:20",
    title: "Terima kasih karena selalu menunggu",
    story:
      "Setiap kali baca ulang pesan ini, hati acuu tuh langsung hangat dan cenangg banget… rasanya pengin meluk kamuu erat-erat.",
    correspondence_lines: [
      ["Maya · 23:19", "tapi bubeiii tetep tungguin akuuu"],
      ["Maya · 23:19", "makaciiii yaaa bubeiii kayenaaa ceyayuuu adaaa"],
      ["Fathur · 23:20", "hmmmm, acuu beneyann lhooo cayanggg"],
    ],
    sort_order: 6,
  },
  {
    id: 6,
    roman: "VII",
    category: "hangat",
    image_url: "/assets/07-surat-tengah-malam-2agu.jpg",
    crop_class: "crop-hangat2",
    display_date: "02 Agustus 2026 · 00:03",
    place_label: "WhatsApp · Pesan Berbintang",
    title: "Pesan yang membuat dadaku hangat",
    story:
      "Salah satu harta paling manis dari 197.859 pesan kita. Baca ketulusan bubie tuh selalu bikin dada acuu hangat, tenang, dan bersyukur banget punya kamuu.",
    correspondence_lines: [
      [
        "Maya · 00:03",
        "bubeiiii makaci ya kayena kamu selalu ada buat aku, selalu nungguin aku baik aku lagi on atau lagi offf bubeii pastii cariin aku, acu merasaa di cayang cama kamuu tau bubeii, bubeii memilih untuk tida boboo kayena demi menunggu aku pulangg, zyuzyur aku cedi bubeii kayena bisa ketemu sama orang kaya kamu. Aku suka sedih bubei kalo jawab chat hangat yang bubeii kasi ke akuu. Pas kamu sakit juga aku sedi tau bubei karena aku merasa takut bubei sakit nya yang ngga' tapi untungnya kamu sempetin kasi kabar ke aku walaupun kamu lagi pusing, mual dll. Makaciii yaa bubeii sudaa hadir in my life, pasti bubeii bosen ya denger nyaa tapi memang itu kenyataan yang acu rasakan bubeiii, cemogaaa bubeiii cepet cembuhh dan tetep kabarin aku",
      ],
    ],
    sort_order: 7,
  },
  {
    id: 7,
    roman: "VIII",
    category: "pelajaran",
    image_url: "/assets/08-saling-memahami-kuota.jpg",
    crop_class: "crop-kuota",
    display_date: "Pagi Belajar Memahami",
    place_label: "WhatsApp · 10:25–10:26",
    title: "Air mata dan belajar mendengar lebih pelan",
    story:
      "Waktu air mata cantik kamuu jatuh gara-gara acuu nggak tahu kamuu lagi kehabisan kuota. Acuu simpan biar selalu ingat buat nanya lebih pelan dan meluk kamuu lebih lembut.",
    correspondence_lines: [
      [
        "Maya · 10:25",
        "fathur, kamu bilang ngerti sama aku, tapi kamu kaya gini terus",
      ],
      ["Maya · 10:26", "aku ga ngabarin kamu karena aku gapunya kouta."],
      ["Fathur · 10:26", "nahhh, ituuu akuu gatauuu bubbeiii · maaffinnn acuu"],
    ],
    sort_order: 8,
  },
];

export const TIMELINE_CHAPTERS: TimelineChapter[] = [
  {
    id: 1,
    roman: "I",
    display_date: "02 Juni 2026",
    display_time: "18:55 WIB",
    tag_label: "Awal Cerita",
    tone: "",
    category: "awal-cerita",
    title: "Dua huruf yang bikin acuu jatuh cinta",
    body: 'Sapaan gemas "co" dan "cewe" mempertemukan si berondong baik hati dari Tuban (18) sama kamuu (20). Siapa sangka candaan selucu itu langsung jadi pembuka 8.140 pesan pertama kita di Telegram.',
    plate_ids: [0],
    correspondence_lines: CHAT_PLATES[0].correspondence_lines,
    sort_order: 1,
  },
  {
    id: 2,
    roman: "II",
    display_date: "02 Juni 2026",
    display_time: "20:52 WIB",
    tag_label: "+1 jam 57 menit",
    tone: "",
    category: "awal-cerita",
    title: "Nggak tahan lama tanpa tahu namamu",
    body: 'Belum dua jam acuu langsung nyari akun aslimu! Kamuu masih pura-pura jual mahal "gtw, gk knl" sebelum akhirnya bilang "panggil acuuu zhra"—dan acuu seneng banget bisa manggil "princesss zhra". Di pesan tersemat juga udah ada rencana manis: nyobain macakann mama bubieee.',
    plate_ids: [1],
    correspondence_lines: CHAT_PLATES[1].correspondence_lines,
    sort_order: 2,
  },
  {
    id: 3,
    roman: "III",
    display_date: "25 Juni 2026",
    display_time: "18:00 WIB",
    tag_label: "8.140 pesan TG",
    tone: "",
    category: "awal-cerita",
    title: "Rumah ternyaman bernama “tintakuuuu”",
    body: 'Setelah 23 hari di Telegram, kita pindah ke WhatsApp—langsung dibuka pake "bubie" dan "haiii sayanggg". Dari situlah 197.859 pesan kita tumbuh selama 179 dari 179 hari tanpa acuu pernah absen nyariin kamuu.',
    plate_ids: [2],
    correspondence_lines: CHAT_PLATES[2].correspondence_lines,
    sort_order: 3,
  },
  {
    id: 4,
    roman: "IV",
    display_date: "30 Juni 2026",
    display_time: "00:00 WIB",
    tag_label: "Chapter 21",
    tone: "sage",
    category: "hangat",
    title: "Happy 21st Birthday, Bubbeiiii!",
    body: "Acuu sengaja nggak mau tidur duluan biar pas tepat 00:00 bisa jadi yang paling pertama meluk usia 21 kamuu lewat kata-kata.",
    plate_ids: [],
    quote_text:
      "“Welcome to chapter 21, my love. Di usiamu yang baru ini, I just want to remind you how incredibly lucky I am to know you. I'll always be right here by your side. I love you to the moon and back.”",
    sort_order: 4,
  },
  {
    id: 5,
    roman: "V",
    display_date: "28 Juli 2026",
    display_time: "03:44 WIB",
    tag_label: "Ngambek Manja #1",
    tone: "rain",
    category: "ngambek-lucu",
    title: "Ditinggal bobo tanpa good night",
    body: "Malam itu acuu kirim stiker *betmut* terus kebangun jam 03:44 masih ngambek manja gara-gara ditinggal bobo tanpa ucapan good night. Abisnya acuu cuma pengin banget diucapin dan ditemenin bubie tauuu…",
    plate_ids: [3],
    correspondence_lines: CHAT_PLATES[3].correspondence_lines,
    sort_order: 5,
  },
  {
    id: 6,
    roman: "VI",
    display_date: "Ngambek Kedua",
    display_time: "21:16–21:51",
    tag_label: "Ngambek & Luluh",
    tone: "rain",
    category: "ngambek-lucu",
    title: "Dibujuk kamuu langsung luluh",
    body: 'Padahal acuu cuma jawab singkat "ngga", eh bubie langsung panik gemas—ingetin pake jaket, kirim stiker nangis, terus bujuk "jangan ngambek atuh bubeii". Acuu mana tahan lama-lama ngambek kalau dicarinya semanis itu?',
    plate_ids: [4],
    correspondence_lines: CHAT_PLATES[4].correspondence_lines,
    sort_order: 6,
  },
  {
    id: 7,
    roman: "VII",
    display_date: "01–02 Agu 2026",
    display_time: "00:03 WIB",
    tag_label: "Bikin Meleleh",
    tone: "sage",
    category: "hangat",
    title: "Dua malam yang bikin hati acuu hangat banget",
    body: "Setiap baca ulang dua chat ini, pipi acuu pasti langsung merah dan dada rasanya hangat banget… rasanya kayak semua kangen acuu langsung dipeluk erat sama kamuu.",
    plate_ids: [5, 6],
    quote_text:
      "“acu merasaa di cayang cama kamuu tau bubeii… Makaciii yaa bubeii sudaa hadir in my life.”",
    sort_order: 7,
  },
  {
    id: 8,
    roman: "VIII",
    display_date: "Belajar Bersama",
    display_time: "10:25–10:26",
    tag_label: "Peluk & Maaf",
    tone: "rain",
    category: "pelajaran",
    title: "Maafin acuu yang sempat bikin kamuu nangis",
    body: "Pagi itu acuu sedih banget waktu air mata cantikmu jatuh gara-gara acuu nggak tahu kamuu lagi kehabisan kuota. Disimpan biar acuu selalu ingat: peluk kamuu lebih erat, tanya lebih pelan, dan jangan bikin bubie nangis lagi yaa.",
    plate_ids: [7],
    correspondence_lines: CHAT_PLATES[7].correspondence_lines,
    sort_order: 8,
  },
];

export const PHOTOS: PhotoItem[] = [
  ...Array.from({ length: 11 }, (_, i) => {
    const num = String(i + 1).padStart(2, "0");
    return {
      id: 100 + i,
      code: `A·${num}`,
      category: "agustus" as const,
      image_url: `/assets/koleksi/agustus-22-${num}.jpg`,
      display_date: "22 Agustus 2026",
      place_label: "Koleksi My Minee · Agustus",
      title: `Potret Agustus #${num}`,
      story:
        "Salah satu dari 11 potret hangat pada 22 Agustus 2026—acuu simpen rapi biar pas kangen tinggal dibuka terus senyum-senyum sendiri.",
      archive_note: `agustus-22-${num}.jpg · 22 Agustus 2026`,
      sort_order: 1 + i,
    };
  }),
  ...Array.from({ length: 29 }, (_, i) => {
    const num = String(i + 1).padStart(2, "0");
    return {
      id: 200 + i,
      code: `S·${num}`,
      category: "september" as const,
      image_url: `/assets/koleksi/september-06-${num}.jpg`,
      display_date: "06 September 2026",
      place_label: "Koleksi My Minee · September",
      title: `Potret September #${num}`,
      story:
        "Salah satu dari 29 potret manis pagi 6 September 2026—sehari setelah malam teramai kita di WhatsApp (2.262 pesan). Segemes itu kita waktu itu!",
      archive_note: `september-06-${num}.jpg · 06 September 2026`,
      sort_order: 20 + i,
    };
  }),
  ...Array.from({ length: 20 }, (_, i) => {
    const num = String(i + 1).padStart(2, "0");
    return {
      id: 300 + i,
      code: `P·${num}`,
      category: "pilihan" as const,
      image_url: `/assets/koleksi/pilihan-kita-${num}.jpg`,
      display_date: "20 Desember 2026",
      place_label: "Koleksi Pilihan · My Minee",
      title: `Pilihan Kita #${num}`,
      story:
        "Salah satu dari 20 foto favorit acuu—disimpen khusus soalnya tiap lihat ini acuu langsung ngerasa disayang banget sama bubie.",
      archive_note: `pilihan-kita-${num}.jpg · Koleksi Pilihan`,
      sort_order: 60 + i,
    };
  }),
  ...Array.from({ length: 49 }, (_, i) => {
    const num = String(i + 1).padStart(2, "0");
    return {
      id: 400 + i,
      code: `D·${num}`,
      category: "desember" as const,
      image_url: `/assets/koleksi/desember-20-${num}.jpg`,
      display_date: "20 Desember 2026",
      place_label: "Koleksi Momen Desember",
      title: `Momen Desember #${num}`,
      story:
        "Salah satu dari 49 momen Desember yang acuu kumpulin pada 20 Desember 2026—biar tawa dan manja kita selalu punya tempat pulang.",
      archive_note: `desember-20-${num}.jpg · 20 Desember 2026`,
      sort_order: 100 + i,
    };
  }),
];

export const CHAT_STATS: ChatStat[] = [
  {
    platform: "whatsapp",
    display_label: "WhatsApp · “tintakuuuu”",
    total_messages: 197859,
    summary_note: "179 dari 179 hari tanpa putus, rata-rata 1.105,4 pesan/hari.",
    detail_rows: [
      { key: "Total Pesan", value: "197.859 pesan" },
      { key: "m (Fathur)", value: "125.427 pesan", em: "(63,4%)" },
      { key: "tintakuuuu (Maya)", value: "72.432 pesan", em: "(36,6%)" },
      { key: "Rentang Tanggal", value: "25 Juni 2026 – 20 Desember 2026" },
      {
        key: "Hari Aktif Chat",
        value: "179 dari 179 hari",
        em: "(aktif setiap hari tanpa putus, rata-rata 1.105,4 pesan/hari)",
      },
      {
        key: "Hari Paling Ramai",
        value: "5 September 2026",
        em: "(2.262 pesan dalam sehari)",
      },
      {
        key: "Media & Lainnya",
        value: "15.676 media",
        em: "(foto/stiker/video), 897 pesan diedit, dan 311 pesan dihapus",
      },
    ],
    sort_order: 1,
  },
  {
    platform: "telegram",
    display_label: "Telegram · @chatbot & “za”",
    total_messages: 8140,
    summary_note: "23 hari pertama (02–25 Juni 2026), ±354 pesan setiap hari.",
    detail_rows: [],
    sort_order: 2,
  },
  {
    platform: "instagram",
    display_label: "Instagram · Reels & DM",
    total_messages: 2719,
    summary_note: "90 hari aktif (06 Juli–20 Des 2026), ±30,2 pesan per hari aktif.",
    detail_rows: [
      { key: "THURRRRRR (Fathur)", value: "1.800 pesan", em: "(66,2%)" },
      { key: "Maya Azahra", value: "919 pesan", em: "(33,8%)" },
      { key: "Rentang Tanggal", value: "6 Juli 2026 – 20 Desember 2026" },
      {
        key: "Hari Aktif Chat",
        value: "90 hari",
        em: "(rata-rata 30,2 pesan/hari aktif)",
      },
      {
        key: "Hari Paling Ramai",
        value: "18 Desember 2026",
        em: "(216 pesan)",
      },
      {
        key: "Media & Lampiran",
        value: "50 foto, 1 video, dan 41 share",
        em: "(Reels/Story)",
      },
    ],
    sort_order: 3,
  },
  {
    platform: "total",
    display_label: "Total Jejak Kata",
    total_messages: 208718,
    summary_note: "Tiga ruang berbeda yang semuanya bermuara pada orang yang sama.",
    detail_rows: [],
    sort_order: 4,
  },
];

export const LETTERS: LetterItem[] = [
  {
    id: 1,
    mark: "A",
    tone: "sage",
    display_date: "02 Agustus 2026",
    subtitle: "Surat Manja · Pesan Berbintang",
    title: "Waktu hati acuu meleleh baca chat kamuu",
    excerpt:
      "Buat bubie—pesan tengah malam pukul 00:03 yang selalu bikin acuu senyum sendirian dan kerasa disayang banget.",
    body_paragraphs: [
      "Bubeiiii sayanggg, kamuu tau nggak sih seberapa cenangg dan hangatnya hati acuu tiap kali baca pesan kamuu malam 2 Agustus jam 00:03 itu?",
      "Waktu kamuu bilang merasa disayang, bilang makacii karena acuu selalu nungguin baik kamuu lagi on maupun off, sampai ikut cemas pas acuu pusing dan mual—rasanya kayak langsung dipeluk erat banget sama kamuu.",
      "Acuu nggak akan pernah bosen denger itu tauuu. Justru dari 197.859 pesan WA, 8.140 Telegram, dan 2.719 IG kita, pesan malam itu bakal selalu acuu simpen paling deket sama hati acuu. Sini peluk dulu dari jauhhh.",
    ],
    signature: "yang selalu jatuh cinta ulang sama kamuu, Fathur",
    sender: "Fathur",
    sort_order: 1,
  },
  {
    id: 2,
    mark: "B",
    tone: "rain",
    display_date: "10:25 WIB",
    subtitle: "Surat Manja · Peluk & Permintaan Maaf",
    title: "Maafin acuu yaa, sayangggku",
    excerpt:
      "Buat pagi ketika air mata cantikmu jatuh gara-gara acuu nggak tahu kamuu lagi nggak ada kuota.",
    body_paragraphs: [
      "Cayangggku, kalau acuu ingat pagi jam 10:25 itu, hati acuu masih suka ikut sesak karena udah bikin mata cantik kamuu nangis.",
      "Maafin acuu yaa bubbeiiii… acuu beneran nggak bermaksud bikin kamuu merasa nggak dimengerti. Waktu itu acuu cuma bingung dan kangen banget, nggak tahu kalau kamuu lagi kehabisan kuota.",
      "Lain kali kalau ada apa-apa, sini cerita pelan-pelan sama acuu yaa. Acuu pengin jadi tempat paling lembut buat bubie—bukan alasan air matamu jatuh.",
    ],
    signature: "maafin si berondong manja ini yaa, Fathur",
    sender: "Fathur",
    sort_order: 2,
  },
  {
    id: 3,
    mark: "C",
    tone: "",
    display_date: "28 Juli 2026",
    subtitle: "Surat Manja · Pengingat Ngambek Lucu",
    title: "Buka pas salah satu lagi ngambek manja",
    excerpt:
      "Tentang stiker *betmut*, lupa good night, dan bujukan bubie yang selalu bikin acuu luluh.",
    body_paragraphs: [
      "Bubieeee, inget nggak malam 28 Juli pas acuu kirim stiker *betmut* terus kebangun jam 03:44 pagi masih bete gara-gara ditinggal bobo nggak diucapin good night? Hehe, manja banget yaa acuu… habisnya acuu cuma pengin ditemenin kamuu terus.",
      "Apalagi pas kamuu panik nyuruh acuu pake jaket sambil kirim stiker nangis dan bilang 'jangan ngambek atuh bubeii'. Lain kali jangan lupa good night yaa sayanggg—kalau lupa, acuu ngambek lagi biar dibujuk kamuu.",
    ],
    signature: "yang selalu pengin di-sayang dan di-pukpuk kamuu, Fathur",
    sender: "Fathur",
    sort_order: 3,
  },
  {
    id: 4,
    mark: "D",
    tone: "",
    display_date: "30 Juni 2026 · 00:00",
    subtitle: "Surat Manja · Chapter 21",
    title: "Happy 21st Birthday, Bubbeiiii!",
    excerpt: "Pesan asli tepat pukul 00:00—acuu nggak mau kalah cepat dari siapa pun.",
    body_paragraphs: [
      "Happy 21st birthday, bubbeiiii!",
      "Welcome to chapter 21, my love. Di usiamu yang baru ini, I just want to remind you how incredibly lucky I am to know you.",
      "May this year bring you endless joy, success, and everything your heart desires. Apa pun impian dan perjalanan kamu ke depannya, please remember that I'll always be right here by your side. Supporting you, cheering for you, and loving you endlessly.",
      "Have the best birthday ever, cayanggg. I love you to the moon and back.",
    ],
    signature: "Always right here by your side, Fathur",
    sender: "Fathur",
    sort_order: 4,
  },
];

export const TIME_CAPSULES: TimeCapsule[] = [
  {
    id: 1,
    unlock_date: "2027-04-12",
    display_date: "12 April 2027",
    title: "Ulang Tahun ke-19 Fathur",
    description:
      "Menunggu hari si 'berondong 18 tahun' dari @chatbot nambah umur—nanti jangan lupa ucapin dan peluk acuu paling duluan yaa, bubie.",
    sealed_message: null,
    sort_order: 1,
  },
  {
    id: 2,
    unlock_date: "2027-06-02",
    display_date: "02 Juni 2027",
    title: "Genap Setahun Sejak @chatbot",
    description:
      "Kebuka tepat setahun penuh setelah sapaan gemas jam 18:55—siap-siap dibikin nangis terharu bareng acuu yaa, sayanggg.",
    sealed_message: null,
    sort_order: 2,
  },
];

export const PLACES: PlaceItem[] = [
  {
    id: 1,
    name: "Tasikmalaya",
    region: "Jawa Barat",
    latitude: -7.3274,
    longitude: 108.2207,
    coord_label: "7,3274° LS · 108,2207° BT",
    image_url: "/assets/02-telegram-za.jpg",
    crop_class: "crop-tele",
    description:
      "Salah satu kota manis tempat jejak langkah bubie tersimpan. Cuma 22,2 km dari Kawali dan 426,8 km garis lurus ke Tuban—tapi rasanya selalu deket banget tiap kali kamuu manggil acuu.",
    sort_order: 1,
  },
  {
    id: 2,
    name: "Kawali, Ciamis",
    region: "Kabupaten Ciamis, Jawa Barat",
    latitude: -7.1859,
    longitude: 108.3627,
    coord_label: "7,1859° LS · 108,3627° BT",
    image_url: "/assets/03-whatsapp-tintaku.jpg",
    crop_class: "crop-wa",
    description:
      "Hanya 22,2 km dari Tasikmalaya dan terbentang 409,8 km dari Tuban. Di antara ratusan kilometer ini, 197.859 pesan WhatsApp kita yang manja terus nyambungin acuu sama kamuu tanpa putus.",
    sort_order: 2,
  },
  {
    id: 3,
    name: "Tuban",
    region: "Jawa Timur",
    latitude: -6.8976,
    longitude: 112.0649,
    coord_label: "6,8976° LS · 112,0649° BT",
    image_url: "/assets/01-anon-telegram.jpg",
    crop_class: "crop-anon",
    description:
      "Titik asal pesan “aku dari jatim” pada 2 Juni 2026 pukul 18:56 di @chatbot. 409,8 km dari Kawali dan 426,8 km dari Tasikmalaya—tempat si berondong manja ini selalu nungguin dan kangenin kamuu.",
    sort_order: 3,
  },
];

export const WISHES: WishItem[] = [
  {
    id: 1,
    label: "30 Juni 2026 · 00:00",
    message:
      "“Happy 21st birthday, bubbeiiii! Welcome to chapter 21, my love. I’ll always be right here by your side. I love you to the moon and back.”",
    author: "Fathur untuk Maya · Chapter 21",
    linked_letter_id: 4,
    sort_order: 1,
  },
  {
    id: 2,
    label: "02 Agustus 2026 · 00:03",
    message:
      "“bubeiiii makaci ya kayena kamu selalu ada buat aku… acu merasaa di cayang cama kamuu tau bubeii. Makaciii yaa bubeii sudaa hadir in my life.”",
    author: "Maya Azahra · Pesan Berbintang",
    linked_plate_id: 6,
    sort_order: 2,
  },
  {
    id: 3,
    label: "Pelukan dari Jauh",
    message:
      "“Bubie jangan capek sendirian yaa… kalau ngambek manja, kalau kangen, atau kalau lagi sedih, langsung lari ke acuu aja. Acuu selalu siap nemenin kamuu, meluk kamuu lewat doa, dan nggak mau jauh-jauh dari kamuu.”",
    author: "Fathur yang Sayang Banget Sama Maya",
    linked_letter_id: 2,
    sort_order: 3,
  },
];

export const DEEP_TALK_QUESTIONS: DeepTalkQuestion[] = [
  // Hangat & Manja
  {
    id: 1,
    category: "hangat-manja",
    question:
      "Bubie, hal kecil apa dari acuu yang diam-diam paling bikin kamuu senyum-senyum sendiri sebelum tidur?",
    subtitle_prompt: "Ceritain yang paling jujur dan paling gemas yaa, sayanggg…",
    asked_by: "Fathur",
    is_featured: true,
    sort_order: 1,
  },
  {
    id: 2,
    category: "hangat-manja",
    question:
      "Dari semua panggilan kita—zhra, bubie, bubbeiiii, cayanggg, sayanggg—panggilan mana yang paling bikin hati kamuu kerasa dipeluk?",
    subtitle_prompt: "Nanti acuu sering-sering manggil pake itu terus deh.",
    asked_by: "Fathur",
    is_featured: true,
    sort_order: 2,
  },
  {
    id: 3,
    category: "hangat-manja",
    question:
      "Kalau acuu lagi ngambek manja kayak malam 28 Juli pas lupa good night, sebenarnya di kepala bubie lagi mikirin apa sih?",
    subtitle_prompt: "Jujur yaa, jangan diketawain si berondong manja ini hehe.",
    asked_by: "Fathur",
    is_featured: false,
    sort_order: 3,
  },
  {
    id: 4,
    category: "hangat-manja",
    question:
      "Kapan terakhir kali bubie pengin banget dimanja dan denger acuu bilang “sini, acuu temenin” tanpa kamuu harus minta duluan?",
    subtitle_prompt: "Biar acuu makin peka kalau kamuu lagi butuh peluk.",
    asked_by: "Fathur",
    is_featured: false,
    sort_order: 4,
  },

  // Tentang Kita
  {
    id: 5,
    category: "tentang-kita",
    question:
      "Waktu pertama kali di @chatbot 2 Juni jam 18:55, bubie pernah nyangka nggak kalau si “berondong Jatim” ini bakal jadi tempat cerita kamuu setiap hari?",
    subtitle_prompt: "Ceritain kesan pertama bubie yang asli dong!",
    asked_by: "Fathur",
    is_featured: true,
    sort_order: 5,
  },
  {
    id: 6,
    category: "tentang-kita",
    question:
      "Momen apa dari 179 hari kita di WhatsApp yang paling nggak mau bubie lupain seumur hidup?",
    subtitle_prompt: "Boleh yang lucu, yang hangat, atau yang bikin terharu.",
    asked_by: "Fathur",
    is_featured: false,
    sort_order: 6,
  },
  {
    id: 7,
    category: "tentang-kita",
    question:
      "Menurut bubie, bagian mana dari cara kita saling ngobrol yang bikin hubungan kita terasa beda dari yang lain?",
    subtitle_prompt: "Jawab pelan-pelan aja dari hati kamuu, loveee.",
    asked_by: "Fathur",
    is_featured: false,
    sort_order: 7,
  },
  {
    id: 8,
    category: "tentang-kita",
    question:
      "Kalau 208.718 pesan kita dirangkum jadi satu kalimat saja buat menggambarkan “kita”, kalimat apa yang pengin bubie tulis?",
    subtitle_prompt: "Satu kalimat yang bakal acuu simpan selamanya.",
    asked_by: "Fathur",
    is_featured: false,
    sort_order: 8,
  },

  // Kejujuran & Peluk
  {
    id: 9,
    category: "kejujuran-peluk",
    question:
      "Ada nggak hal tentang sikap acuu yang kadang bikin hati bubie capek atau sedih, tapi selama ini kamuu simpan sendiri karena nggak enak?",
    subtitle_prompt: "Aman banget di sini, acuu dengerin pelan-pelan tanpa marah.",
    asked_by: "Fathur",
    is_featured: true,
    sort_order: 9,
  },
  {
    id: 10,
    category: "kejujuran-peluk",
    question:
      "Pas kita sempat salah paham soal kuota waktu itu, pelukan atau kalimat seperti apa sih yang sebenarnya paling bubie butuhin dari acuu?",
    subtitle_prompt: "Biar acuu bisa belajar menyayangi kamuu dengan lebih lembut.",
    asked_by: "Fathur",
    is_featured: false,
    sort_order: 10,
  },
  {
    id: 11,
    category: "kejujuran-peluk",
    question:
      "Apa ketakutan terbesar bubie saat ini—entah soal hidup, diri sendiri, atau soal jarak 426,8 km di antara kita?",
    subtitle_prompt: "Sini bagi sedikit bebannya ke acuu, nggak usah ditanggung sendiri.",
    asked_by: "Fathur",
    is_featured: false,
    sort_order: 11,
  },
  {
    id: 12,
    category: "kejujuran-peluk",
    question:
      "Kalau dunia lagi berisik banget dan bubie pengin menghilang sebentar, apa yang paling bikin kamuu merasa tenang dan aman?",
    subtitle_prompt: "Acuu pengin belajar jadi rumah yang paling bikin tenang buat kamuu.",
    asked_by: "Fathur",
    is_featured: false,
    sort_order: 12,
  },

  // Mimpi & Nanti
  {
    id: 13,
    category: "mimpi-nanti",
    question:
      "Kalau nanti jarak Tasikmalaya–Kawali–Tuban akhirnya jadi nol kilometer, hal pertama yang paling pengin bubie lakuin bareng acuu apa?",
    subtitle_prompt: "Selain nyobain masakan mama bubie yaa hehe~",
    asked_by: "Fathur",
    is_featured: true,
    sort_order: 13,
  },
  {
    id: 14,
    category: "mimpi-nanti",
    question:
      "Hal sederhana apa yang pengin bubie capai di usia 21 ini, yang boleh acuu temenin dan semangatin dari dekat?",
    subtitle_prompt: "Acuu selalu siap jadi pendukung paling berisik buat kamuu.",
    asked_by: "Fathur",
    is_featured: false,
    sort_order: 14,
  },
  {
    id: 15,
    category: "mimpi-nanti",
    question:
      "Kalau kita nanti duduk berdua sambil ngebuka kapsul waktu 02 Juni 2027, bubie pengin kita sudah jadi versi diri yang kayak gimana?",
    subtitle_prompt: "Tulis doa kecil bubie buat kita setahun ke depan.",
    asked_by: "Fathur",
    is_featured: false,
    sort_order: 15,
  },
  {
    id: 16,
    category: "mimpi-nanti",
    question:
      "Satu pesan manis atau permintaan manja yang mau bubie titipkan buat acuu baca ulang tiap kali acuu lagi kangen banget?",
    subtitle_prompt: "Tersimpan rapi di database selamanya buat acuu.",
    asked_by: "Fathur",
    is_featured: false,
    sort_order: 16,
  },
];

export const DEEP_TALK_ANSWERS: DeepTalkAnswer[] = [];

export const LOCAL_SEED_ARCHIVE: FullArchiveData = {
  siteConfig: SITE_CONFIG,
  chatPlates: CHAT_PLATES,
  timelineChapters: TIMELINE_CHAPTERS,
  photos: PHOTOS,
  chatStats: CHAT_STATS,
  letters: LETTERS,
  timeCapsules: TIME_CAPSULES,
  places: PLACES,
  wishes: WISHES,
  deepTalkQuestions: DEEP_TALK_QUESTIONS,
  deepTalkAnswers: DEEP_TALK_ANSWERS,
  source: "local",
};
