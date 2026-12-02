import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

// Self-hosted fonts (bundled into /assets, no Google Fonts request).
// Archivo "standard" includes the width axis used for expanded headlines.
import "@fontsource-variable/archivo/standard.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";

import "./styles/tokens.css";
import "./styles/base.css";

import { Layout } from "./components/Layout";
import { About } from "./routes/About";
import { Home } from "./routes/Home";
import { NotFound } from "./routes/NotFound";
import { Admin, Catalog, Issues, Search, Stores } from "./routes/stubs";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "catalog", Component: Catalog },
      { path: "search", Component: Search },
      { path: "issues", Component: Issues },
      { path: "stores", Component: Stores },
      { path: "about", Component: About },
      { path: "admin", Component: Admin },
      { path: "*", Component: NotFound },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
