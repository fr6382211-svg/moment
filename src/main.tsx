import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { ArchiveProvider } from "./context/ArchiveContext";
import { MusicProvider } from "./context/MusicContext";
import "./styles/index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <MusicProvider>
        <ArchiveProvider>
          <App />
        </ArchiveProvider>
      </MusicProvider>
    </BrowserRouter>
  </React.StrictMode>
);
