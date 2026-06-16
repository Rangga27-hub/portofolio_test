"use client";

import { useState, useEffect, useCallback } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Skills", href: "#pillars" },
  { label: "Story", href: "#story" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

const SECTION_IDS = ["pillars", "story", "projects", "stack", "contact"];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleNav = useCallback((href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  }, []);

  /* Colour tokens shift with scroll to stay readable on both mesh & light surfaces */
  const logoColor   = scrolled ? "text-[#2A2730]" : "text-[var(--color-text-primary)]";
  const linkBase    = scrolled ? "text-[#5C5568] hover:text-[#2A2730]" : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]";
  const linkActive  = "text-[var(--color-accent)]";
  const cvColor     = scrolled ? "text-[#5C5568] border-[rgba(142,138,160,0.35)] hover:text-[#2A2730] hover:border-[rgba(42,39,48,0.40)]" : "text-[var(--color-text-secondary)] border-[var(--color-card-border)] hover:text-[var(--color-text-primary)] hover:border-white/35";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/88 backdrop-blur-md border-b border-[rgba(142,138,160,0.20)]"
          : "bg-white/8 backdrop-blur-sm"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`font-display font-light text-lg tracking-[0.08em] transition-colors ${logoColor} hover:text-[var(--color-accent)]`}
        >
          Rangga
        </button>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ label, href }) => {
            const id = href.slice(1);
            const isActive = activeSection === id;
            return (
              <li key={href}>
                <button
                  onClick={() => handleNav(href)}
                  aria-current={isActive ? "page" : undefined}
                  className={`text-sm font-medium transition-colors ${
                    isActive ? linkActive : linkBase
                  }`}
                >
                  {label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Download CV — desktop */}
        <a
          href="/cv/rangga-cv.pdf"
          download
          className={`hidden md:inline-flex items-center px-4 py-2 rounded-lg border text-xs font-semibold transition-colors ${cvColor}`}
        >
          Download CV
        </a>

        {/* Mobile hamburger */}
        <button
          className={`md:hidden p-2 transition-colors ${scrolled ? "text-[#5C5568] hover:text-[#2A2730]" : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"}`}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden border-t border-[rgba(142,138,160,0.20)] bg-white/92 backdrop-blur-md">
          <ul className="px-6 py-4 flex flex-col gap-1">
            {NAV_LINKS.map(({ label, href }) => {
              const id = href.slice(1);
              const isActive = activeSection === id;
              return (
                <li key={href}>
                  <button
                    onClick={() => handleNav(href)}
                    aria-current={isActive ? "page" : undefined}
                    className={`w-full text-left py-3 text-base font-medium transition-colors ${
                      isActive ? linkActive : "text-[#5C5568] hover:text-[#2A2730]"
                    }`}
                  >
                    {label}
                  </button>
                </li>
              );
            })}
            <li className="pt-2">
              <a
                href="/cv/rangga-cv.pdf"
                download
                className="block py-3 text-base font-medium text-[#5C5568] hover:text-[#2A2730] transition-colors"
              >
                Download CV
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
