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
  /** Optional tone cue shown quietly beside the speaker name */
  tone?: string;
  /** Duration hint in ms when voice narration is muted */
  durationMs?: number;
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
      thought: "“Hmm, coba iseng ah… siapa tahu ketemu yang asik. Eh, 20 tahun? Seru nih!”",
      phoneActive: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "curious",
      activity: "Duduk di pinggir kasur ditemani lampu meja hangat",
      thought: "“Haha, lucu juga nih brondong dari Jatim… baik atau jahil yaa kira-kira?”",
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
        line: "Malam itu aku iseng banget buka chatbot… cuma ngetik dua huruf, “co”. Nggak nyangka yang balas ternyata cewek 20 tahun dari Jawa Barat.",
        durationMs: 4600,
      },
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "ketawa kecil",
        line: "Aku juga tadinya cuma gabut, eh ada anak Tuban baru delapan belas tahun langsung bilang “berondong akuu”… ya aku tanya aja, baik atau jahat nih?",
        durationMs: 4800,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "yakin & gemas",
        line: "Jelas baik hati laaaa… dan dari candaan kecil jam enam lewat lima puluh lima itu, aku mulai pengin kenal kamu lebih jauh.",
        durationMs: 4200,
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
      thought: "“Akhirnya nggak anon lagi! Panggil ‘princesss zhra’ ah biar dia salting hehe.”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "blush",
      activity: "Pura-pura jual mahal padahal ikutan senyum",
      thought: "“Duh, sok kenal banget sih… tapi kok dipanggil princesss zhra jadi gemas yaa.”",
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
        tone: "penasaran",
        line: "Belum dua jam aku udah nggak tahan pengin pindah ke akun asli. Langsung deh aku chat, “haii, tebakk inii ciapaaa”.",
        durationMs: 4200,
      },
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "salting tipis",
        line: "Hihi, aku masih pura-pura jual mahal bilang “gtw, gk knl”… padahal aslinya senyum sendiri. Akhirnya aku bilang, “panggil acuuu zhra”.",
        durationMs: 4500,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "manja & hangat",
        line: "Okeiii princesss zhra… dan lihat tuh pesan tersemat pertama kita: suatu hari nanti aku mau nyobain masakan mama bubie.",
        durationMs: 4200,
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
      thought: "“Sekarang udah di WA… rasanya makin deket. Eh foto profil bubbeii kok ilang!”",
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
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "lembut",
        line: "Setelah dua puluh tiga hari di Telegram, akhirnya kita pindah ke WhatsApp. Pesan pertamaku sesederhana itu… “bubie”.",
        durationMs: 4200,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "bahagia",
        line: "Dan aku langsung balas, “haiii sayanggg!”… eh tapi pas aku lihat, foto profil cantiknya bubie malah hilang. Lucu banget kita malam itu.",
        durationMs: 4400,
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
      thought: "“Jangan tidur dulu Thur… tepat nol-nol, kirim doa paling hangat buat bubbeii!”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "blush",
      activity: "Terharu membaca ucapan tepat di tengah malam",
      thought: "“Tepat jam 00:00… hatiku hangat banget. Makaciii udah jadi bagian dari usia 21 ini.”",
      phoneActive: true,
      hasCakeCandle: true,
      hasHeartGlow: true,
    },
    messages: [
      { from: "fathur", text: "Happy 21st birthday, bubbeiiii!", time: "00:00" },
      { from: "fathur", text: "Welcome to chapter 21, my love. I just want to remind you how incredibly lucky I am to know you.", time: "00:00" },
      { from: "fathur", text: "I’ll always be right here by your side. I love you to the moon and back.", time: "00:00" },
    ],
    transcript: [
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "tulus & berbisik",
        line: "Malam itu aku sengaja nggak tidur duluan biar tepat jam nol-nol aku jadi orang pertama. Happy 21st birthday, bubbeiiii… I love you to the moon and back.",
        durationMs: 5200,
      },
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "terharu",
        line: "Pas layar nyala tepat jam dua belas malam, rasanya kayak kamu lagi duduk di sebelahku… makaciii ya sayanggg, udah hadir di chapter dua puluh satu aku.",
        durationMs: 4900,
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
      thought: "“Itss finee katanya… padahal acuu pengin banget diucapin good night tauuu…”",
      phoneActive: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "sleep",
      activity: "Tertidur pulas di bawah selimut hangat",
      thought: "“Zzz… mimpi indah ditemani capek seharian.”",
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
        tone: "ngambek manja",
        line: "Udah jam tiga empat puluh empat dini hari… aku masih melek aja gara-gara ditinggal bobo nggak diucapin good night. Padahal acuu rela nemenin kamuu tauuu.",
        durationMs: 4900,
      },
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "tidur pulas",
        line: "(Zzz… ketiduran pulas banget, nggak sadar ada si berondong manja lagi betmut di Tuban.)",
        durationMs: 3600,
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
      thought: "“Tahan dulu Thur… eh tapi kok dia panik nyuruh pake jaket? Luluh deh acuu.”",
      wearingJacket: true,
      phoneActive: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "worried",
      activity: "Mengetik cepat sambil takut bubie masih ngambek",
      thought: "“Duh jangan ngambek atuh bubeii… dingin nggak di luar? Pake jaket tidaa?”",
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
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "panik gemas",
        line: "Duh bubeiii jangan ngambek atuh! Tuh udah pake jaket tidaa di luar? Maap bubeiii, aku nggak sengaja…",
        durationMs: 4100,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "senyum tipis",
        line: "Hehe, padahal tadinya cuma mau pura-pura jual mahal jawab “ngga”. Tapi dibujuk semanis itu… ya mana tahan acuu lama-lama ngambek.",
        durationMs: 4400,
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
      thought: "“Setiap baca ini hati acuu rasanya penuh banget… beruntung banget punya bubie.”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "softLove",
      activity: "Menulis ketulusan paling dalam lewat layar kecil",
      thought: "“Bubeii pasti bosen ya dengernya… tapi beneran, acu merasa disayang banget.”",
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
        tone: "penuh rasa",
        line: "Bubeiiii, makaci ya karena selalu ada dan nungguin aku… jujur aku merasa disayang banget sama kamu. Makaciii udah hadir di hidup aku.",
        durationMs: 4900,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "hangat & malu",
        line: "Dada aku langsung hangat banget setiap baca ulang pesan ini… aku nggak akan pernah bosan dengernya, cayanggg. Aku beneran sayang sama kamu.",
        durationMs: 4600,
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
      thought: "“Ya ampun, acuu nggak tahu kuota bubie habis… maafin acuu udah bikin nangis.”",
      phoneActive: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "tears",
      activity: "Mengusap air mata di samping jendela gerimis",
      thought: "“Aku bukan sengaja ngilang… cuma lagi nggak ada kuota buat ngabarin kamu.”",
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
        tone: "berkaca-kaca",
        line: "Fathur… kamu bilang ngerti sama aku, tapi pagi itu aku nggak ngabarin bukan karena cuek. Aku beneran lagi nggak punya kuota…",
        durationMs: 4700,
      },
      {
        speaker: "fathur",
        label: "Fathur · Tuban",
        tone: "menyesal lembut",
        line: "Nahhh, itu aku beneran nggak tahu bubbeiii… maafin acuu yaa udah bikin mata cantik kamu basah. Mulai sekarang acuu bakal tanya lebih pelan.",
        durationMs: 4800,
      },
    ],
  },
  {
    id: 8,
    roman: "IX",
    date: "Hari Ini & Nanti",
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
      thought: "“Suatu hari nanti, nggak lewat layar lagi… acuu datang nyicipin masakan mama bubie.”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "peaceful",
      activity: "Tersenyum hangat melihat matahari pagi menembus tirai",
      thought: "“Sama-sama tumbuh pelan-pelan yaa, bubie… sampai jarak kita akhirnya nol kilometer.”",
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
        tone: "tenang & penuh harap",
        line: "Dua ratus delapan ribu lebih pesan… empat ratus dua puluh enam kilometer. Terima kasih sudah selalu pulang ke aku, sayanggg.",
        durationMs: 4500,
      },
      {
        speaker: "maya",
        label: "Maya · Kawali",
        tone: "hangat tersenyum",
        line: "Sampai nanti jarak kita jadi nol kilometer… selamat datang di arsip kecil kita berdua, bubie.",
        durationMs: 4400,
      },
    ],
  },
];
