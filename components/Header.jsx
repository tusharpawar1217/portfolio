"use client";

import { useEffect, useState } from "react";
import Nav from "./Nav";
import MobileNav from "./MobileNav";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 w-full framer-header ${
        scrolled ? "scrolled py-2.5 xl:py-3" : "py-3.5 xl:py-4"
      }`}
    >
      <div className="container mx-auto flex justify-between items-center gap-6 px-4 md:px-6">
        {/* Framer-style Logo on left */}
        <a
          href="#hero"
          className="flex items-center gap-3 hover:opacity-90 transition-opacity duration-200 shrink-0"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#ff5500] to-[#ff8524] text-white text-sm font-extrabold tracking-tight shadow-[0_0_20px_rgba(255,85,0,0.45)]">
            TP
          </span>
          <div className="hidden sm:flex flex-col border-l border-white/15 pl-3 gap-0.5 leading-none">
            <span className="text-[11px] font-bold tracking-wide text-white">
              Tushar Pawar
            </span>
            <span className="text-[9px] font-mono tracking-wider text-[var(--muted)] uppercase">
              ML &amp; Full-Stack
            </span>
          </div>
        </a>

        {/* Center Nav */}
        <div className="hidden lg:flex items-center gap-8">
          <Nav />
        </div>

        {/* Far-right Badge + Orange CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.04] text-xs font-medium text-[var(--muted)]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-green" />
            Available
          </span>
          <a href="#contact" className="pill-btn pill-btn-orange text-sm py-2 px-5">
            Let&apos;s Talk
          </a>
        </div>

        {/* Mobile nav trigger */}
        <div className="lg:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
};

export default Header;
