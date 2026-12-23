import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import "@fontsource-variable/newsreader/standard.css";
import "@fontsource-variable/newsreader/standard-italic.css";
import "./css/tailwind.css";
import "./css/App.css";
import App from "./App";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
    {import.meta.env.PROD && !["localhost", "127.0.0.1"].includes(window.location.hostname) && <Analytics />}
  </BrowserRouter>
);
