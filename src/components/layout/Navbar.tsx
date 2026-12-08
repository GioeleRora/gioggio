"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Terminal, FileText } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Projects", href: "/#projects" },
    { label: "About", href: "/#about" },
    { label: "Experience", href: "/#experience" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#08090d]/80 backdrop-blur-lg border-b border-white/[0.06]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-1.5 rounded-lg bg-zinc-900/90 border border-white/[0.08] text-cyan-400 group-hover:border-cyan-500/40 transition-colors">
            <Terminal className="w-4 h-4" />
          </div>
          <span className="font-mono font-semibold text-sm sm:text-base tracking-tight text-zinc-100 group-hover:text-cyan-400 transition-colors">
            gioele<span className="text-cyan-400">.dev</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-white/[0.03] p-1 rounded-full border border-white/[0.06]">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-1.5 rounded-full text-xs font-medium text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Primary Action */}
        <div className="hidden sm:flex items-center">
          <Button href="/cv" size="sm" variant="outline">
            <FileText className="w-3.5 h-3.5 text-cyan-400" />
            <span>CV</span>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 text-zinc-400 hover:text-white md:hidden rounded-lg focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-white/[0.08] bg-[#0c1017]/95 backdrop-blur-xl px-4 pt-3 pb-5 flex flex-col gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-300 hover:text-cyan-400 hover:bg-white/[0.04] transition-colors"
            >
              {link.label}
            </Link>
          ))}

          <div className="pt-2 mt-1 border-t border-white/[0.08]">
            <Button
              href="/cv"
              onClick={() => setMobileMenuOpen(false)}
              size="sm"
              variant="outline"
              className="w-full justify-center"
            >
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>CV</span>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
