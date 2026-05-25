"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from 'lucide-react';
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";
  const solidBg = scrolled || !isHome;

  return (
    <header
      className={
        solidBg
          ? "fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#0f1f3d] shadow-lg"
          : "fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent"
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex flex-col leading-tight">
            <span
              className="text-amber-400 font-bold text-xl tracking-widest uppercase"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Athenaeum
            </span>
            <span className="text-white/60 text-xs tracking-[0.3em] uppercase">
              Museum of Art &amp; History
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const linkClass = isActive
                ? "px-4 py-2 text-sm tracking-wide uppercase font-medium transition-colors duration-200 text-amber-400 border-b border-amber-400"
                : "px-4 py-2 text-sm tracking-wide uppercase font-medium transition-colors duration-200 text-white/80 hover:text-amber-300";
              return (
                <Link key={link.href} href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/visit"
              className="ml-4 bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium px-5 py-2.5 uppercase tracking-wide transition-colors duration-200"
            >
              Buy Tickets
            </Link>
          </nav>

          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-[#0f1f3d] border-t border-white/10">
          <nav className="flex flex-col px-4 py-4 gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const mobileLinkClass = isActive
                ? "px-4 py-3 text-sm tracking-wide uppercase font-medium transition-colors duration-200 text-amber-400 bg-white/5"
                : "px-4 py-3 text-sm tracking-wide uppercase font-medium transition-colors duration-200 text-white/80 hover:text-amber-300 hover:bg-white/5";
              return (
                <Link key={link.href} href={link.href} className={mobileLinkClass}>
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/visit"
              className="mt-3 bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium px-5 py-3 uppercase tracking-wide text-center transition-colors duration-200"
            >
              Buy Tickets
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
