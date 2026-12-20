export type RoomMood =
  | "twilight"
  | "evening"
  | "golden"
  | "birthday"
  | "lateNight"
  | "playful"
  | "warmGlow"
  | "rain"
  | "sunrise";

export type FathurEmotion =
  | "curious"
  | "happy"
  | "blush"
  | "pout"
  | "shySmile"
  | "softLove"
  | "apology"
  | "peaceful";

export type MayaEmotion =
  | "curious"
  | "happy"
  | "blush"
  | "sleep"
  | "worried"
  | "softLove"
  | "tears"
  | "peaceful";

export interface AnimatedMessage {
  from: "fathur" | "maya" | "system";
  text: string;
  time?: string;
}

export interface SpokenLine {
  speaker: "fathur" | "maya" | "narrator";
  label: string;
  line: string;
  tone?: string;
  durationMs: number;
}

export interface StoryScene {
  id: number;
  roman: string;
  date: string;
  time: string;
  clockDisplay: string;
  platform: string;
  title: string;
  mood: RoomMood;
  distanceLabel: string;
  caption: string;
  plateId?: number;
  fathur: {
    city: string;
    emotion: FathurEmotion;
    activity: string;
    thought: string;
    wearingJacket?: boolean;
    phoneActive?: boolean;
    hasHeartGlow?: boolean;
  };
  maya: {
    city: string;
    emotion: MayaEmotion;
    activity: string;
    thought: string;
    asleep?: boolean;
    phoneActive?: boolean;
    hasCakeCandle?: boolean;
    hasNoSignal?: boolean;
    hasRain?: boolean;
    hasHeartGlow?: boolean;
  };
  messages: AnimatedMessage[];
  transcript: SpokenLine[];
}

export const OPENING_TITLE_MS = 6500;
export const INTERTITLE_MS = 2800;
export const CLOSING_CREDITS_MS = 11000;

