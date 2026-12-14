import { useEffect, useRef } from "react";
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { SERVICE_ORDER, isServiceSlug } from "./data/services";
import { NavigationProvider } from "./context/NavigationContext";
import { SkipLink } from "./components/SkipLink";
import { Header } from "./components/Header";
import { FullscreenMenu } from "./components/FullscreenMenu";
import { Footer } from "./components/Footer";
import { FloatingContactButton } from "./components/FloatingContactButton";
import { HomePage } from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { AboutPage } from "./pages/AboutPage";
import { ServiceDetailPage } from "./pages/ServiceDetailPage";
import { ContactPage } from "./pages/ContactPage";

const LEGACY_HASH_ROUTES = new Set([
  "inicio",
  "servicios",
  "quienes-somos",
  "contacto",
  ...SERVICE_ORDER,
]);

function LegacyHashRedirect() {
  const { hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!hash) return;
    const target = hash.slice(1);
    if (!LEGACY_HASH_ROUTES.has(target)) return;
    navigate(target === "inicio" ? "/" : `/${target}`, { replace: true });
  }, [hash, navigate]);

  return null;
}

function AppShell() {
  const footerRef = useRef<HTMLElement>(null);

  return (
    <>
      <SkipLink />
      <LegacyHashRedirect />
      <div className="app">
        <Header />
        <FullscreenMenu />
        <main id="main" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/servicios" element={<ServicesPage />} />
            <Route path="/quienes-somos" element={<AboutPage />} />
            <Route path="/contacto" element={<ContactPage />} />
            {SERVICE_ORDER.map((slug) => (
              <Route
                key={slug}
                path={`/${slug}`}
                element={<ServiceDetailPage slug={slug} />}
              />
            ))}
            <Route
              path="/electricidad-residencial"
              element={<Navigate to="/servicios" replace />}
            />
            <Route path="*" element={<FallbackRedirect />} />
          </Routes>
        </main>
        <Footer footerRef={footerRef} />
        <FloatingContactButton footerRef={footerRef} />
      </div>
    </>
  );
}

function FallbackRedirect() {
  const { pathname } = useLocation();
  const maybeSlug = pathname.slice(1);
  if (isServiceSlug(maybeSlug)) {
    return <ServiceDetailPage slug={maybeSlug} />;
  }
  return <Navigate to="/" replace />;
}

export default function App() {
  return (
    <NavigationProvider>
      <AppShell />
    </NavigationProvider>
  );
}
