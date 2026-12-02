import { Outlet, ScrollRestoration } from "react-router";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { SizeSheetProvider } from "./SizeSheet";
import { TabBar } from "./TabBar";

export function Layout() {
  return (
    <SizeSheetProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} style={{ flex: 1, outline: "none" }}>
        <Outlet />
      </main>
      <Footer />
      <TabBar />
      <ScrollRestoration />
    </SizeSheetProvider>
  );
}
