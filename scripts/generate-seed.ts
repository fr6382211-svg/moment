import fs from "node:fs";
import path from "node:path";
import {
  SITE_CONFIG,
  CHAT_PLATES,
  TIMELINE_CHAPTERS,
  PHOTOS,
  CHAT_STATS,
  LETTERS,
  TIME_CAPSULES,
  PLACES,
  WISHES,
  DEEP_TALK_QUESTIONS,
} from "../src/data/seedData.ts";

const q = (v: unknown): string => {
  if (v === null || v === undefined) return "null";
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  return "'" + String(v).replace(/'/g, "''") + "'";
};

const j = (v: unknown): string => `${q(JSON.stringify(v))}::jsonb`;
const arr = (v: number[]): string => `ARRAY[${v.join(",")}]::integer[]`;

const lines: string[] = [
  "-- =====================================================================",
  "-- FATHUR & MAYA — SUPABASE SEED DATA (AUTO-GENERATED FROM seedData.ts)",
  "-- Jalankan SETELAH supabase/schema.sql di SQL Editor Supabase.",
  "-- =====================================================================",
  "",
  `insert into public.site_config (id, couple_title, partner_one_name, partner_two_name, partner_one_birthday, partner_two_birthday, origin_timestamp, hero_eyebrow, hero_epigraph, counter_caption, poem_title, poem_subtitle, poem_stanzas, poem_signature, footer_dedication, footer_colophon) values (${[
    q(SITE_CONFIG.id),
    q(SITE_CONFIG.couple_title),
    q(SITE_CONFIG.partner_one_name),
    q(SITE_CONFIG.partner_two_name),
    q(SITE_CONFIG.partner_one_birthday),
    q(SITE_CONFIG.partner_two_birthday),
    q(SITE_CONFIG.origin_timestamp),
    q(SITE_CONFIG.hero_eyebrow),
    q(SITE_CONFIG.hero_epigraph),
    q(SITE_CONFIG.counter_caption),
    q(SITE_CONFIG.poem_title),
    q(SITE_CONFIG.poem_subtitle),
    j(SITE_CONFIG.poem_stanzas),
    q(SITE_CONFIG.poem_signature),
    q(SITE_CONFIG.footer_dedication),
    q(SITE_CONFIG.footer_colophon),
  ].join(", ")}) on conflict (id) do update set hero_eyebrow = excluded.hero_eyebrow, hero_epigraph = excluded.hero_epigraph, counter_caption = excluded.counter_caption, poem_title = excluded.poem_title, poem_subtitle = excluded.poem_subtitle, poem_stanzas = excluded.poem_stanzas, poem_signature = excluded.poem_signature, footer_dedication = excluded.footer_dedication, footer_colophon = excluded.footer_colophon;`,
  "",
];

for (const p of CHAT_PLATES) {
  lines.push(
    `insert into public.chat_plates (id, roman, category, image_url, crop_class, display_date, place_label, title, story, correspondence_lines, sort_order) values (${[
      q(p.id),
      q(p.roman),
      q(p.category),
      q(p.image_url),
      q(p.crop_class),
      q(p.display_date),
      q(p.place_label),
      q(p.title),
      q(p.story),
      j(p.correspondence_lines),
      q(p.sort_order),
    ].join(", ")}) on conflict (id) do update set title = excluded.title, story = excluded.story, correspondence_lines = excluded.correspondence_lines;`
  );
}

lines.push("");
for (const c of TIMELINE_CHAPTERS) {
  lines.push(
    `insert into public.timeline_chapters (roman, display_date, display_time, tag_label, tone, category, title, body, plate_ids, correspondence_lines, quote_text, sort_order) values (${[
      q(c.roman),
      q(c.display_date),
      q(c.display_time),
      q(c.tag_label),
      q(c.tone),
      q(c.category),
      q(c.title),
      q(c.body),
      arr(c.plate_ids),
      c.correspondence_lines ? j(c.correspondence_lines) : "null",
      q(c.quote_text ?? null),
      q(c.sort_order),
    ].join(", ")}) on conflict (roman) do update set title = excluded.title, body = excluded.body, quote_text = excluded.quote_text;`
  );
}

lines.push("");
for (const ph of PHOTOS) {
  lines.push(
    `insert into public.photos (code, category, image_url, display_date, place_label, title, story, archive_note, sort_order) values (${[
      q(ph.code),
      q(ph.category),
      q(ph.image_url),
      q(ph.display_date),
      q(ph.place_label),
      q(ph.title),
      q(ph.story),
      q(ph.archive_note),
      q(ph.sort_order),
    ].join(", ")}) on conflict (code) do update set title = excluded.title, story = excluded.story, image_url = excluded.image_url;`
  );
}

lines.push("");
for (const st of CHAT_STATS) {
  lines.push(
    `insert into public.chat_stats (platform, display_label, total_messages, summary_note, detail_rows, sort_order) values (${[
      q(st.platform),
      q(st.display_label),
      q(st.total_messages),
      q(st.summary_note),
      j(st.detail_rows),
      q(st.sort_order),
    ].join(", ")}) on conflict (platform) do update set total_messages = excluded.total_messages, summary_note = excluded.summary_note, detail_rows = excluded.detail_rows;`
  );
}

lines.push("");
lines.push(
  "insert into public.letters (id, mark, tone, display_date, subtitle, title, excerpt, body_paragraphs, signature, sender, sort_order) values"
);
lines.push(
  LETTERS.map(
    (l) =>
      `  (${[
        q(l.id),
        q(l.mark),
        q(l.tone),
        q(l.display_date),
        q(l.subtitle),
        q(l.title),
        q(l.excerpt),
        j(l.body_paragraphs),
        q(l.signature),
        q(l.sender),
        q(l.sort_order),
      ].join(", ")})`
  ).join(",\n") +
    " on conflict (id) do update set title = excluded.title, excerpt = excluded.excerpt, body_paragraphs = excluded.body_paragraphs;"
);
lines.push(
  "select setval('public.letters_id_seq', (select coalesce(max(id), 1) from public.letters));"
);

lines.push("");
lines.push(
  "insert into public.time_capsules (id, unlock_date, display_date, title, description, sealed_message, sort_order) values"
);
lines.push(
  TIME_CAPSULES.map(
    (t) =>
      `  (${[
        q(t.id),
        q(t.unlock_date),
        q(t.display_date),
        q(t.title),
        q(t.description),
        q(t.sealed_message ?? null),
        q(t.sort_order),
      ].join(", ")})`
  ).join(",\n") + " on conflict (id) do nothing;"
);
lines.push(
  "select setval('public.time_capsules_id_seq', (select coalesce(max(id), 1) from public.time_capsules));"
);

lines.push("");
for (const pl of PLACES) {
  lines.push(
    `insert into public.places (name, region, latitude, longitude, coord_label, image_url, crop_class, description, sort_order) values (${[
      q(pl.name),
      q(pl.region),
      q(pl.latitude),
      q(pl.longitude),
      q(pl.coord_label),
      q(pl.image_url),
      q(pl.crop_class),
      q(pl.description),
      q(pl.sort_order),
    ].join(", ")}) on conflict (name) do update set description = excluded.description, coord_label = excluded.coord_label;`
  );
}

lines.push("");
lines.push(
  "insert into public.wishes (id, label, message, author, linked_letter_id, linked_plate_id, sort_order) values"
);
lines.push(
  WISHES.map(
    (w) =>
      `  (${[
        q(w.id),
        q(w.label),
        q(w.message),
        q(w.author),
        q(w.linked_letter_id ?? null),
        q(w.linked_plate_id ?? null),
        q(w.sort_order),
      ].join(", ")})`
  ).join(",\n") + " on conflict (id) do nothing;"
);
lines.push(
  "select setval('public.wishes_id_seq', (select coalesce(max(id), 1) from public.wishes));"
);

lines.push("");
lines.push(
  "insert into public.deep_talk_questions (id, category, question, subtitle_prompt, asked_by, is_featured, sort_order) values"
);
lines.push(
  DEEP_TALK_QUESTIONS.map(
    (d) =>
      `  (${[
        q(d.id),
        q(d.category),
        q(d.question),
        q(d.subtitle_prompt ?? null),
        q(d.asked_by),
        q(d.is_featured),
        q(d.sort_order),
      ].join(", ")})`
  ).join(",\n") +
    " on conflict (id) do update set question = excluded.question, subtitle_prompt = excluded.subtitle_prompt;"
);
lines.push(
  "select setval('public.deep_talk_questions_id_seq', (select coalesce(max(id), 1) from public.deep_talk_questions));"
);

const outPath = path.resolve("supabase", "seed.sql");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, lines.join("\n") + "\n", "utf8");
console.log(`Generated ${outPath} (${lines.length} lines, ${PHOTOS.length} photos, ${DEEP_TALK_QUESTIONS.length} deep talk questions)`);
