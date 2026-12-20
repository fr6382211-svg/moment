import aiTranscriptRaw from "./aiFilmTranscript.json";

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

const aiTranscript = aiTranscriptRaw as Record<string, SpokenLine[]>;

// Pace AI lines smoothly around ~6.0s-6.8s so the complete 11-chapter film runs ~10m 20s
function getAiLines(roman: string): SpokenLine[] {
  const list = aiTranscript[roman] ?? [];
  return list.map((item) => ({
    ...item,
    durationMs: Math.max(5200, Math.min(6800, Math.round(item.durationMs * 0.78))),
  }));
}

export const OPENING_TITLE_MS = 6500;
export const INTERTITLE_MS = 2600;
export const CLOSING_CREDITS_MS = 12000;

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
    caption: "Dua kamar di bawah langit senja yang sama—sebuah sapaan kecil tanpa nama menyalakan layar di Tuban dan Kawali.",
    plateId: 0,
    fathur: {
      city: "Tuban, Jawa Timur",
      emotion: "curious",
      activity: "Iseng buka @chatbot di kamar",
      thought: "“Iseng ah… siapa tahu ketemu yang seru. Eh, 20 tahun? Asik nih!”",
      phoneActive: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "curious",
      activity: "Duduk santai ditemani lampu meja hangat",
      thought: "“Lucu juga nih brondong dari Jatim… baik atau jahil yaa?”",
      phoneActive: true,
    },
    messages: [
      { from: "fathur", text: "co", time: "18:55" },
      { from: "maya", text: "cewe", time: "18:55" },
      { from: "fathur", text: "18 · aku dari jatim · berondong akuu", time: "18:56" },
      { from: "maya", text: "20 · brondong baik atau jahat ini", time: "18:56" },
      { from: "fathur", text: "baikk hati laaaa", time: "18:56" },
    ],
    transcript: getAiLines("I"),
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
    caption: "Belum sampai dua jam sejak sapaan pertama, layar mereka berpindah ke ruang yang punya nama—dan lampu kamar terasa jauh lebih hangat.",
    plateId: 1,
    fathur: {
      city: "Tuban, Jawa Timur",
      emotion: "happy",
      activity: "Menatap kontak baru sambil senyum sendiri",
      thought: "“Panggil ‘princesss zhra’ ah biar dia salting!”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "blush",
      activity: "Pura-pura jual mahal padahal senyum",
      thought: "“Dipanggil princesss zhra… kok rasanya hangat yaa.”",
      phoneActive: true,
    },
    messages: [
      { from: "fathur", text: "haii · tebakk inii ciapaaa", time: "20:52" },
      { from: "maya", text: "gtw · gk knl", time: "20:52" },
      { from: "maya", text: "panggil acuuu zhra", time: "20:57" },
      { from: "fathur", text: "okeiii princesss zhra", time: "20:57" },
    ],
    transcript: getAiLines("II"),
  },
  {
    id: 2,
    roman: "III",
    date: "03–24 Juni 2026",
    time: "23 Hari Pertama",
    clockDisplay: "21:14",
    platform: "Telegram · 8.140 Pesan",
    title: "Delapan Ribu Seratus Empat Puluh Pesan Pertama",
    mood: "golden",
    distanceLabel: "426,8 km",
    caption: "Dari orang asing di ruang anonim menjadi kabar yang paling ditunggu setiap pagi dan malam—±354 pesan setiap hari.",
    fathur: {
      city: "Tuban, Jawa Timur",
      emotion: "happy",
      activity: "Selalu menunggu balasan dari Kawali",
      thought: "“Tiga ratus lima puluh pesan sehari… tapi nggak pernah bosan.”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "happy",
      activity: "Cerita hal kecil setiap malam",
      thought: "“426,8 km tapi rasanya kayak dekat banget setiap ngobrol.”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    messages: [
      { from: "system", text: "23 hari pertama di Telegram · ±354 pesan/hari" },
      { from: "fathur", text: "selamat pagiii, udah makan belum?", time: "08:12" },
      { from: "maya", text: "udahh bubeiii, kamuu gimana?", time: "08:15" },
      { from: "system", text: "8.140 pesan terkumpul sebelum pindah ke WA." },
    ],
    transcript: getAiLines("III"),
  },
  {
    id: 3,
    roman: "IV",
    date: "25 Juni 2026",
    time: "18:00 WIB",
    clockDisplay: "18:00",
    platform: "WhatsApp · tintakuuuu",
    title: "Pindah ke Rumah Bernama tintakuuuu",
    mood: "golden",
    distanceLabel: "426,8 km",
    caption: "Satu baris kecil muncul di WhatsApp—rumah baru yang kelak menyimpan 197.859 pesan tanpa satu pun hari jeda.",
    plateId: 2,
    fathur: {
      city: "Tuban, Jawa Timur",
      emotion: "softLove",
      activity: "Menyimpan kontak dengan nama paling spesial",
      thought: "“Eh, foto profil cantiknya bubbeii kok hilang?”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "happy",
      activity: "Menyapa duluan dengan panggilan sayang",
      thought: "“Langsung panggil ‘bubie’ biar makin nyaman.”",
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
    transcript: getAiLines("IV"),
  },
  {
    id: 4,
    roman: "V",
    date: "30 Juni 2026",
    time: "00:00 WIB",
    clockDisplay: "00:00",
    platform: "Ulang Tahun ke-21 Maya",
    title: "Nol-Nol di Akhir Juni",
    mood: "birthday",
    distanceLabel: "426,8 km",
    caption: "Di Tuban, Fathur sengaja menahan kantuk sampai jarum jam tepat di angka dua belas—di Kawali, kamar Maya hangat oleh sebuah doa kecil.",
    fathur: {
      city: "Tuban, Jawa Timur",
      emotion: "softLove",
      activity: "Menunggu tepat pukul 00:00",
      thought: "“Jangan tidur dulu… kirim doa paling hangat buat bubie.”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "blush",
      activity: "Terharu membaca ucapan tepat nol-nol",
      thought: "“Ulang tahun ke-21 ku terasa hangat sekali.”",
      phoneActive: true,
      hasCakeCandle: true,
      hasHeartGlow: true,
    },
    messages: [
      { from: "fathur", text: "Selamat ulang tahun ke-21, bubbeiiii!", time: "00:00" },
      { from: "fathur", text: "Betapa beruntungnya aku bisa kenal kamu.", time: "00:00" },
      { from: "fathur", text: "Aku selalu di sisimu, menyayangimu sejauh bulan pergi dan kembali.", time: "00:00" },
    ],
    transcript: getAiLines("V"),
  },
  {
    id: 5,
    roman: "VI",
    date: "28 Juli 2026",
    time: "03:44 WIB",
    clockDisplay: "03:44",
    platform: "WhatsApp · Dini Hari",
    title: "Ngambek Manja Ditinggal Bobo",
    mood: "lateNight",
    distanceLabel: "426,8 km",
    caption: "Satu kamar sudah terlelap pulas, satu kamar lagi masih melek ditemani stiker *betmut* dan rasa kangen yang merajuk.",
    plateId: 3,
    fathur: {
      city: "Tuban, Jawa Timur",
      emotion: "pout",
      activity: "Melek dini hari sambil manyun tipis",
      thought: "“Padahal acuu rela nemenin kamuu bubeii…”",
      phoneActive: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "sleep",
      activity: "Tertidur pulas di bawah selimut hangat",
      thought: "“Zzz… ketiduran pulas setelah hari yang panjang.”",
      asleep: true,
      phoneActive: false,
    },
    messages: [
      { from: "fathur", text: "boboo yang nyenyakk yaaa", time: "23:21" },
      { from: "fathur", text: "itss finee, aku ditinggal bobo, aku tidaa diucapin good night…", time: "03:44" },
      { from: "fathur", text: "padahall acuu relaa menemani kamuu bubeii", time: "03:45" },
    ],
    transcript: getAiLines("VI"),
  },
  {
    id: 6,
    roman: "VII",
    date: "Ngambek Kedua",
    time: "21:16–21:51 WIB",
    clockDisplay: "21:19",
    platform: "WhatsApp · Bujuk Lembut",
    title: "Dibujuk Sedikit, Langsung Luluh",
    mood: "playful",
    distanceLabel: "426,8 km",
    caption: "Satu jawaban singkat “ngga” langsung membuat kamar di Jawa Barat sibuk mengingatkan pakai jaket—kepanikan kecil yang gemas.",
    plateId: 4,
    fathur: {
      city: "Tuban, Jawa Timur",
      emotion: "shySmile",
      activity: "Pura-pura cuek, aslinya senyum lebar",
      thought: "“Dibujuk semanis itu… mana tahan acuu lama-lama.”",
      wearingJacket: true,
      phoneActive: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "worried",
      activity: "Panik gemas mengingatkan pakai jaket",
      thought: "“Jangan ngambek atuh bubeii, pake jaket tidaa?”",
      phoneActive: true,
    },
    messages: [
      { from: "fathur", text: "ihh chatkuu tidaa dijawab · ngga", time: "21:16" },
      { from: "maya", text: "pakeee jakett tidaa bubeiii", time: "21:19" },
      { from: "maya", text: "maap bubeiii", time: "21:30" },
      { from: "maya", text: "jangan ngambek atuh bubeii", time: "21:51" },
    ],
    transcript: getAiLines("VII"),
  },
  {
    id: 7,
    roman: "VIII",
    date: "01–02 Agustus 2026",
    time: "00:03 WIB",
    clockDisplay: "00:03",
    platform: "WhatsApp · Pesan Berbintang",
    title: "Pesan Berbintang yang Bikin Hangat",
    mood: "warmGlow",
    distanceLabel: "426,8 km",
    caption: "Dua malam paling hangat—saat ketulusan tertulis panjang dan terasa seperti pelukan paling tenang menembus jarak.",
    plateId: 6,
    fathur: {
      city: "Tuban, Jawa Timur",
      emotion: "blush",
      activity: "Membaca ulang pesan berbintang",
      thought: "“Dada aku langsung hangat banget setiap baca ini.”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "softLove",
      activity: "Menulis rasa terima kasih yang tulus",
      thought: "“Acu benar-benar merasa disayang sama bubeii.”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    messages: [
      { from: "maya", text: "makaciiii yaaa bubeiii kayenaaa ceyayuuu adaaa", time: "23:19" },
      { from: "maya", text: "acu merasaa di cayang cama kamuu tau bubeii…", time: "00:03" },
      { from: "maya", text: "Makaciii yaa bubeii sudaa hadir in my life", time: "00:03" },
      { from: "fathur", text: "hmmmm, acuu beneyann lhooo cayanggg", time: "00:04" },
    ],
    transcript: getAiLines("VIII"),
  },
  {
    id: 8,
    roman: "IX",
    date: "Pagi Hujan",
    time: "10:25–10:26 WIB",
    clockDisplay: "10:25",
    platform: "WhatsApp · Belajar Memahami",
    title: "Air Mata & Belajar Mendengar Lebih Pelan",
    mood: "rain",
    distanceLabel: "426,8 km",
    caption: "Pagi gerimis yang mengajarkan keduanya satu hal penting: bertanya lebih pelan dan memeluk lebih lembut.",
    plateId: 7,
    fathur: {
      city: "Tuban, Jawa Timur",
      emotion: "apology",
      activity: "Menyadari salah paham soal kuota",
      thought: "“Maafin acuu udah bikin mata cantik kamu basah.”",
      phoneActive: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "tears",
      activity: "Mengusap air mata di samping jendela gerimis",
      thought: "“Aku cuma lagi nggak punya kuota buat ngabarin kamu.”",
      phoneActive: true,
      hasNoSignal: true,
      hasRain: true,
    },
    messages: [
      { from: "maya", text: "fathur, kamu bilang ngerti sama aku, tapi kamu kaya gini terus", time: "10:25" },
      { from: "maya", text: "aku ga ngabarin kamu karena aku gapunya kouta.", time: "10:26" },
      { from: "fathur", text: "nahhh, ituuu akuu gatauuu bubbeiii · maaffinnn acuu", time: "10:26" },
    ],
    transcript: getAiLines("IX"),
  },
  {
    id: 9,
    roman: "X",
    date: "05 Sep & 18 Des 2026",
    time: "208.718 Pesan",
    clockDisplay: "22:40",
    platform: "WA · Telegram · Instagram",
    title: "Hari-Hari Ramai & Seratus Sembilan Foto",
    mood: "evening",
    distanceLabel: "426,8 km",
    caption: "Puncak 2.262 pesan sehari di WhatsApp, 216 pesan di Instagram DM, 15.676 media, dan 109 foto unik manis yang tersimpan rapi.",
    fathur: {
      city: "Tuban, Jawa Timur",
      emotion: "happy",
      activity: "Menyimpan setiap foto & tangkapan layar",
      thought: "“179 dari 179 hari tanpa putus… nggak nyangka seramai ini!”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "happy",
      activity: "Ketawa lihat arsip Reels & Story bareng",
      thought: "“Semua angka itu bukti kalau kita selalu punya tempat pulang.”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    messages: [
      { from: "system", text: "5 September 2026 · Puncak WA: 2.262 pesan/hari" },
      { from: "system", text: "18 Desember 2026 · Puncak IG: 216 pesan/hari" },
      { from: "system", text: "Total: 208.718 pesan · 109 foto unik tersimpan" },
    ],
    transcript: getAiLines("X"),
  },
  {
    id: 10,
    roman: "XI",
    date: "Hari Ini & Nanti",
    time: "06:15 WIB",
    clockDisplay: "06:15",
    platform: "Tuban ↔ Kawali · Tasikmalaya",
    title: "Dua Rumah, Satu Rindu yang Pulang",
    mood: "sunrise",
    distanceLabel: "0 km di Hati",
    caption: "Tasikmalaya–Kawali 22,2 km, Kawali–Tuban 409,8 km, Tasikmalaya–Tuban 426,8 km—tapi di hati sudah lama nol kilometer.",
    fathur: {
      city: "Tuban, Jawa Timur",
      emotion: "peaceful",
      activity: "Menatap langit pagi penuh harap",
      thought: "“Nanti kita ketemu langsung, nyobain masakan mama bubie.”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    maya: {
      city: "Kawali · Tasikmalaya",
      emotion: "peaceful",
      activity: "Tersenyum hangat menyambut pagi",
      thought: "“Dua rumah, satu rindu yang selalu pulang.”",
      phoneActive: true,
      hasHeartGlow: true,
    },
    messages: [
      { from: "fathur", text: "makaciii udah selalu nemenin acuu, sayanggg", time: "06:15" },
      { from: "maya", text: "acuu juga selalu ada buat bubie", time: "06:15" },
      { from: "system", text: "426,8 km di peta · 0 km di hati." },
    ],
    transcript: getAiLines("XI"),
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
