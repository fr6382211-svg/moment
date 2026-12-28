import { assetUrl } from "../lib/assetUrl";

export interface SongTrack {
  id: string;
  number: number;
  title: string;
  artist: string;
  src: string;
  moodNote: string;
}

export const PLAYLIST: SongTrack[] = [
  {
    id: "mesra-mesranya-kecil-kecilan",
    number: 1,
    title: "Mesra Mesranya Kecil Kecilan",
    artist: "Sal Priadi",
    src: assetUrl("/assets/audio/mesra-mesranya-kecil-kecilan.mp3"),
    moodNote: "Lagu 1 · Tenang dan hangat — menemani setiap kata yang kubaca pelan.",
  },
  {
    id: "bergema-sampai-selamanya",
    number: 2,
    title: "Bergema Sampai Selamanya",
    artist: "Nadhif Basalamah",
    src: assetUrl("/assets/audio/bergema-sampai-selamanya.mp3"),
    moodNote: "Lagu 2 · Lembut dan dalam — untuk semua momen kebersamaan kita.",
  },
];
