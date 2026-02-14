import { Facebook, Instagram, Mail, MapPin, Phone, Twitter } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";

export default function ContactPage() {
  return (
    <div className="py-24">
      <section className="section-shell">
        <Reveal className="mx-auto mb-16 max-w-3xl text-center">
          <h1 className="[font-family:var(--font-heading)] text-6xl uppercase text-white">Book Your Session</h1>
          <p className="mt-5 text-lg text-slate-400">
            Complete the intake form below and we will review your details, BMI profile, and schedule preferences.
          </p>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-3">
          <Reveal className="space-y-8" delayMs={80}>
            <aside className="space-y-8">
              <div className="surface interactive-card p-8">
                <h2 className="mb-7 text-lg font-bold text-white">Contact Information</h2>
                <div className="space-y-7">
                  <div className="flex items-start gap-4">
                    <div className="rounded-xl bg-brand-500/10 p-3 text-brand-400">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-500">Phone</p>
                      <p className="font-semibold text-white">0998 397 1560</p>
                      <p className="text-xs text-slate-500">Mon-Fri 9am-6pm</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="rounded-xl bg-brand-500/10 p-3 text-brand-400">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-500">Email</p>
                      <a href="mailto:info@arbifitness.com" className="font-semibold text-white hover:text-brand-400">
                        info@arbifitness.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="rounded-xl bg-brand-500/10 p-3 text-brand-400">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-500">Location</p>
                      <p className="font-semibold text-white">Cainta, Rizal</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="surface interactive-card p-8 text-center">
                <h3 className="mb-6 text-lg font-bold text-white">Follow The Journey</h3>
                <div className="flex justify-center gap-4">
                  <a href="https://web.facebook.com/ArbiFitness" target="_blank" rel="noopener noreferrer" className="rounded-full bg-slate-950 p-3 text-slate-300 transition hover:scale-110 hover:bg-brand-500 hover:text-white">
                    <Facebook className="h-5 w-5" />
                  </a>
                  <a href="#" className="rounded-full bg-slate-950 p-3 text-slate-300 transition hover:scale-110 hover:bg-brand-500 hover:text-white">
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a href="#" className="rounded-full bg-slate-950 p-3 text-slate-300 transition hover:scale-110 hover:bg-brand-500 hover:text-white">
                    <Twitter className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </aside>
          </Reveal>

          <Reveal className="lg:col-span-2" delayMs={180}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
