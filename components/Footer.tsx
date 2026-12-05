"use client";

export default function Footer() {
  return (
    <footer className="h-[var(--footer-h)] bg-brand-dark border-t border-brand-cream/10">
      <div className="h-full max-w-[1440px] mx-auto px-[var(--gutter)] flex flex-col sm:flex-row items-center justify-between gap-2 text-base tracking-[0.12em] uppercase text-brand-cream/60">
        <span>© 2020 Kshetra Institute of Fine Arts</span>
        <span>Enlightening life through art</span>
      </div>
    </footer>
  );
}
