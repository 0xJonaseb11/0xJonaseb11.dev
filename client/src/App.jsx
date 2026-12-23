import { lazy, Suspense, useLayoutEffect } from "react";
import { Navigate, Route, Routes, useLocation, useNavigationType } from "react-router-dom";
import AppHeader from "./components/shared/AppHeader";
import AppFooter from "./components/shared/AppFooter";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectSingle from "./pages/ProjectSingle";
import ErrorPage from "./pages/ErrorPage";

const Resume = lazy(() => import("./pages/Resume"));

export default function App() {
  const { pathname, hash, key } = useLocation();
  const navigation = useNavigationType();
  const reading = hash === "#resume";

  useLayoutEffect(() => {
    const section = document.getElementById(hash.slice(1));
    if (section && !reading) section.scrollIntoView();
    else if (navigation !== "POP" || reading) window.scrollTo(0, 0);
    const title = reading ? "Résumé" : document.querySelector("main h1")?.textContent;
    document.title = pathname === "/" && !reading
      ? "Jonas Sebera | Fullstack Software Engineer"
      : `${title} | Jonas Sebera`;
  }, [pathname, hash, key, navigation, reading]);

  return (
    <>
      <a className="skip" href="#main" onClick={event => {
        event.preventDefault();
        document.getElementById("main").focus();
      }}>Skip to content</a>
      <AppHeader />
      <main id="main" className="wrap" tabIndex={-1}>
        {reading ? (
          <Suspense fallback={<p className="py-12" role="status">Loading résumé…</p>}>
            <Resume />
          </Suspense>
        ) : (
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectSingle />} />
            <Route path="/projects/single-project/:id" element={<ProjectSingle />} />
            <Route path="/contact" element={<Navigate replace to="/#contact" />} />
            <Route path="/about" element={<Navigate replace to="/#experience" />} />
            <Route path="*" element={<ErrorPage />} />
          </Routes>
        )}
      </main>
      {!reading && <AppFooter />}
    </>
  );
}
