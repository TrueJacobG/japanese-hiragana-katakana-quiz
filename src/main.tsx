import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Navigation from "./components/navigation";
import Quiz, { type Mode } from "./components/quiz";
import "./globals.css";

const MODES: Record<string, Mode> = { "/hiragana": "hiragana", "/katakana": "katakana" };
const mode = MODES[window.location.pathname.replace(/\/$/, "")] ?? "all";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Navigation />
    <Quiz mode={mode} />
  </StrictMode>,
);
