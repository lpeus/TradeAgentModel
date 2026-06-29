import { createRoot } from "react-dom/client";
import { App } from "./components/App";

import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "@mantine/charts/styles.css";

import "./styles.css";
import "./providers/i18n";

const rootEl = document.getElementById("root");
if (!rootEl) {
  throw new Error("Root element #root not found");
}

createRoot(document.getElementById("root")!).render(<App />);
