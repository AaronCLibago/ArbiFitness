import { Activity, ArrowRight, Users, Zap } from "lucide-react";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";

const features = [
  {
    icon: Activity,
    title: "Custom Plans",
    desc: "Tailored training blocks that adapt to your progress, schedule, and recovery to keep momentum high."
  },
  {
    icon: Zap,
    title: "Expert Guidance",
    desc: "Science-backed coaching with clear form cues and progressive overload strategies that actually stick."
  },
  {
    icon: Users,
    title: "Real Support",
    desc: "Accountability and communication that keep you moving on days motivation is low."
  }
];

export default function HomePage() {
  return (
    <div className="bg-transparent">
      <section className="relative isolate flex min-h-[86vh] items-center overflow-hidden py-20">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://picsum.photos/1920/1080"
            alt="Gym background"
            className="h-full w-full scale-105 object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(249,115,22,0.22),transparent_40%)]" />
        </div>

        <div className="section-shell text-center">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand-400">101% Dedication</p>
          </Reveal>
          <Reveal delayMs={120}>
            <h1 className="mt-4 [font-family:var(--font-heading)] text-6xl uppercase leading-[0.9] text-white sm:text-7xl md:text-8xl">
              Build A Body
              <br />
              <span className="bg-gradient-to-r from-brand-300 via-brand-500 to-brand-700 bg-clip-text text-transparent">
                That Performs
              </span>
            </h1>
          </Reveal>
          <Reveal delayMs={220}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
              Expert personal training designed to improve strength, endurance, and confidence for every stage of your fitness journey.
            </p>
          </Reveal>
          <Reveal delayMs={320}>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="/contact" size="lg">
                Book a Session
              </Button>
              <Button href="/services" size="lg" variant="secondary">
                View Services
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24">
        <div className="section-shell">
          <Reveal className="mb-14 text-center">
            <h2 className="[font-family:var(--font-heading)] text-5xl uppercase text-white">Why Train With Arbi</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              We do not just count reps. We engineer sustainable habits that drive measurable progress.
            </p>
          </Reveal>
          <div className="grid gap-8 md:grid-cols-3">
            {features.map((feature, idx) => (
              <Reveal key={feature.title} delayMs={idx * 120}>
                <article className="surface interactive-card p-8">
                  <div className="mb-5 inline-flex rounded-2xl bg-brand-500/10 p-3 text-brand-400">
                    <feature.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                  <p className="mt-3 text-slate-400">{feature.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-slate-800/80 bg-slate-900/50 py-24">
        <div className="absolute -right-20 top-0 h-72 w-72 animate-float-slow rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-72 w-72 animate-float-slow rounded-full bg-brand-700/20 blur-3xl" />

        <div className="section-shell relative z-10 text-center">
          <Reveal>
            <h2 className="[font-family:var(--font-heading)] text-5xl uppercase text-white sm:text-6xl">Ready To Crush Your Goals?</h2>
          </Reveal>
          <Reveal delayMs={120}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
              The best time to start building a stronger version of yourself is right now.
            </p>
          </Reveal>
          <Reveal delayMs={220}>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Button href="/services" variant="outline" size="lg">
                Start Online Coaching
              </Button>
              <Button href="/contact" size="lg">
                Send an Inquiry <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
