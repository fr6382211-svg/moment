import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { PLAYLIST, type SongTrack } from "../data/playlist";
import { startAmbientMusic, stopAmbientMusic } from "../lib/ambientMusic";

declare global {
  interface Window {
    YT?: {
      Player: new (
        el: HTMLElement | string,
        opts: {
          height?: string | number;
          width?: string | number;
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (e: { target: YTPlayer }) => void;
            onStateChange?: (e: { data: number; target: YTPlayer }) => void;
            onError?: () => void;
          };
        }
      ) => YTPlayer;
      PlayerState?: { ENDED: number; PLAYING: number; PAUSED: number };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  loadVideoById: (id: string) => void;
  setVolume: (v: number) => void;
  destroy: () => void;
}

interface MusicContextValue {
  tracks: SongTrack[];
  trackIndex: number;
  currentTrack: SongTrack;
  isPlaying: boolean;
  volume: number;
  mode: "youtube" | "lofi";
  embedError: boolean;
  togglePlay: () => void;
  selectTrack: (idx: number, autoPlay?: boolean) => void;
  nextTrack: () => void;
  prevTrack: () => void;
  setVolume: (v: number) => void;
  toggleMode: () => void;
}

const MusicContext = createContext<MusicContextValue | null>(null);

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(42);
  const [mode, setMode] = useState<"youtube" | "lofi">("youtube");
  const [embedError, setEmbedError] = useState(false);
  const [ready, setReady] = useState(false);

  const playerHostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const wantPlayRef = useRef(false);
  const trackIndexRef = useRef(0);
  const volumeRef = useRef(42);

  trackIndexRef.current = trackIndex;
  volumeRef.current = volume;

  const initPlayer = useCallback(() => {
    if (!playerHostRef.current || playerRef.current || !window.YT?.Player) return;
    playerRef.current = new window.YT.Player(playerHostRef.current, {
      height: "180",
      width: "320",
      videoId: PLAYLIST[trackIndexRef.current].youtubeId,
      playerVars: {
        autoplay: 0,
        controls: 1,
        modestbranding: 1,
        rel: 0,
        playsinline: 1,
        origin: window.location.origin,
      },
      events: {
        onReady: (e) => {
          setReady(true);
          try {
            e.target.setVolume(volumeRef.current);
            if (wantPlayRef.current) e.target.playVideo();
          } catch {
            // ignore
          }
        },
        onStateChange: (e) => {
          // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
          if (e.data === 1) {
            setIsPlaying(true);
            setEmbedError(false);
          } else if (e.data === 2) {
            setIsPlaying(false);
          } else if (e.data === 0) {
            const next = (trackIndexRef.current + 1) % PLAYLIST.length;
            setTrackIndex(next);
            try {
              e.target.loadVideoById(PLAYLIST[next].youtubeId);
              e.target.playVideo();
            } catch {
              // ignore
            }
          }
        },
        onError: () => {
          setEmbedError(true);
          setIsPlaying(false);
        },
      },
    });
  }, []);

  useEffect(() => {
    if (window.YT?.Player) {
      initPlayer();
      return;
    }
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevReady?.();
      initPlayer();
    };
    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      s.async = true;
      document.head.appendChild(s);
    }
  }, [initPlayer]);

  useEffect(() => {
    return () => {
      stopAmbientMusic();
      try {
        playerRef.current?.destroy();
      } catch {
        // ignore
      }
      playerRef.current = null;
    };
  }, []);

  const togglePlay = useCallback(() => {
    if (mode === "lofi") {
      if (isPlaying) {
        stopAmbientMusic();
        setIsPlaying(false);
      } else {
        startAmbientMusic();
        setIsPlaying(true);
      }
      return;
    }
    const next = !isPlaying;
    wantPlayRef.current = next;
    setIsPlaying(next);
    if (ready && playerRef.current) {
      try {
        if (next) playerRef.current.playVideo();
        else playerRef.current.pauseVideo();
      } catch {
        // ignore
      }
    }
  }, [isPlaying, mode, ready]);

  const selectTrack = useCallback(
    (idx: number, autoPlay = true) => {
      const wrapped = (idx + PLAYLIST.length) % PLAYLIST.length;
      setTrackIndex(wrapped);
      stopAmbientMusic();
      setMode("youtube");
      setEmbedError(false);
      wantPlayRef.current = autoPlay;
      setIsPlaying(autoPlay);
      if (ready && playerRef.current) {
        try {
          playerRef.current.loadVideoById(PLAYLIST[wrapped].youtubeId);
          if (autoPlay) playerRef.current.playVideo();
          else playerRef.current.pauseVideo();
        } catch {
          // ignore
        }
      }
    },
    [ready]
  );

  const nextTrack = useCallback(() => selectTrack(trackIndex + 1, true), [selectTrack, trackIndex]);
  const prevTrack = useCallback(() => selectTrack(trackIndex - 1, true), [selectTrack, trackIndex]);

  const setVolume = useCallback((v: number) => {
    const clamped = Math.max(0, Math.min(100, v));
    setVolumeState(clamped);
    try {
      playerRef.current?.setVolume(clamped);
    } catch {
      // ignore
    }
  }, []);

  const toggleMode = useCallback(() => {
    if (mode === "youtube") {
      try {
        playerRef.current?.pauseVideo();
      } catch {
        // ignore
      }
      setMode("lofi");
      if (isPlaying) startAmbientMusic();
    } else {
      stopAmbientMusic();
      setMode("youtube");
      if (isPlaying && ready && playerRef.current) {
        try {
          playerRef.current.playVideo();
        } catch {
          // ignore
        }
      }
    }
  }, [mode, isPlaying, ready]);

  return (
    <MusicContext.Provider
      value={{
        tracks: PLAYLIST,
        trackIndex,
        currentTrack: PLAYLIST[trackIndex],
        isPlaying,
        volume,
        mode,
        embedError,
        togglePlay,
        selectTrack,
        nextTrack,
        prevTrack,
        setVolume,
        toggleMode,
      }}
    >
      {children}
      {/* Persistent off-screen YouTube audio container (keeps music playing across routes!) */}
      <div className="yt-hidden-host" aria-hidden="true">
        <div ref={playerHostRef} />
      </div>
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error("useMusic must be used inside MusicProvider");
  return ctx;
}
