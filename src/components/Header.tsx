import { useEffect, useState } from "react";
import { CAFE_INFO, buildWhatsAppUrl } from "../content";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About Us", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Order", href: "#order" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header className={`header${scrolled ? " header--scrolled" : ""}`}>
        <div className="header__inner">
          <a href="#hero" className="wordmark" aria-label="Still Cafe home">
            {CAFE_INFO.brand}
          </a>

          <nav className="header__nav" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="header__link">
                {item.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="header__cta"
            >
              Order Now
            </a>
          </nav>

          <button
            type="button"
            className="header__burger"
            aria-expanded={drawerOpen}
            aria-controls="site-drawer"
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            <span className="header__bars" aria-hidden="true">
              <span className="header__bar" />
              <span className="header__bar" />
              <span className="header__bar" />
            </span>
          </button>
        </div>
      </header>

      <div
        className={`drawer-scrim${drawerOpen ? " drawer-scrim--open" : ""}`}
        aria-hidden="true"
        onClick={() => setDrawerOpen(false)}
      />

      <aside
        id="site-drawer"
        className={`drawer${drawerOpen ? " drawer--open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!drawerOpen}
      >
        <div>
          <div className="drawer__top">
            <span className="wordmark">{CAFE_INFO.brand}</span>
            <button
              type="button"
              className="drawer__close"
              aria-label="Close navigation"
              onClick={() => setDrawerOpen(false)}
            >
              ×
            </button>
          </div>

          <nav className="drawer__nav" aria-label="Mobile sections">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="drawer__link"
                onClick={() => setDrawerOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div>
          <div className="drawer__info">
            <p>{CAFE_INFO.location}</p>
            <p>Mon – Wed & Fri 10:30 – 17:00 · Sat 09:30 – 16:30 · Sun 12:30 – 17:00</p>
          </div>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="drawer__cta"
            onClick={() => setDrawerOpen(false)}
          >
            Order on WhatsApp
          </a>
        </div>
      </aside>
    </>
  );
}
