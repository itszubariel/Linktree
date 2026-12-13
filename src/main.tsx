import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import { RedirectScreen } from "./components/redirect/RedirectScreen";
import { redirectFor } from "./data/redirects";
import "./styles/base/index.css";
import "./styles/site/index.css";
import "./styles/themes/index.css";

if ("scrollRestoration" in history) history.scrollRestoration = "manual";

const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("Root element not found");

const redirect = redirectFor(window.location.hostname);

ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    {redirect ? (
      <RedirectScreen target={redirect} />
    ) : (
      <BrowserRouter>
        <App />
      </BrowserRouter>
    )}
  </React.StrictMode>,
);
