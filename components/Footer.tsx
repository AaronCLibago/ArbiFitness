import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-900/70">
      <div className="section-shell py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="inline-flex items-center gap-3">
              <Image
                src="/logo.jpg"
                alt="Arbi Fitness logo"
                width={52}
                height={52}
                className="h-11 w-11 rounded-full border border-brand-500/40 object-cover"
              />
              <h3 className="[font-family:var(--font-heading)] text-4xl uppercase text-white">
                ARBI<span className="text-brand-500">FITNESS</span>
              </h3>
            </div>
            <p className="mt-4 max-w-xs text-sm text-slate-400">
              101% Dedication. Elevating physical performance through personalized coaching and sustainable progress.
            </p>
            <div className="mt-5 flex gap-4">
              <a href="https://web.facebook.com/ArbiFitness" target="_blank" rel="noopener noreferrer" className="text-slate-400 transition hover:text-brand-400">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-slate-400 transition hover:text-brand-400">
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li><Link href="/" className="hover:text-brand-400">Home</Link></li>
              <li><Link href="/services" className="hover:text-brand-400">Services</Link></li>
              <li><Link href="/about" className="hover:text-brand-400">About</Link></li>
              <li><Link href="/contact" className="hover:text-brand-400">Get Started</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white">Contact</h4>
            <div className="mt-4 space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 text-brand-500" />
                <span>0998 397 1560</span>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 text-brand-500" />
                <a href="mailto:info@arbifitness.com" className="hover:text-white">info@arbifitness.com</a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 text-brand-500" />
                <span>Cainta, Rizal</span>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-10 border-t border-slate-800 pt-7 text-center text-xs uppercase tracking-[0.2em] text-slate-500">
          &copy; {new Date().getFullYear()} Arbi Fitness. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