export const STORY_SCENES: StoryScene[] = [
  {
    id: 0,
    roman: "I",
    date: "02 Juni 2026",
    time: "18:55 WIB",
    clockDisplay: "18:55",
    platform: "Anonymous Chat @chatbot",
    title: "Dua Huruf di Ruang Tanpa Nama",
    mood: "twilight",
    distanceLabel: "426,8 km",
    caption:
      "Dua kamar berbeda di bawah langit senja yang sama—sebuah sapaan kecil tanpa nama mulai menyalakan layar di Tuban dan Kawali.",
    plateId: 0,
    fathur: {
      city: "Tuban, Jawa Timur",
      emotion: "curious",
      activity: "Rebahan santai sambil iseng buka @chatbot",
      thought: "“Iseng ah… siapa tahu ketemu yang seru. Eh, dua puluh tahun? Asik banget nih!”",
      phoneActive: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "curious",
      activity: "Duduk santai di kamar ditemani lampu meja hangat",
      thought: "“Lucu banget nih brondong dari Jawa Timur… baik atau jahil yaa kira-kira?”",
      phoneActive: true,
    },
    messages: [
      { from: "fathur", text: "co", time: "18:55" },
      { from: "maya", text: "cewe", time: "18:55" },
      { from: "fathur", text: "18 · aku dari jatim · berondong akuu", time: "18:56" },
      { from: "maya", text: "20 · brondong baik atau jahat ini", time: "18:56" },
      { from: "fathur", text: "baikk hati laaaa", time: "18:56" },
    ],
    transcript: [
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "iseng & senyum",
        line: "Sore itu, tanggal dua Juni dua ribu dua puluh enam, tepat jam enam lewat lima puluh lima. Di Tuban langit mulai teduh, dan aku cuma iseng buka obrolan tanpa nama di Telegram.",
        durationMs: 6800,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "santai & ceria",
        line: "Aku ngetik dua huruf sederhana aja: “co”. Nggak nyangka, sedetik kemudian muncul balasan yang pelan-pelan bakal ngubah seluruh hari-hariku: “cewe”.",
        durationMs: 6500,
      },
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "ketawa kecil",
        line: "Waktu itu aku juga lagi santai di kamar. Begitu kamu bilang delapan belas tahun dari Jawa Timur sambil bercanda “berondong akuu”, aku langsung senyum sendiri.",
        durationMs: 6600,
      },
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "goda manis",
        line: "Ya udah, aku iseng nanya balik sambil ketawa: “ini brondong baik atau jahat nih?”—padahal obrolan kita udah kerasa ringan banget sejak menit pertama.",
        durationMs: 6400,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "yakin & gemas",
        line: "Jelas aku jawab, “baikk hati laaaa!”. Dan entah kenapa, sejak obrolan kecil itu, aku nggak mau cepat-cepat pencet tombol selesai.",
        durationMs: 6200,
      },
    ],
  },
  {
    id: 1,
    roman: "II",
    date: "02 Juni 2026",
    time: "20:52 WIB",
    clockDisplay: "20:52",
    platform: "Telegram Pribadi · za",
    title: "Pertama Kali Saling Menyebut Nama",
    mood: "evening",
    distanceLabel: "426,8 km",
    caption:
      "Belum sampai dua jam sejak sapaan pertama, layar mereka berpindah ke ruang yang punya nama—dan lampu kamar terasa sedikit lebih hangat.",
    plateId: 1,
    fathur: {
      city: "Tuban, Jawa Timur",
      emotion: "happy",
      activity: "Senyum-senyum sendiri menatap kontak baru",
      thought: "“Akhirnya tahu akun aslinya! Panggil ‘princesss zhra’ ah biar dia salting.”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "blush",
      activity: "Pura-pura jual mahal padahal ikutan senyum",
      thought: "“Sok kenal banget sih… tapi kok dipanggil princesss zhra jadi hangat yaa.”",
      phoneActive: true,
    },
    messages: [
      { from: "fathur", text: "haii · tebakk inii ciapaaa", time: "20:52" },
      { from: "maya", text: "gtw · gk knl", time: "20:52" },
      { from: "maya", text: "panggil acuuu zhra", time: "20:57" },
      { from: "fathur", text: "okeiii princesss zhra", time: "20:57" },
    ],
    transcript: [
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "penasaran & senang",
        line: "Belum sampai dua jam, jam delapan lewat lima puluh dua malam, kita keluar dari obrolan anonim. Rasanya senang banget akhirnya bisa menyapa kamu di akun yang punya nama.",
        durationMs: 6800,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "menggoda",
        line: "Aku langsung mulai dengan gaya sok misterius: “haii, tebakk inii ciapaaa”. Padahal dalam hati berharap kamu langsung tahu siapa aku.",
        durationMs: 6000,
      },
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "salting tipis",
        line: "Aku sempat pura-pura jual mahal dong, jawab singkat “nggak tahu, nggak kenal”… padahal di balik layar aku udah senyum-senyum sendiri nunggu kamu ngenalin diri.",
        durationMs: 6700,
      },
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "lembut & manja",
        line: "Akhirnya aku bilang, “panggil acuuu zhra”. Eh, kamu malah langsung balas “okeiii princesss zhra”. Dari situlah semua panggilan manis kita dimulai.",
        durationMs: 6500,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "hangat & antusias",
        line: "Malam itu kita bahkan cerita panjang soal Bandung waktu studi kampus. Dan lihat deh pesan tersemat pertama kita: nomor satu, nyobain masakan mama bubie.",
        durationMs: 6600,
      },
    ],
  },
  {
    id: 2,
    roman: "III",
    date: "25 Juni 2026",
    time: "18:00 WIB",
    clockDisplay: "18:00",
    platform: "WhatsApp · tintakuuuu",
    title: "Pindah ke Rumah yang Lebih Dekat",
    mood: "golden",
    distanceLabel: "426,8 km",
    caption:
      "Setelah 8.140 pesan di Telegram, sebuah baris kecil hadir di WhatsApp—awal dari 179 hari penuh tanpa satu pun jeda.",
    plateId: 2,
    fathur: {
      city: "Tuban, Jawa Timur",
      emotion: "softLove",
      activity: "Menyimpan kontak dengan nama paling spesial",
      thought: "“Sekarang udah di WhatsApp… rasanya makin dekat di sebelah aku.”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "happy",
      activity: "Menyapa duluan dengan panggilan sayang",
      thought: "“Akhirnya pindah ke WA juga… langsung panggil ‘bubie’ biar makin nyaman.”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    messages: [
      { from: "system", text: "tintakuuuu kini menjadi kontak." },
      { from: "maya", text: "bubie", time: "18:00" },
      { from: "fathur", text: "haiii sayanggg", time: "18:01" },
      { from: "maya", text: "ilang apa loveee", time: "18:42" },
      { from: "fathur", text: "bubbeii tantiknyaa ilang di pp", time: "18:45" },
    ],
    transcript: [
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "hangat & bersyukur",
        line: "Dua puluh tiga hari pertama di Telegram terasa cepat banget. Tanpa terasa, delapan ribu seratus empat puluh pesan sudah kita tulis bareng setiap hari.",
        durationMs: 6500,
      },
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "bahagia & manis",
        line: "Lalu tanggal dua puluh lima Juni, jam enam sore, kita pindah ke WhatsApp. Muncul tulisan kecil yang selalu bikin aku senyum: “tintakuuuu kini menjadi kontak”.",
        durationMs: 6700,
      },
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "manja lembut",
        line: "Pesan pertamaku di sana cuma satu kata, tapi rasanya penuh banget: “bubie”.",
        durationMs: 5200,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "ceria & salting",
        line: "Satu menit kemudian aku langsung balas “haiii sayanggg!”. Terus aku sok perhatian bilang ada yang hilang—eh pas kamu tanya apa yang hilang, aku jawab foto profil cantiknya bubie!",
        durationMs: 7000,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "tenang & penuh rasa",
        line: "Sejak sore itu, WhatsApp berubah jadi rumah paling nyaman buat kita. Satu hari nggak pernah kosong, selalu ada sapaan pagi sampai doa sebelum tidur.",
        durationMs: 6500,
      },
    ],
  },
  {
    id: 3,
    roman: "IV",
    date: "30 Juni 2026",
    time: "00:00 WIB",
    clockDisplay: "00:00",
    platform: "Ulang Tahun ke-21 Maya",
    title: "Nol-Nol di Akhir Juni",
    mood: "birthday",
    distanceLabel: "426,8 km",
    caption:
      "Di Tuban, Fathur sengaja menahan kantuk sampai jarum jam tepat di angka dua belas—di Kawali, kamar Maya hangat oleh sebuah doa kecil.",
    fathur: {
      city: "Tuban, Jawa Timur",
      emotion: "softLove",
      activity: "Menunggu tepat pukul 00:00 agar jadi yang pertama",
      thought: "“Jangan tidur dulu… tepat jam nol-nol, kirim doa paling tulus buat bubie.”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "blush",
      activity: "Terharu membaca ucapan tepat di tengah malam",
      thought: "“Tepat jam dua belas malam… hatiku hangat banget. Makaciii ya, sayanggg.”",
      phoneActive: true,
      hasCakeCandle: true,
      hasHeartGlow: true,
    },
    messages: [
      { from: "fathur", text: "Selamat ulang tahun ke-21, bubbeiiii!", time: "00:00" },
      { from: "fathur", text: "Aku cuma mau ngingetin betapa beruntungnya aku bisa kenal kamu.", time: "00:00" },
      { from: "fathur", text: "Aku bakal selalu ada di samping kamu, mendukung dan menyayangimu terus.", time: "00:00" },
    ],
    transcript: [
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "tulus & berbisik",
        line: "Akhir Juni itu aku sengaja nggak tidur duluan. Mata udah mulai berat, tapi aku pengin banget jadi orang pertama yang memeluk usia dua puluh satu kamu lewat kata-kata.",
        durationMs: 6900,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "penuh cinta",
        line: "Tepat jam nol-nol, aku kirim pesan itu: selamat ulang tahun ke-21, bubbeiiii. Selamat datang di babak baru hidupmu, cintaku.",
        durationMs: 6200,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "hangat & lembut",
        line: "Di usiamu yang baru ini, aku cuma mau ngingetin betapa beruntungnya aku bisa kenal kamu. Semoga tahun ini penuh kebahagiaan, keberhasilan, dan semua hal baik yang hatimu inginkan.",
        durationMs: 7100,
      },
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "terharu & bahagia",
        line: "Pas layar ponselku menyala tepat di pergantian malam, dada aku rasanya hangat banget. Kayak ada pelukan tenang yang datang jauh-jauh dari Tuban ke kamarku.",
        durationMs: 6700,
      },
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "tersenyum manis",
        line: "Apalagi pas kamu bilang bakal selalu ada di sisiku, menyemangati dan menyayangiku terus. Terima kasih banyak ya, sayanggg… ulang tahun keduapuluh satuku terasa manis sekali.",
        durationMs: 6900,
      },
    ],
  },
  {
    id: 4,
    roman: "V",
    date: "28 Juli 2026",
    time: "03:44 WIB",
    clockDisplay: "03:44",
    platform: "WhatsApp · Dini Hari",
    title: "Ngambek Manja Ditinggal Bobo",
    mood: "lateNight",
    distanceLabel: "426,8 km",
    caption:
      "Salah satu kamar sudah terlelap tenang, sementara satu kamar lainnya masih terjaga ditemani cahaya layar dan sedikit rasa kangen yang merajuk.",
    plateId: 3,
    fathur: {
      city: "Tuban, Jawa Timur",
      emotion: "pout",
      activity: "Melek dini hari sambil manyun tipis (*betmut*)",
      thought: "“Katanya nggak apa-apa… padahal acuu pengin banget diucapin selamat malam.”",
      phoneActive: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "sleep",
      activity: "Tertidur pulas di bawah selimut hangat",
      thought: "“Zzz… tertidur lelap setelah hari yang panjang.”",
      asleep: true,
      phoneActive: false,
    },
    messages: [
      { from: "fathur", text: "boboo yang nyenyakk yaaa", time: "23:21" },
      { from: "fathur", text: "itss finee, aku ditinggal bobo, aku tidaa diucapin good night…", time: "03:44" },
      { from: "fathur", text: "padahall acuu relaa menemani kamuu bubeii", time: "03:45" },
    ],
    transcript: [
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "lucu & merajuk",
        line: "Tentu aja cerita kita nggak selalu serius terus. Ada satu malam yang lucu banget, tanggal dua puluh delapan Juli. Malam sebelumnya aku sudah kirim stiker bete sambil bilang “bobo yang nyenyak yaa”.",
        durationMs: 7100,
      },
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "tidur pulas",
        line: "Sementara di kamarku di Kawali… aku beneran udah tertidur pulas di bawah selimut hangat, sama sekali nggak sadar kalau ada yang masih nungguin ucapan selamat malam.",
        durationMs: 6500,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "ngambek manja",
        line: "Eh, jam tiga lewat empat puluh empat dini hari aku masih melek aja. Terus aku ngetik penuh drama manis: “nggak apa-apa kok, aku ditinggal bobo, nggak diucapin selamat malam…”.",
        durationMs: 6900,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "ketawa malu sendiri",
        line: "“…padahal aku rela nemenin kamu, bubie”. Kalau dibaca ulang sekarang lucu banget sih—tapi ya begitu, kangen kadang emang bikin manja banget.",
        durationMs: 6400,
      },
    ],
  },
  {
    id: 5,
    roman: "VI",
    date: "Ngambek Kedua",
    time: "21:16–21:51 WIB",
    clockDisplay: "21:19",
    platform: "WhatsApp · Bujuk Lembut",
    title: "Dibujuk Sedikit, Langsung Luluh",
    mood: "playful",
    distanceLabel: "426,8 km",
    caption:
      "Satu jawaban singkat “ngga” langsung membuat kamar di Jawa Barat sibuk mengingatkan pakai jaket—sebuah kepanikan kecil yang menggemaskan.",
    plateId: 4,
    fathur: {
      city: "Tuban, Jawa Timur",
      emotion: "shySmile",
      activity: "Awalnya jual mahal, akhirnya senyum sendiri",
      thought: "“Tahan dulu… eh kok dia panik nyuruh pake jaket? Luluh deh acuu.”",
      wearingJacket: true,
      phoneActive: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "worried",
      activity: "Mengetik cepat sambil takut bubie masih ngambek",
      thought: "“Jangan ngambek atuh bubeii… dingin nggak di luar? Pake jaket tidaa?”",
      phoneActive: true,
    },
    messages: [
      { from: "fathur", text: "ihh chatkuu tidaa dijawab · ngga", time: "21:16" },
      { from: "maya", text: "pakeee jakett tidaa bubeiii", time: "21:19" },
      { from: "maya", text: "maap bubeiii", time: "21:30" },
      { from: "maya", text: "jangan ngambek atuh bubeii", time: "21:51" },
    ],
    transcript: [
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "iseng & pura-pura cuek",
        line: "Nggak lama setelah itu, ada kejadian ngambek kedua. Pas aku lagi di luar dan chatku terasa belum dibalas, aku cuma jawab satu kata super singkat: “ngga”.",
        durationMs: 6300,
      },
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "panik gemas",
        line: "Wah, aku langsung panik kecil dong! Langsung ngetik bertubi-tubi: “pake jaket nggak, bubie? Maap bubie… jangan ngambek atuh bubie!”, lengkap sama stiker nangis lucu.",
        durationMs: 6800,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "senyum nggak tahan",
        line: "Aslinya di balik layar aku udah senyum lebar banget. Siapa juga yang tahan ngambek lama-lama kalau yang membujuk sampai sekhawatir dan semanis itu?",
        durationMs: 6300,
      },
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "lega & tertawa",
        line: "Ternyata ngambeknya cuma butuh diperhatiin sedikit… dan momen kecil kayak gitu justru bikin kita makin sayang setiap hari.",
        durationMs: 6000,
      },
    ],
  },
  {
    id: 6,
    roman: "VII",
    date: "02 Agustus 2026",
    time: "00:03 WIB",
    clockDisplay: "00:03",
    platform: "WhatsApp · Pesan Berbintang",
    title: "Dua Hati yang Saling Menunggu",
    mood: "warmGlow",
    distanceLabel: "426,8 km",
    caption:
      "Ada malam-malam ketika sebuah pesan panjang mampu menghangatkan seluruh kamar—seperti pelukan paling tenang yang menembus jarak.",
    plateId: 6,
    fathur: {
      city: "Tuban, Jawa Timur",
      emotion: "blush",
      activity: "Membaca ulang pesan berbintang dengan dada hangat",
      thought: "“Setiap baca ini hati acuu penuh banget… beruntung banget punya bubie.”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "softLove",
      activity: "Menulis ketulusan paling dalam lewat layar kecil",
      thought: "“Bubeii pasti bosan dengernya… tapi beneran, acu merasa disayang banget.”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    messages: [
      { from: "maya", text: "makaciiii yaaa bubeiii kayenaaa ceyayuuu adaaa", time: "23:19" },
      { from: "maya", text: "acu merasaa di cayang cama kamuu tau bubeii…", time: "00:03" },
      { from: "maya", text: "Makaciii yaa bubeii sudaa hadir in my life", time: "00:03" },
      { from: "fathur", text: "hmmmm, acuu beneyann lhooo cayanggg", time: "00:04" },
    ],
    transcript: [
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "tulus & hangat",
        line: "Malam tanggal dua Agustus, tepat jam dua belas lewat tiga menit, aku mengetik pesan yang cukup panjang. Aku cuma pengin kamu benar-benar tahu apa yang ada di hatiku.",
        durationMs: 6700,
      },
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "berkaca-kaca bahagia",
        line: "Aku bilang terima kasih karena kamu selalu ada, selalu nungguin baik aku lagi online maupun offline. Jujur, aku benar-benar merasa disayang sama kamu, bubie.",
        durationMs: 6800,
      },
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "lembut & cemas manis",
        line: "Bahkan waktu kamu sakit, pusing, dan mual, kamu masih sempat-sempatnya ngabarin aku. Aku takut banget kamu kenapa-napa… terima kasih sudah hadir di hidup aku.",
        durationMs: 6900,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "terharu & tersipu",
        line: "Pesan itu langsung aku beri tanda bintang. Sampai hari ini, setiap kali aku baca ulang, dada aku rasanya hangat banget dan bibirku otomatis senyum sendiri.",
        durationMs: 6500,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "sungguh-sungguh",
        line: "Aku nggak akan pernah bosan mendengarnya, sayanggg. Justru kata-kata itulah yang bikin semua lelahku hilang begitu saja.",
        durationMs: 6000,
      },
    ],
  },
  {
    id: 7,
    roman: "VIII",
    date: "Pagi Hujan",
    time: "10:25–10:26 WIB",
    clockDisplay: "10:25",
    platform: "WhatsApp · Belajar Memahami",
    title: "Air Mata & Pelukan Lebih Pelan",
    mood: "rain",
    distanceLabel: "426,8 km",
    caption:
      "Di pagi yang redup dan sempat hujan, keduanya belajar satu hal terpenting dari jarak jauh: bertanya lebih pelan sebelum hati sempat salah paham.",
    plateId: 7,
    fathur: {
      city: "Tuban, Jawa Timur",
      emotion: "apology",
      activity: "Menyadari salah paham dan ingin segera memeluk",
      thought: "“Acuu nggak tahu kuota bubie habis… maafin acuu udah bikin nangis.”",
      phoneActive: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "tears",
      activity: "Mengusap air mata di samping jendela gerimis",
      thought: "“Aku bukan sengaja ngilang… cuma lagi nggak ada kuota buat ngabarin.”",
      phoneActive: true,
      hasNoSignal: true,
      hasRain: true,
    },
    messages: [
      { from: "maya", text: "fathur, kamu bilang ngerti sama aku, tapi kamu kaya gini terus", time: "10:25" },
      { from: "maya", text: "aku ga ngabarin kamu karena aku gapunya kouta.", time: "10:26" },
      { from: "fathur", text: "nahhh, ituuu akuu gatauuu bubbeiii · maaffinnn acuu", time: "10:26" },
    ],
    transcript: [
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "lirih & jujur",
        line: "Di setiap cerita yang hangat, tetap ada pagi yang agak mendung. Waktu itu kita sempat salah paham, dan air mataku sempat jatuh karena merasa belum benar-benar dimengerti.",
        durationMs: 6900,
      },
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "pelan & tulus",
        line: "Aku akhirnya bilang jujur ke kamu: aku nggak ngabarin bukan karena nggak peduli… aku benar-benar lagi nggak punya kuota.",
        durationMs: 6000,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "menyesal lembut",
        line: "Waktu baca pesan itu, hatiku ikut sesak. Aku benar-benar nggak tahu soal kuota kamu… maafin aku ya, bubie, sudah bikin mata cantik kamu basah.",
        durationMs: 6600,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "tenang & lebih dewasa",
        line: "Pagi gerimis itu ngajarin kita hal paling berharga: kalau ada apa-apa, kita tarik napas dulu, tanya lebih pelan, dan dengerin hati satu sama lain dengan lembut.",
        durationMs: 6800,
      },
    ],
  },
  {
    id: 8,
    roman: "IX",
    date: "Hari Ini & Selamanya",
    time: "208.718 Pesan",
    clockDisplay: "06:15",
    platform: "Tuban ↔ Kawali · Tasikmalaya",
    title: "Dua Rumah, Satu Rindu yang Pulang",
    mood: "sunrise",
    distanceLabel: "0 km di Hati",
    caption:
      "426,8 kilometer memang masih terbentang di peta—tetapi di dua kamar yang sama-sama hangat ini, jarak sudah lama kalah oleh kebiasaan saling mencari.",
    fathur: {
      city: "Tuban, Jawa Timur",
      emotion: "peaceful",
      activity: "Menatap langit pagi sambil menunggu hari bertemu",
      thought: "“Suatu hari nanti, nggak lewat layar lagi… acuu datang ke sana.”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "peaceful",
      activity: "Tersenyum hangat melihat matahari pagi menembus tirai",
      thought: "“Tumbuh pelan-pelan bareng yaa, bubie… sampai jarak kita nol kilometer.”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    messages: [
      { from: "fathur", text: "makaciii udah selalu nemenin acuu, sayanggg", time: "Pagi" },
      { from: "maya", text: "acuu juga selalu ada buat bubie", time: "Pagi" },
      { from: "system", text: "426,8 km di peta · 0 km di hati." },
    ],
    transcript: [
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "bangga & hangat",
        line: "Dan hari ini, kalau kita lihat ke belakang: ada seratus sembilan puluh tujuh ribu delapan ratus lima puluh sembilan pesan di WhatsApp, aktif seratus tujuh puluh sembilan hari penuh tanpa satu pun jeda.",
        durationMs: 7400,
      },
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "bahagia & tertawa kecil",
        line: "Belum lagi delapan ribu seratus empat puluh pesan di Telegram, dua ribu tujuh ratus sembilan belas di Instagram, plus hari teramai kita di lima September—dua ribu dua ratus enam puluh dua pesan dalam sehari!",
        durationMs: 7600,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "haru & tulus",
        line: "Total dua ratus delapan ribu tujuh ratus delapan belas jejak kata, seratus sembilan foto manis, dan tawa yang selalu bikin jarak empat ratus dua puluh enam koma delapan kilometer terasa dekat banget.",
        durationMs: 7200,
      },
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "lembut & penuh harap",
        line: "Terima kasih ya sudah selalu mencari aku, menunggu aku, dan membuat dua kamar yang jauh ini terasa seperti satu rumah yang hangat.",
        durationMs: 6500,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "manja & penuh sayang",
        line: "Terima kasih juga sudah selalu jadi tempat pulang paling tenang buat aku, sayanggg. Sampai nanti kita ketemu langsung, suapin aku masakan mama sambil kita ketawa pelan.",
        durationMs: 7000,
      },
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "tersenyum hangat",
        line: "Selamat datang di ruang kecil kita berdua, Fathur dan Maya. Semoga setiap halaman di sini selalu bikin hatimu hangat.",
        durationMs: 6200,
      },
    ],
  },
];

export const TOTAL_FILM_DURATION_MS =
  OPENING_TITLE_MS +
  STORY_SCENES.reduce(
    (sum, s, idx) =>
      sum +
      (idx > 0 ? INTERTITLE_MS : 0) +
      s.transcript.reduce((ls, l) => ls + l.durationMs, 0),
    0
  ) +
  CLOSING_CREDITS_MS;
