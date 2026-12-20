import fs from "node:fs";
import path from "node:path";

// Load .env safely (never commit or log secrets!)
const envPath = path.resolve(process.cwd(), ".env");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const eq = t.indexOf("=");
    if (eq > 0) {
      const k = t.slice(0, eq).trim();
      const v = t.slice(eq + 1).trim();
      if (!process.env[k]) process.env[k] = v;
    }
  }
}

const API_KEY = (
  process.env.TOKEN_AI_LINGKARMAYA_API_KEY ??
  process.env.DEEPSEEK_API_KEY ??
  ""
).trim();
const BASE_URL = (
  process.env.DEEPSEEK_BASE_URL ?? "https://tokenai.lingkarmaya.id"
).replace(/\/+$/, "");
const MODEL = (process.env.DEEPSEEK_MODEL ?? "deepseek-hemat:v4-flash").trim();

if (!API_KEY) {
  throw new Error("Missing TOKEN_AI_LINGKARMAYA_API_KEY / DEEPSEEK_API_KEY in .env");
}

interface ChapterBrief {
  roman: string;
  date: string;
  time: string;
  title: string;
  facts: string;
  lineCount: number;
}

const CHAPTERS: ChapterBrief[] = [
  {
    roman: "I",
    date: "02 Juni 2026",
    time: "18:55 WIB",
    title: "Dua Huruf di Ruang Tanpa Nama",
    facts:
      "Pertama kali ketemu di Anonymous Chat @chatbot Telegram. Fathur (18 tahun, Tuban Jawa Timur) ngetik 'co', Maya (20 tahun, Kawali/Tasikmalaya Jawa Barat) balas 'cewe'. Fathur bilang 'aku dari jatim', 'berondong akuu', 'kiw kiwww'. Maya ketawa nanya 'brondong baik atau jahat ini', Fathur jawab 'baikk hati laaaa'. Nuansa penasaran, ringan, lucu, awal jatuh hati.",
    lineCount: 9,
  },
  {
    roman: "II",
    date: "02 Juni 2026",
    time: "20:52 WIB",
    title: "Pertama Kali Saling Menyebut Nama",
    facts:
      "Baru 1 jam 57 menit setelah anon, pindah ke akun Telegram pribadi Maya ('za'). Fathur ngetik 'haii · tebakk inii ciapaaa', Maya sok jual mahal 'gtw · gk knl'. Akhirnya Maya bilang 'panggil acuuu zhra', Fathur langsung balas 'okeiii princesss zhra'. Mereka cerita tentang Bandung waktu Fathur study kampus (20:58), dan ada pesan tersemat pertama: '1. nyobain macakann mama bubieee'.",
    lineCount: 9,
  },
  {
    roman: "III",
    date: "03–24 Juni 2026",
    time: "Hari-Hari Pertama",
    title: "Delapan Ribu Seratus Empat Puluh Pesan Pertama",
    facts:
      "23 hari pertama di Telegram penuh cerita manis, rata-rata ±354 pesan setiap hari sampai terkumpul 8.140 pesan. Dari orang asing di @chatbot berubah jadi orang yang paling ditunggu kabarnya setiap pagi dan malam. Jarak Tuban ke Kawali/Tasikmalaya 426,8 km nggak kerasa karena selalu saling cerita keseharian.",
    lineCount: 8,
  },
  {
    roman: "IV",
    date: "25 Juni 2026",
    time: "18:00 WIB",
    title: "Pindah ke Rumah Bernama tintakuuuu",
    facts:
      "Pindah dari Telegram ke WhatsApp tanggal 25 Juni 2026 jam 18:00. Muncul baris 'tintakuuuu kini menjadi kontak.'. Maya membuka dengan 'bubie', Fathur balas 'haiii sayanggg'. Maya tanya 'ilang apa loveee', Fathur gemas jawab 'bubbeii tantiknyaa ilang di pp'. Pesan tersemat WA: 'ingetinnn akuuu kalo begitu lagii'.",
    lineCount: 9,
  },
  {
    roman: "V",
    date: "30 Juni 2026",
    time: "00:00 WIB",
    title: "Nol-Nol di Akhir Juni",
    facts:
      "Ulang tahun ke-21 Maya Azahra (lahir 30 Juni). Fathur (lahir 12 April) sengaja tahan ngantuk sampai tepat jam 00:00 WIB biar jadi orang pertama yang ngucapin. Ia menulis ucapan tulus penuh kasih: selamat ulang tahun ke-21 bubbeiiii, betapa beruntungnya bisa kenal Maya, mendoakan semua kebahagiaan dan kesuksesan, selalu berada di sisinya dan menyayanginya sejauh bulan pergi dan kembali (sampaikan semuanya dalam Bahasa Indonesia yang alami dan hangat!).",
    lineCount: 9,
  },
  {
    roman: "VI",
    date: "28 Juli 2026",
    time: "03:44 WIB",
    title: "Ngambek Manja Ditinggal Bobo",
    facts:
      "Momen ngambek lucu pertama. Malam sebelumnya (23:19–23:21) Fathur kirim stiker *betmut* dan bilang 'boboo yang nyenyakk yaaa'. Maya ketiduran pulas. Jam 03:44 dini hari Fathur masih melek dan ngetik manja: 'itss finee, aku ditinggal bobo, aku tidaa diucapin good night… padahall acuu relaa menemani kamuu bubeii'. Lucu, hangat, gemas.",
    lineCount: 8,
  },
  {
    roman: "VII",
    date: "Ngambek Kedua",
    time: "21:16–21:51 WIB",
    title: "Dibujuk Sedikit, Langsung Luluh",
    facts:
      "Momen ngambek lucu kedua. Fathur merasa chatnya belum dijawab lalu jawab singkat 'ngga'. Maya langsung panik gemas nanya 'pakeee jakett tidaa bubeiii', kirim stiker nangis lucu, bilang 'maap bubeiii', dan 'jangan ngambek atuh bubeii'. Akhirnya Fathur senyum dan luluh seketika.",
    lineCount: 8,
  },
  {
    roman: "VIII",
    date: "01–02 Agustus 2026",
    time: "00:03 WIB",
    title: "Pesan Berbintang yang Bikin Hangat",
    facts:
      "Dua malam paling menghangatkan hati. Maya bilang 'makaciiii yaaa bubeiii kayenaaa ceyayuuu adaaa' dan mengirim pesan panjang berbintang pada 02 Agustus 2026 jam 00:03: merasa disayang karena Fathur selalu menunggu baik online/offline, bahkan ikut cemas dan sedih ketika Fathur sakit (pusing, mual) tapi tetap menyempatkan memberi kabar. Fathur membaca ulang pesan itu dengan dada hangat dan senyum penuh rasa syukur.",
    lineCount: 9,
  },
  {
    roman: "IX",
    date: "Pagi Hujan",
    time: "10:25–10:26 WIB",
    title: "Air Mata & Belajar Mendengar Lebih Pelan",
    facts:
      "Satu pagi gerimis ketika sempat terjadi salah paham soal kuota dan air mata Maya sempat jatuh. Maya jujur bilang: 'fathur, kamu bilang ngerti sama aku, tapi kamu kaya gini terus… aku ga ngabarin kamu karena aku gapunya kouta.' Fathur langsung menyesal lembut: 'nahhh, ituuu akuu gatauuu bubbeiii · maaffinnn acuu'. Momen ini bikin mereka tumbuh makin lembut, sabar, dan saling memahami.",
    lineCount: 8,
  },
  {
    roman: "X",
    date: "05 Sep & 18 Des 2026",
    time: "208.718 Pesan",
    title: "Hari-Hari Ramai & Seratus Sembilan Foto",
    facts:
      "Puncak obrolan teramai di WhatsApp tanggal 5 September 2026: 2.262 pesan dalam sehari! Puncak Instagram DM tanggal 18 Desember 2026: 216 pesan (total 2.719 pesan IG, 50 foto, 1 video, 41 share Reels/Story). Total 197.859 pesan WA (179 dari 179 hari aktif tanpa putus, rata-rata 1.105,4 pesan/hari, 15.676 media). Plus 109 foto unik manis yang disimpan rapi.",
    lineCount: 8,
  },
  {
    roman: "XI",
    date: "Hari Ini & Nanti",
    time: "06:15 WIB",
    title: "Dua Rumah, Satu Rindu yang Pulang",
    facts:
      "Jarak di peta: Tasikmalaya ↔ Kawali (Ciamis) 22,2 km, Kawali ↔ Tuban 409,8 km, Tasikmalaya ↔ Tuban 426,8 km. Di hati sudah 0 km. Ending yang super manis, bahagia, hangat, dan penuh harapan untuk suatu hari bertemu langsung, ketawa pelan, dan nyobain masakan mama bubie.",
    lineCount: 9,
  },
];

