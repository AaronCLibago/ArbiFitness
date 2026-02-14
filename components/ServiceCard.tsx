import { Check } from "lucide-react";
import { ServicePackage } from "@/types";
import Button from "./Button";

interface ServiceCardProps {
  pkg: ServicePackage;
}

export default function ServiceCard({ pkg }: ServiceCardProps) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-2 ${
        pkg.isPopular
          ? "border-brand-500/60 bg-slate-900 shadow-[0_15px_40px_-20px_rgba(249,115,22,.9)]"
          : "border-slate-800 bg-slate-900/80"
      }`}
    >
      {pkg.isPopular && (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-brand-500 px-4 py-1 text-xs font-bold uppercase tracking-wide text-white">
          Most Popular
        </span>
      )}

      <div className="mb-6 text-center">
        <h3 className="text-xl font-bold text-white">{pkg.title}</h3>
        <div className="mt-4 flex items-baseline justify-center">
          <span className="text-4xl font-extrabold text-white">{pkg.price}</span>
          <span className="ml-1 text-slate-500">/mo</span>
        </div>
      </div>

      <ul className="mb-8 flex-1 space-y-4">
        {pkg.features.map((feature) => (
          <li key={feature} className="flex items-start">
            <div className="mr-3 mt-0.5 rounded-full bg-brand-500/10 p-1">
              <Check className="h-3 w-3 text-brand-500" />
            </div>
            <span className="text-sm text-slate-300">{feature}</span>
          </li>
        ))}
      </ul>

      <Button variant={pkg.isPopular ? "primary" : "secondary"} fullWidth href="/contact">
        Choose Plan
      </Button>
    </div>
  );
}

