"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Training", href: "#training" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

export default function TopNav() {
  const [open, setOpen] = useState(false);

  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-brand-dark/95 backdrop-blur border-b border-brand-gold/20">
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-10 h-10 text-[11px] sm:text-xs tracking-[0.2em] uppercase text-brand-cream/80">
        <span className="hidden sm:inline">~ Enlightening life through art</span>
        <span className="sm:hidden">~ Enlightening life</span>
        <div className="flex items-center gap-4 sm:gap-6">
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-brand-coral transition-colors">FB</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-brand-coral transition-colors">IG</a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-brand-coral transition-colors">YT</a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo("#contact"); }} className="hover:text-brand-coral transition-colors flex items-center gap-1">
            Download Application <span className="text-base leading-none">↓</span>
          </a>
        </div>
      </div>
      <nav className="flex items-center justify-between px-4 sm:px-6 lg:px-10 h-16 sm:h-18 bg-brand-charcoal/80">
        <a href="#home" onClick={(e) => { e.preventDefault(); scrollTo("#home"); }} className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[0.12em] text-brand-cream hover:text-brand-coral transition-colors">
          KSHETRA
        </a>
        <ul className="hidden md:flex items-center gap-8 lg:gap-10 text-base tracking-[0.12em] uppercase text-brand-cream/90">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => { e.preventDefault(); scrollTo(l.href); }}
                className="relative py-1 hover:text-brand-coral transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-brand-cream uppercase text-xs tracking-widest border border-brand-cream/30 px-3 py-1.5 rounded-sm"
          aria-label="Menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-brand-charcoal border-b border-brand-gold/20"
          >
            <ul className="flex flex-col px-4 py-4 gap-3 text-sm tracking-[0.12em] uppercase text-brand-cream/90">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={(e) => { e.preventDefault(); scrollTo(l.href); }} className="block py-2 hover:text-brand-coral">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
