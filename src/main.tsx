import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import App from "./App.tsx";
import { LanguageProvider } from "./i18n/LanguageProvider";
import { ui } from "./i18n/ui";

const titles = { en: ui.en.v1.pageTitle, vi: ui.vi.v1.pageTitle };

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LanguageProvider titles={titles}>
      <App />
    </LanguageProvider>
  </StrictMode>
);
