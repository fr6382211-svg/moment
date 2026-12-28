import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { PLAYLIST, type SongTrack } from "../data/playlist";

interface MusicContextValue {
  tracks: SongTrack[];
  trackIndex: number;
  currentTrack: SongTrack;
  isPlaying: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  mode: "audio";
  togglePlay: () => void;
  startPlaying: () => void;
  selectTrack: (idx: number, autoPlay?: boolean) => void;
  nextTrack: () => void;
  prevTrack: () => void;
  setVolume: (v: number) => void;
  seekTo: (sec: number) => void;
}

const MusicContext = createContext<MusicContextValue | null>(null);

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(55);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const trackIndexRef = useRef(0);
  const shouldPlayRef = useRef(false);

  trackIndexRef.current = trackIndex;

  useEffect(() => {
    const audio = new Audio(PLAYLIST[0].src);
    audio.preload = "metadata";
    audio.volume = 0.55;
    audioRef.current = audio;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onTimeUpdate = () => setCurrentTime(audio.currentTime || 0);
    const onLoadedMetadata = () => setDuration(audio.duration || 0);
    const onEnded = () => {
      const next = (trackIndexRef.current + 1) % PLAYLIST.length;
      setTrackIndex(next);
      shouldPlayRef.current = true;
      audio.src = PLAYLIST[next].src;
      audio.currentTime = 0;
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    };

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.pause();
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
      audioRef.current = null;
    };
  }, []);

  const startPlaying = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    shouldPlayRef.current = true;
    audio.play().catch(() => {
      setIsPlaying(false);
    });
  }, []);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      shouldPlayRef.current = false;
      audio.pause();
    } else {
      shouldPlayRef.current = true;
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    }
  }, [isPlaying]);

  const selectTrack = useCallback((idx: number, autoPlay = true) => {
    const wrapped = (idx + PLAYLIST.length) % PLAYLIST.length;
    setTrackIndex(wrapped);
    setCurrentTime(0);
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = PLAYLIST[wrapped].src;
    audio.currentTime = 0;
    shouldPlayRef.current = autoPlay;
    if (autoPlay) {
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, []);

  const nextTrack = useCallback(() => selectTrack(trackIndex + 1, true), [selectTrack, trackIndex]);
  const prevTrack = useCallback(() => selectTrack(trackIndex - 1, true), [selectTrack, trackIndex]);

  const setVolume = useCallback((v: number) => {
    const clamped = Math.max(0, Math.min(100, v));
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped / 100;
    }
  }, []);

  const seekTo = useCallback((sec: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(sec)) return;
    audio.currentTime = Math.max(0, Math.min(audio.duration || sec, sec));
    setCurrentTime(audio.currentTime);
  }, []);

  return (
    <MusicContext.Provider
      value={{
        tracks: PLAYLIST,
        trackIndex,
        currentTrack: PLAYLIST[trackIndex],
        isPlaying,
        volume,
        currentTime,
        duration,
        mode: "audio",
        togglePlay,
        startPlaying,
        selectTrack,
        nextTrack,
        prevTrack,
        setVolume,
        seekTo,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error("useMusic must be used inside MusicProvider");
  return ctx;
}
