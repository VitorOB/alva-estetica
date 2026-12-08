import { useEffect, useRef } from "react";
import { Outlet, Route, Routes, useLocation } from "react-router";
import { ui } from "./content/siteConfig";
import { applyHead, findRoute } from "./lib/seo";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { StarterDialog } from "./components/StarterDialog";
import Home from "./pages/Home";
import Tratamentos from "./pages/Tratamentos";
import Tratamento from "./pages/Tratamento";
import Clinica from "./pages/Clinica";
import Avaliacao from "./pages/Avaliacao";
import Contato from "./pages/Contato";
import NotFound from "./pages/NotFound";

function Layout() {
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const firstRender = useRef(true);

  // Ao trocar de página: título, descrição, canônica e JSON-LD; volta ao topo e leva o foco ao conteúdo.
  useEffect(() => {
    applyHead(findRoute(pathname));
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#conteudo" className="btn btn-anil fixed top-3 left-4 z-[70] -translate-y-24 focus:translate-y-0">
        {ui.skipToContent}
      </a>
      <Header />
      <main id="conteudo" ref={mainRef} tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <StarterDialog />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="tratamentos" element={<Tratamentos />} />
        <Route path="tratamentos/:slug" element={<Tratamento />} />
        <Route path="a-clinica" element={<Clinica />} />
        <Route path="avaliacao" element={<Avaliacao />} />
        <Route path="contato" element={<Contato />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
