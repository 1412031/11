"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 glass-header border-b border-muted-green/20">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        <Link href="#" className="flex flex-col hover:opacity-80 transition-opacity">
          <span className="text-2xl font-serif italic tracking-tight text-deep-earth">
            Marilena Topalidou
          </span>
          <span className="text-[10px] tracking-[0.3em] text-sage uppercase font-bold">
            Holistic Dermatology
          </span>
        </Link>
        <nav className="hidden lg:flex items-center space-x-12 text-sm tracking-widest uppercase">
          <Link
            className="hover:text-terracotta transition-colors"
            href="#wellness-path"
          >
            Η Φιλοσοφία
          </Link>
          <Link
            className="hover:text-terracotta transition-colors"
            href="#clinical"
          >
            Υπηρεσίες
          </Link>
          <Link
            className="hover:text-terracotta transition-colors"
            href="#the-healer"
          >
            Η Ιατρός
          </Link>
          <Link
            className="bg-sage text-white px-8 py-3 rounded-full hover:bg-terracotta transition-all duration-500 shadow-sm"
            href="#connect"
          >
            Επικοινωνία
          </Link>
        </nav>
        <button
          className="lg:hidden text-sage"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="material-symbols-outlined text-3xl">menu</span>
        </button>
      </div>

      {/* Mobile menu - simple implementation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-b border-muted-green/20 p-6 flex flex-col space-y-4 text-sm tracking-widest uppercase">
          <Link
            className="hover:text-terracotta transition-colors"
            href="#wellness-path"
            onClick={() => setIsMenuOpen(false)}
          >
            Η Φιλοσοφία
          </Link>
          <Link
            className="hover:text-terracotta transition-colors"
            href="#clinical"
            onClick={() => setIsMenuOpen(false)}
          >
            Υπηρεσίες
          </Link>
          <Link
            className="hover:text-terracotta transition-colors"
            href="#the-healer"
            onClick={() => setIsMenuOpen(false)}
          >
            Η Ιατρός
          </Link>
          <Link
            className="text-sage font-bold"
            href="#connect"
            onClick={() => setIsMenuOpen(false)}
          >
            Επικοινωνία
          </Link>
        </div>
      )}
    </header>
  );
}
