import { useEffect } from "react";
import { Outlet, ScrollRestoration } from "react-router";
import { Sprite } from "./components/cip/Sprite";
import { SiteHeader, SiteFooter } from "./components/cip/site";

export default function Layout() {
  // A link to a section of the home page from another page (/#app, /#host) is a fresh page load. React Router
  // puts a fresh page at the position it remembers for the page the visitor just left, the top, and its own
  // jump to the section is a smooth scroll, which the browser drops while the page is still loading. So go
  // to the section directly: once on arrival, and once more when images have loaded and the layout has settled.
  useEffect(() => {
    let id = "";
    try {
      id = decodeURIComponent(window.location.hash.slice(1));
    } catch {
      return;
    }
    if (!id) return;
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    go();
    if (document.readyState === "complete") return;

    // Leave the page where it is if the visitor has already started moving around it.
    let moved = false;
    const onMove = () => { moved = true; };
    const moves = ["wheel", "touchstart", "keydown"] as const;
    moves.forEach((m) => window.addEventListener(m, onMove, { passive: true }));
    const settle = () => { if (!moved) go(); };
    window.addEventListener("load", settle, { once: true });
    return () => {
      window.removeEventListener("load", settle);
      moves.forEach((m) => window.removeEventListener(m, onMove));
    };
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-charcoal-900 antialiased flex flex-col">
      <Sprite />
      <SiteHeader />
      <main className="flex-1" id="main">
        <Outlet />
      </main>
      <SiteFooter />
      <ScrollRestoration />
    </div>
  );
}
