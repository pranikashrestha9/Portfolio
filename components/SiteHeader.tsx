"use client";

import { useEffect, useRef, useState } from "react";
import { navItems } from "@/data/portfolio";

export default function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [clock, setClock] = useState("--:--:--");
  const menuOpenRef = useRef(false);

  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kathmandu",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setClock(format.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1080) setMenuOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onDocumentClick = (event: MouseEvent) => {
      if (
        menuOpenRef.current &&
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", onResize);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onDocumentClick);
    return () => {
      window.removeEventListener("resize", onResize);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onDocumentClick);
    };
  }, []);

  return (
    <header className={`site-header${menuOpen ? " nav-open" : ""}`} ref={headerRef}>
      <div className="top-strip">
        <div className="container top-strip-inner">
          <span><span className="status-dot" /> OPEN TO WORK · .NET BACKEND ROLES</span>
          <span className="top-clock">KATHMANDU, NP · {clock} GMT+5:45</span>
        </div>
      </div>
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label="Pranika Shrestha, back to top">
          <span className="brand-mark">PS</span>
          <span className="brand-name">PRANIKA <b>SHRESTHA</b></span>
        </a>
        <nav
          className="site-nav"
          id="site-nav"
          aria-label="Primary navigation"
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) setMenuOpen(false);
          }}
        >
          {navItems.map((item) => (
            <a key={item.code} href={item.href}>
              <span className="nav-num">{item.code}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="cv-btn" href="/Pranika_Shrestha_CV.pdf" download>
            DOWNLOAD CV ↓
          </a>
          <button
            className="menu-btn"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
          >
            <span className="icon-menu" aria-hidden="true">≡</span>
            <span className="icon-close" aria-hidden="true">×</span>
          </button>
        </div>
      </div>
    </header>
  );
}
