import { Quote } from "lucide-react";
import Reveal from "@/components/Reveal";
import { Testimonial } from "@/types";

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Marathon Runner",
    content:
      "Training with Arbi changed my running game. I shaved 15 minutes off my marathon time and improved durability.",
    image: "https://picsum.photos/100/100?random=1"
  },
  {
    id: 2,
    name: "Mike Ross",
    role: "Software Engineer",
    content:
      "The strength and mobility work fixed my desk-related pain and gave me noticeably better energy throughout the week.",
    image: "https://picsum.photos/100/100?random=2"
  },
  {
    id: 3,
    name: "Jessica Lee",
    role: "Busy Mom",
    content:
      "The online structure gives me flexibility and accountability without forcing a rigid schedule that does not fit family life.",
    image: "https://picsum.photos/100/100?random=3"
  }
];

export default function AboutPage() {
  return (
    <div>
      <section className="section-shell py-24">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900">
              <img
                src="https://picsum.photos/800/1000?grayscale"
                alt="Trainer profile"
                className="h-[560px] w-full object-cover transition duration-500 hover:scale-[1.02]"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950 to-transparent" />
            </div>
          </Reveal>

          <Reveal delayMs={140} className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-400">Meet Your Coach</p>
            <h1 className="[font-family:var(--font-heading)] text-6xl uppercase text-white">Arbi Uayan</h1>
            <p className="inline-flex rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-2 text-sm font-semibold text-brand-300">
              NASM CPT | Strength & Conditioning Specialist
            </p>

            <div className="space-y-4 text-slate-300">
              <p>
                Fitness is not only about lifting more. It is about building a body that lets you perform with consistency and confidence.
              </p>
              <p>
                My coaching philosophy is simple: <strong className="text-white">train smart, move well, and show up with 101% dedication.</strong>
              </p>
              <p>
                From athletes to complete beginners, every program is designed around your reality and long-term goals.
              </p>
            </div>

            <ul className="grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
              <li className="rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3">NASM Certified Personal Trainer</li>
              <li className="rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3">Precision Nutrition Level 1</li>
              <li className="rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3">FMS Functional Movement Screen</li>
              <li className="rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3">CPR/AED Certified</li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-slate-800 bg-slate-900/50 py-20 text-center">
        <Reveal className="section-shell">
          <Quote className="mx-auto h-14 w-14 text-brand-500/70" />
          <p className="mt-5 [font-family:var(--font-heading)] text-6xl uppercase text-white">101% Dedication</p>
          <p className="mt-3 text-xs uppercase tracking-[0.26em] text-slate-500">Training Philosophy</p>
        </Reveal>
      </section>

      <section className="section-shell py-24">
        <Reveal>
          <h2 className="text-center [font-family:var(--font-heading)] text-5xl uppercase text-white">Client Success Stories</h2>
        </Reveal>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {testimonials.map((t, idx) => (
            <Reveal key={t.id} delayMs={idx * 120}>
              <article className="surface interactive-card p-8">
                <div className="mb-5 flex items-center gap-4">
                  <img src={t.image} alt={t.name} className="h-12 w-12 rounded-full object-cover ring-2 ring-brand-500/30" />
                  <div>
                    <h3 className="font-bold text-white">{t.name}</h3>
                    <p className="text-xs uppercase tracking-wide text-brand-400">{t.role}</p>
                  </div>
                </div>
                <p className="text-slate-400">"{t.content}"</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
