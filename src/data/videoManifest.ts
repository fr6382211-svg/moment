/**
 * Daftar video .mp4 Pixar 3D yang sudah tersedia di `public/assets/film3d/`.
 * Begitu kamu menyimpan hasil video dari Google Flow / Kling AI / Hailuo AI
 * ke `public/assets/film3d/<nama>.mp4`, cukup tambahkan `<nama>` di Set ini
 * agar Dua Rumah & Film Pembuka otomatis memutar <video> mulus tanpa error 404.
 */
export const AVAILABLE_FILM_VIDEOS = new Set<string>([
  // Contoh setelah file disimpan:
  // "fathur-evening",
  // "maya-evening",
  // "fathur-pout",
  // "maya-birthday",
  // "maya-rain",
  // "maya-sleep",
  // "both-sunrise",
]);

import { assetUrl } from "../lib/assetUrl";

export function getFilmVideoSrc(clipKey: string): string | null {
  return AVAILABLE_FILM_VIDEOS.has(clipKey) ? assetUrl(`/assets/film3d/${clipKey}.mp4`) : null;
}
