import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { NEW_YEAR_UNLOCK_ISO, NewYearLockOverlay } from "../components/NewYearLockOverlay";
import { OpeningLetterModal } from "../components/OpeningLetterModal";
import { LOCAL_SEED_ARCHIVE } from "../data/seedData";
import {
  createDeepTalkAnswer,
  createDeepTalkQuestion,
  createLetter,
  createWish,
  loadArchiveData,
  toggleFavoriteAnswer,
} from "../lib/archiveApi";
import type {
  ChatPlate,
  DeepTalkCategory,
  FullArchiveData,
  LetterItem,
  PhotoItem,
} from "../types/archive";

export type LightboxEntry = {
  id: number;
  meta: string;
  title: string;
  story: string;
  src: string;
  alt: string;
  cropClass?: string;
  lines: [string, string][];
};

interface ArchiveContextValue {
  data: FullArchiveData;
  loading: boolean;
  theme: "light" | "dark";
  toggleTheme: () => void;
  refresh: () => Promise<void>;
  openLetter: (letter: LetterItem) => void;
  openLetterById: (id: number) => void;
  openPlateLightbox: (plateId: number) => void;
  openPhotoLightbox: (photoId: number, pool?: PhotoItem[], autoSlideshow?: boolean) => void;
  openIntro: () => void;
  closeIntro: () => void;
  openOpeningLetter: () => void;
  isSiteLocked: boolean;
  addWish: (input: { label: string; message: string; author: string }) => Promise<void>;
  addLetter: (input: {
    title: string;
    excerpt: string;
    body_paragraphs: string[];
    signature: string;
    sender: string;
    tone: "" | "sage" | "rain";
  }) => Promise<void>;
  addDeepTalkAnswer: (input: {
    question_id: number;
    author: "Maya" | "Fathur";
    answer: string;
    mood: string;
  }) => Promise<void>;
  toggleAnswerFavorite: (id: number, current: boolean) => Promise<void>;
  addDeepTalkQuestion: (input: {
    category: DeepTalkCategory;
    question: string;
    subtitle_prompt?: string;
    asked_by: string;
  }) => Promise<void>;
}

const ArchiveContext = createContext<ArchiveContextValue | null>(null);

function plateToEntry(p: ChatPlate): LightboxEntry {
  return {
    id: p.id,
    meta: `Plate ${p.roman} · ${p.display_date}`,
    title: p.title,
    story: p.story,
    src: p.image_url,
    alt: p.title,
    cropClass: p.crop_class,
    lines: p.correspondence_lines,
  };
}

function photoToEntry(p: PhotoItem): LightboxEntry {
  return {
    id: p.id,
    meta: `${p.code} · ${p.display_date}`,
    title: p.title,
    story: p.story,
    src: p.image_url,
    alt: p.title,
    lines: [["Arsip", p.archive_note]],
  };
}