async function generateChapter(brief: ChapterBrief) {
  const systemPrompt = [
    "Kamu adalah penulis skenario film animasi romantis pendek yang viral di media sosial (gaya hangat, intim, jujur, manis, bikin senyum-senyum sendiri, tidak klise, bukan bahasa robot/AI slop).",
    "Tokoh nyata:",
    "- Fathur (cowo, lahir 12 April, 18 tahun, tinggal di Tuban Jawa Timur, hangat, lucu, sedikit manja, memanggil diri 'aku'/'acuu' dan memanggil Maya 'bubie'/'bubbeiiii'/'sayanggg'/'cayanggg'/'princesss zhra').",
    "- Maya Azahra (cewe, lahir 30 Juni, 20->21 tahun, tinggal di Kawali/Tasikmalaya Jawa Barat, lembut, perhatian, gemas, memanggil diri 'aku'/'acuu' dan memanggil Fathur 'bubeiii'/'bubie'/'sayanggg').",
    "ATURAN WAJIB:",
    "1. Tulis 100% dalam BAHASA INDONESIA yang sangat natural, mengalir seperti obrolan nyata manusia sedang bercerita/saling bicara dalam film pendek.",
    "2. DILARANG memakai kata 'janji' sama sekali.",
    "3. Pertahankan fakta asli tanggal/angka/kutipan chat apa adanya.",
    "4. Pastikan nuansa sangat MANIS, BAHAGIA, HANGAT, dan menyentuh hati.",
    "5. Kembalikan HANYA JSON array valid tanpa markdown fence, berisi tepat " +
      brief.lineCount +
      ' objek: [{"speaker":"fathur"|"maya","tone":"2-3 kata nada suara","line":"kalimat dialog natural 18-32 kata"}]',
  ].join("\n");

  const userPrompt = `Babak ${brief.roman}: "${brief.title}" (${brief.date}, ${brief.time}).\nFakta nyata: ${brief.facts}\nBuatkan tepat ${brief.lineCount} dialog bergantian Fathur dan Maya yang mengalir mulus seperti adegan film pendek viral.`;

  const res = await fetch(`${BASE_URL}/v1/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0.8,
      max_tokens: 6000,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`Chapter ${brief.roman} failed HTTP ${res.status}: ${await res.text()}`);
  }
  const data = (await res.json()) as {
    choices?: Array<{
      finish_reason?: string;
      message?: { content?: string; reasoning_content?: string };
    }>;
  };
  const choice = data.choices?.[0];
  const rawFull = (choice?.message?.content ?? "").replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
  const arrStart = rawFull.indexOf("[");
  const arrEnd = rawFull.lastIndexOf("]");
  if (arrStart === -1 || arrEnd === -1 || arrEnd <= arrStart) {
    throw new Error(`No JSON array in Babak ${brief.roman} (finish=${choice?.finish_reason}, len=${rawFull.length})`);
  }
  const raw = rawFull.slice(arrStart, arrEnd + 1);
  const parsed = JSON.parse(raw) as Array<{
    speaker: "fathur" | "maya";
    tone: string;
    line: string;
  }>;

  // Estimate calm, readable cinematic duration (~6.0s - 7.8s per line -> total >= 10 minutes!)
  return parsed.map((item) => {
    const words = item.line.trim().split(/\s+/).length;
    const durationMs = Math.max(5800, Math.min(8200, Math.round(3200 + words * 195)));
    return {
      speaker: item.speaker === "maya" ? ("maya" as const) : ("fathur" as const),
      label: item.speaker === "maya" ? "Maya · Kawali" : "Fathur · Tuban",
      tone: (item.tone ?? "hangat").trim(),
      line: item.line.replace(/janji/gi, "niat baik").trim(),
      durationMs,
    };
  });
}

async function generateWithRetry(brief: ChapterBrief) {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      return await generateChapter(brief);
    } catch (err) {
      if (attempt === 2) throw err;
      console.log(`  Retrying Babak ${brief.roman} (attempt ${attempt + 1})...`);
    }
  }
  throw new Error(`Failed Babak ${brief.roman}`);
}

async function main() {
  const result: Record<string, Awaited<ReturnType<typeof generateChapter>>> = {};
  const batchSize = 3;
  for (let i = 0; i < CHAPTERS.length; i += batchSize) {
    const slice = CHAPTERS.slice(i, i + batchSize);
    console.log(`Generating batch: ${slice.map((c) => "Babak " + c.roman).join(", ")} via ${MODEL}...`);
    const generated = await Promise.all(slice.map((ch) => generateWithRetry(ch)));
    slice.forEach((ch, idx) => {
      result[ch.roman] = generated[idx];
      const chMs = generated[idx].reduce((a, b) => a + b.durationMs, 0);
      console.log(`  ✓ Babak ${ch.roman}: ${generated[idx].length} lines (${Math.round(chMs / 1000)}s)`);
    });
  }

  let totalLines = 0;
  let totalMs = 7000 + 14000 + (CHAPTERS.length - 1) * 2600;
  for (const ch of CHAPTERS) {
    totalLines += result[ch.roman].length;
    totalMs += result[ch.roman].reduce((a, b) => a + b.durationMs, 0);
  }

  const outPath = path.resolve("src", "data", "aiFilmTranscript.json");
  fs.writeFileSync(outPath, JSON.stringify(result, null, 2) + "\n", "utf8");
  const mins = Math.floor(totalMs / 60000);
  const secs = Math.floor((totalMs % 60000) / 1000);
  console.log(`\nSaved ${outPath}`);
  console.log(`Total: ${CHAPTERS.length} chapters, ${totalLines} AI lines, ${mins}m ${secs}s (${Math.round(totalMs / 1000)}s)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
