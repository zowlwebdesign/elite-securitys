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

const ROUTE_ALIASES: Record<string, string> = {
  inicio: "/",
  servicios: "/servicios",
  "quienes-somos": "/quienes-somos",
  contacto: "/contacto",
  "puertas-de-seguridad": "/puertas-de-seguridad",
  "servicios-electricos-residenciales": "/servicios-electricos-residenciales",
  "electricidad-residencial": "/servicios-electricos-residenciales",
  "energia-solar": "/energia-solar",
  "enegia-solar": "/energia-solar",
  "paneles-solares": "/energia-solar",
};

function LegacyHashRedirect() {
  const { hash, search } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!hash) return;
    const key = hash.slice(1).toLowerCase();
    const target = ROUTE_ALIASES[key];
    if (!target) return;
    navigate(`${target}${search}`, { replace: true });
  }, [hash, search, navigate]);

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
  const { pathname, search } = useLocation();
  const normalized = pathname.replace(/^\/+|\/+$/g, "").toLowerCase();

  if (isServiceSlug(normalized)) {
    return <Navigate to={`/${normalized}${search}`} replace />;
  }
  const aliasTarget = ROUTE_ALIASES[normalized];
  if (aliasTarget) {
    return <Navigate to={`${aliasTarget}${search}`} replace />;
  }
  return <Navigate to={`/${search}`} replace />;
}

export default function App() {
  return (
    <NavigationProvider>
      <AppShell />
    </NavigationProvider>
  );
}
