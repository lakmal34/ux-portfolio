import { lazy, Suspense, useEffect } from "react";
import { createBrowserRouter, Outlet, ScrollRestoration, useLocation } from "react-router";
import { Home } from "./pages/Home";
import { getCaseStudyBySlug } from "./content/caseStudyContent";

const About = lazy(() => import("./pages/About").then((m) => ({ default: m.About })));
const CaseStudyDetail = lazy(() => import("./pages/CaseStudyDetail").then((m) => ({ default: m.CaseStudyDetail })));
const NotFound = lazy(() => import("./pages/NotFound").then((m) => ({ default: m.NotFound })));

const SITE = "Lakmal Kaviratne — UX & Product Designer";

function titleFor(pathname: string): string {
  if (pathname === "/") return SITE;
  if (pathname === "/about") return `About — ${SITE}`;
  const match = pathname.match(/^\/case-study\/(.+)$/);
  if (match) {
    const study = getCaseStudyBySlug(decodeURIComponent(match[1]));
    if (study) return `${study.title} — ${SITE}`;
  }
  return `Page not found — ${SITE}`;
}

function RootLayout() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = titleFor(pathname);
  }, [pathname]);
  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-black focus:text-white focus:px-4 focus:py-2 focus:text-sm">Skip to content</a>
      <ScrollRestoration />
      <Suspense fallback={<div className="min-h-screen bg-white" aria-busy="true" />}>
        <Outlet />
      </Suspense>
    </>
  );
}

export const router = createBrowserRouter([
  {
    Component: RootLayout,
    children: [
      { path: "/", Component: Home },
      { path: "/about", Component: About },
      { path: "/case-study/:id", Component: CaseStudyDetail },
      { path: "*", Component: NotFound },
    ],
  },
]);
