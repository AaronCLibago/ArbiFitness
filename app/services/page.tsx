import { CheckCircle, MapPin, Smartphone } from "lucide-react";
import Reveal from "@/components/Reveal";

const onlineFeatures = ["Global availability", "Cost effective", "Flexible scheduling"];
const inPersonFeatures = ["Real-time feedback", "Equipment guidance", "High accountability"];

export default function ServicesPage() {
  return (
    <div className="py-24">
      <section className="section-shell">
        <Reveal className="mx-auto mb-16 max-w-3xl text-center">
          <h1 className="[font-family:var(--font-heading)] text-6xl uppercase text-white">Training Services</h1>
          <p className="mt-5 text-lg text-slate-400">
            Choose the setup that fits your lifestyle, schedule, and performance targets.
          </p>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal delayMs={80}>
            <article className="surface interactive-card overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="relative min-h-64">
                  <img
                    src="https://picsum.photos/600/800?grayscale"
                    alt="Online training"
                    className="h-full w-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
                </div>
                <div className="p-8">
                  <div className="mb-5 inline-flex items-center gap-3 text-brand-400">
                    <Smartphone className="h-6 w-6" />
                    <h2 className="text-2xl font-bold text-white">Online Coaching</h2>
                  </div>
                  <p className="text-slate-400">
                    Train at your own gym with a personalized plan, weekly adjustments, and direct coach feedback.
                  </p>
                  <ul className="mt-6 space-y-3 text-sm text-slate-300">
                    {onlineFeatures.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-brand-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delayMs={180}>
            <article className="surface interactive-card overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="order-2 p-8 md:order-1">
                  <div className="mb-5 inline-flex items-center gap-3 text-brand-400">
                    <MapPin className="h-6 w-6" />
                    <h2 className="text-2xl font-bold text-white">In-Person Training</h2>
                  </div>
                  <p className="text-slate-400">
                    Get hands-on instruction, form correction, and focused sessions built around your specific goals.
                  </p>
                  <ul className="mt-6 space-y-3 text-sm text-slate-300">
                    {inPersonFeatures.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-brand-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative order-1 min-h-64 md:order-2">
                  <img
                    src="https://picsum.photos/601/800?grayscale"
                    alt="In-person training"
                    className="h-full w-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