export function ArchiveProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<FullArchiveData>(LOCAL_SEED_ARCHIVE);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("fm_theme");
    return saved === "dark" ? "dark" : "light";
  });

  const [activeLetter, setActiveLetter] = useState<LetterItem | null>(null);
  const [openingLetterOpen, setOpeningLetterOpen] = useState<boolean>(true);
  const [newYearLocked, setNewYearLocked] = useState<boolean>(() => {
    return Date.now() < new Date(NEW_YEAR_UNLOCK_ISO).getTime();
  });
  const [lbList, setLbList] = useState<LightboxEntry[]>([]);
  const [lbIndex, setLbIndex] = useState<number>(0);
  const [lbOpen, setLbOpen] = useState(false);
  const [slideshow, setSlideshow] = useState(false);

  const refresh = useCallback(async () => {
    const loaded = await loadArchiveData();
    setData(loaded);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("fm_theme", theme);
  }, [theme]);

  useEffect(() => {
    if (!lbOpen || !slideshow || lbList.length <= 1) return;
    const t = window.setInterval(() => {
      setLbIndex((i) => (i + 1) % lbList.length);
    }, 2800);
    return () => window.clearInterval(t);
  }, [lbOpen, slideshow, lbList.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveLetter(null);
        setLbOpen(false);
        setSlideshow(false);
      }
      if (lbOpen && lbList.length > 0) {
        if (e.key === "ArrowLeft") setLbIndex((i) => (i - 1 + lbList.length) % lbList.length);
        if (e.key === "ArrowRight") setLbIndex((i) => (i + 1) % lbList.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lbOpen, lbList.length]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }, []);

  const openLetter = useCallback((letter: LetterItem) => setActiveLetter(letter), []);
  const openOpeningLetter = useCallback(() => setOpeningLetterOpen(true), []);
  const closeOpeningLetter = useCallback(() => setOpeningLetterOpen(false), []);
  // Video intro sementara disembunyikan
  const openIntro = useCallback(() => setOpeningLetterOpen(true), []);
  const closeIntro = useCallback(() => setOpeningLetterOpen(false), []);
  const openLetterById = useCallback(
    (id: number) => {
      const found = data.letters.find((l) => l.id === id);
      if (found) setActiveLetter(found);
    },
    [data.letters]
  );

  const openPlateLightbox = useCallback(
    (plateId: number) => {
      setSlideshow(false);
      const entries = data.chatPlates.map(plateToEntry);
      const idx = Math.max(0, data.chatPlates.findIndex((p) => p.id === plateId));
      setLbList(entries);
      setLbIndex(idx);
      setLbOpen(true);
    },
    [data.chatPlates]
  );

  const openPhotoLightbox = useCallback(
    (photoId: number, pool?: PhotoItem[], autoSlideshow = false) => {
      setSlideshow(autoSlideshow);
      const srcPool = pool ?? data.photos;
      const entries = srcPool.map(photoToEntry);
      const idx = Math.max(0, srcPool.findIndex((p) => p.id === photoId));
      setLbList(entries);
      setLbIndex(idx);
      setLbOpen(true);
    },
    [data.photos]
  );

  const addWish = useCallback(
    async (input: { label: string; message: string; author: string }) => {
      const created = await createWish(input, data.source);
      setData((prev) => ({ ...prev, wishes: [...prev.wishes, created] }));
    },
    [data.source]
  );

  const addLetter = useCallback(
    async (input: {
      title: string;
      excerpt: string;
      body_paragraphs: string[];
      signature: string;
      sender: string;
      tone: "" | "sage" | "rain";
    }) => {
      const created = await createLetter(input, data.source);
      setData((prev) => ({ ...prev, letters: [...prev.letters, created] }));
    },
    [data.source]
  );

  const addDeepTalkAnswer = useCallback(
    async (input: {
      question_id: number;
      author: "Maya" | "Fathur";
      answer: string;
      mood: string;
    }) => {
      const created = await createDeepTalkAnswer(input, data.source);
      setData((prev) => ({
        ...prev,
        deepTalkAnswers: [created, ...prev.deepTalkAnswers],
      }));
    },
    [data.source]
  );

  const toggleAnswerFavorite = useCallback(
    async (id: number, current: boolean) => {
      const next = !current;
      await toggleFavoriteAnswer(id, next, data.source);
      setData((prev) => ({
        ...prev,
        deepTalkAnswers: prev.deepTalkAnswers.map((a) =>
          a.id === id ? { ...a, is_favorite: next } : a
        ),
      }));
    },
    [data.source]
  );

  const addDeepTalkQuestion = useCallback(
    async (input: {
      category: DeepTalkCategory;
      question: string;
      subtitle_prompt?: string;
      asked_by: string;
    }) => {
      const created = await createDeepTalkQuestion(input, data.source);
      setData((prev) => ({
        ...prev,
        deepTalkQuestions: [...prev.deepTalkQuestions, created],
      }));
    },
    [data.source]
  );

  const currentLb = lbOpen && lbList.length > 0 ? lbList[lbIndex] : null;

  return (
    <ArchiveContext.Provider
      value={{
        data,
        loading,
        theme,
        toggleTheme,
        refresh,
        openLetter,
        openLetterById,
        openPlateLightbox,
        openPhotoLightbox,
        openIntro,
        closeIntro,
        openOpeningLetter,
        isSiteLocked: openingLetterOpen || newYearLocked,
        addWish,
        addLetter,
        addDeepTalkAnswer,
        toggleAnswerFavorite,
        addDeepTalkQuestion,
      }}
    >
      {children}

      {openingLetterOpen && <OpeningLetterModal onComplete={closeOpeningLetter} />}
      {!openingLetterOpen && newYearLocked && (
        <NewYearLockOverlay
          onReopenLetter={openOpeningLetter}
          onUnlocked={() => setNewYearLocked(false)}
        />
      )}

      {activeLetter && (
        <div className="modal-backdrop" onClick={() => setActiveLetter(null)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <button className="modal-x" onClick={() => setActiveLetter(null)}>
              Tutup
            </button>
            <span className="mono-label accent-label">
              {activeLetter.subtitle} · {activeLetter.display_date}
            </span>
            <h2 style={{ fontSize: "2.15rem", lineHeight: 1.15, margin: "12px 0 26px" }}>
              {activeLetter.title}
            </h2>
            <div className="letter-modal-body">
              {activeLetter.body_paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="letter-modal-sign">{activeLetter.signature}</div>
          </div>
        </div>
      )}

      {currentLb && (
        <div
          className="modal-backdrop"
          onClick={() => {
            setSlideshow(false);
            setLbOpen(false);
          }}
        >
          <div className="modal-sheet exhibition" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-x"
              onClick={() => {
                setSlideshow(false);
                setLbOpen(false);
              }}
            >
              Tutup
            </button>
            <div className="lb-grid">
              <div className="lb-matte">
                <img
                  key={currentLb.src}
                  src={currentLb.src}
                  alt={currentLb.alt}
                  className={currentLb.cropClass}
                />
              </div>
              <div className="lb-info">
                <span className="mono-label accent-label">
                  {currentLb.meta} · {lbIndex + 1} / {lbList.length}
                </span>
                <h3>{currentLb.title}</h3>
                <p>{currentLb.story}</p>
                <div className="correspondence">
                  {currentLb.lines.map(([who, text], i) => (
                    <div className="corr-line" key={i}>
                      <span className="corr-who">{who}</span>
                      {text}
                    </div>
                  ))}
                </div>
                <div className="lb-nav">
                  <button
                    className="text-link"
                    onClick={() =>
                      setLbIndex((i) => (i - 1 + lbList.length) % lbList.length)
                    }
                  >
                    ← Sebelumnya
                  </button>
                  <button
                    className={`text-link lb-slideshow-btn ${slideshow ? "active" : ""}`}
                    onClick={() => setSlideshow((s) => !s)}
                  >
                    {slideshow ? "Jeda Slideshow" : "Putar Slideshow"}
                  </button>
                  <button
                    className="text-link"
                    onClick={() => setLbIndex((i) => (i + 1) % lbList.length)}
                  >
                    Berikutnya →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </ArchiveContext.Provider>
  );
}

export function useArchive() {
  const ctx = useContext(ArchiveContext);
  if (!ctx) throw new Error("useArchive must be used inside ArchiveProvider");
  return ctx;
}
