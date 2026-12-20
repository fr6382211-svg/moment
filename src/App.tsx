import { Navigate, Route, Routes } from "react-router-dom";
import { MainLayout } from "./layouts/MainLayout";
import { DeepTalkPage } from "./pages/DeepTalkPage";
import { DuaRumahPage } from "./pages/DuaRumahPage";
import { GalleryPage } from "./pages/GalleryPage";
import { HomePage } from "./pages/HomePage";
import { LettersPage } from "./pages/LettersPage";
import { MapPage } from "./pages/MapPage";
import { StatsPage } from "./pages/StatsPage";
import { TimelinePage } from "./pages/TimelinePage";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/cerita" element={<DuaRumahPage />} />
        <Route path="/linimasa" element={<TimelinePage />} />
        <Route path="/arsip" element={<GalleryPage />} />
        <Route path="/statistik" element={<StatsPage />} />
        <Route path="/surat" element={<LettersPage />} />
        <Route path="/deep-talk" element={<DeepTalkPage />} />
        <Route path="/peta" element={<MapPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
