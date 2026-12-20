export interface SongTrack {
  id: string;
  youtubeId: string;
  title: string;
  artist: string;
  moodNote: string;
  url: string;
}

export const PLAYLIST: SongTrack[] = [
  {
    id: "kasih-putih",
    youtubeId: "CVEPAN2eLYg",
    title: "Kasih Putih",
    artist: "Glenn Fredly",
    moodNote: "Hangat & abadi — pas untuk membaca surat dan mengenang awal cerita.",
    url: "https://youtu.be/CVEPAN2eLYg",
  },
  {
    id: "laksana-surgaku",
    youtubeId: "sWqCU0cL-mw",
    title: "Laksana Surgaku",
    artist: "Dudy Oris",
    moodNote: "Tenang & penuh rasa — pas untuk menemani film Dua Rumah dan malam rindu.",
    url: "https://youtu.be/sWqCU0cL-mw",
  },
];
