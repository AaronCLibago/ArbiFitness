"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Button from "./Button";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" }
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-slate-700/70 bg-slate-950/80 shadow-xl shadow-black/30 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="section-shell">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="group inline-flex items-center gap-2">
            <Image
              src="/logo.jpg"
              alt="Arbi Fitness logo"
              width={56}
              height={56}
              className="h-12 w-12 rounded-full border border-brand-500/40 object-cover transition group-hover:scale-105"
              priority
            />
            <span className="[font-family:var(--font-heading)] text-3xl uppercase tracking-wide text-white">
              ARBI<span className="text-brand-500">FITNESS</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => {
              const active = pathname === link.path;
              return (
                <Link key={link.name} href={link.path} className="group relative text-sm font-semibold uppercase tracking-wide">
                  <span className={active ? "text-brand-400" : "text-slate-300 transition group-hover:text-white"}>{link.name}</span>
                  <span
                    className={`absolute -bottom-2 left-0 h-0.5 bg-brand-500 transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
            <Button href="/contact" size="sm">
              Book Session
            </Button>
          </nav>

          <button
            type="button"
            className="rounded-lg border border-slate-700 p-2 text-slate-300 md:hidden"
            aria-label="Toggle menu"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={`origin-top border-b border-slate-800/80 bg-slate-950/95 backdrop-blur-md transition-all duration-300 md:hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 overflow-hidden opacity-0"
        }`}
      >
        <div className="section-shell space-y-2 py-4">
          {navLinks.map((link) => {
            const active = pathname === link.path;
            return (
              <Link
                key={link.name}
                href={link.path}
                className={`block rounded-lg px-3 py-3 text-sm font-semibold uppercase tracking-wide transition ${
                  active ? "bg-brand-500/15 text-brand-400" : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-2">
            <Button href="/contact" fullWidth>
              Book a Session
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}


