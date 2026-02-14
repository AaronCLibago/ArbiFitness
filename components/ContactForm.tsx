"use client";

import { AlertCircle, CheckCircle, Send } from "lucide-react";
import React, { useMemo, useState } from "react";
import { BmiClass, BodyTypeEstimate, BookSessionLeadPayload, BookingFormState } from "@/types";
import Button from "./Button";

const INITIAL_FORM_STATE: BookingFormState = {
  fullName: "",
  address: "",
  bodyTypeSelection: "",
  age: "",
  heightCm: "",
  weightKg: "",
  email: "",
  phone: "",
  fitnessGoal: "",
  preferredSchedule: "",
  healthInjuryNotes: ""
};

function calculateBmi(heightCm: number, weightKg: number): number | null {
  if (!Number.isFinite(heightCm) || !Number.isFinite(weightKg) || heightCm <= 0 || weightKg <= 0) {
    return null;
  }

  const heightM = heightCm / 100;
  if (heightM <= 0) return null;
  return weightKg / (heightM * heightM);
}

function getBmiClass(bmi: number): BmiClass {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Overweight";
  return "Obesity";
}

function getBodyTypeEstimate(bmiClass: BmiClass): BodyTypeEstimate {
  if (bmiClass === "Underweight") return "Ectomorph";
  if (bmiClass === "Normal") return "Mesomorph";
  return "Endomorph";
}

export default function ContactForm() {
  const [formState, setFormState] = useState<BookingFormState>(INITIAL_FORM_STATE);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const bmiResult = useMemo(() => {
    const heightCm = Number(formState.heightCm);
    const weightKg = Number(formState.weightKg);
    const bmi = calculateBmi(heightCm, weightKg);
    if (bmi === null) return null;
    const bmiClass = getBmiClass(bmi);
    return {
      value: bmi,
      bmiClass,
      bodyTypeEstimate: getBodyTypeEstimate(bmiClass)
    };
  }, [formState.heightCm, formState.weightKg]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const age = Number(formState.age);
    const heightCm = Number(formState.heightCm);
    const weightKg = Number(formState.weightKg);
    const bmi = calculateBmi(heightCm, weightKg);

    if (bmi === null) {
      setStatus("error");
      setErrorMessage("Please enter valid height and weight values.");
      return;
    }
    if (!formState.bodyTypeSelection) {
      setStatus("error");
      setErrorMessage("Please select your current body type.");
      return;
    }

    const bmiClass = getBmiClass(bmi);
    const bodyTypeEstimate = getBodyTypeEstimate(bmiClass);

    const payload: BookSessionLeadPayload = {
      fullName: formState.fullName.trim(),
      address: formState.address.trim(),
      bodyTypeSelection: formState.bodyTypeSelection,
      age,
      heightCm,
      weightKg,
      bmi: Number(bmi.toFixed(1)),
      bmiClass,
      bodyTypeEstimate,
      email: formState.email.trim(),
      phone: formState.phone.trim(),
      fitnessGoal: formState.fitnessGoal.trim(),
      preferredSchedule: formState.preferredSchedule.trim(),
      healthInjuryNotes: formState.healthInjuryNotes.trim()
    };

    try {
      const response = await fetch("/api/leads/book-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error || "Failed to send lead email.");
      }

      setStatus("success");
      setFormState(INITIAL_FORM_STATE);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong. Please try again.";
      setErrorMessage(message);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="surface animate-fade-up p-10 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20 text-green-400">
          <CheckCircle className="h-8 w-8" />
        </div>
        <h3 className="text-2xl font-bold text-white">Booking Request Sent</h3>
        <p className="mx-auto mt-2 max-w-xl text-slate-300">
          Your intake form has been submitted. We will contact you soon to finalize your session schedule.
        </p>
        <div className="mt-6">
          <Button
            variant="outline"
            onClick={() => {
              setStatus("idle");
              setErrorMessage("");
            }}
          >
            Submit Another Booking
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="surface space-y-6 p-8 md:p-10">
      <h3 className="[font-family:var(--font-heading)] text-4xl uppercase text-white">Book Session Intake</h3>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-slate-400">
            Full Name
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={formState.fullName}
            onChange={handleChange}
            placeholder="John Doe"
            className="w-full rounded-xl border border-slate-700 bg-slate-950/90 px-5 py-4 text-white placeholder-slate-500 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/40"
          />
        </div>
        <div>
          <label htmlFor="address" className="mb-2 block text-sm font-medium text-slate-400">
            Address
          </label>
          <input
            id="address"
            name="address"
            type="text"
            required
            value={formState.address}
            onChange={handleChange}
            placeholder="City, Province"
            className="w-full rounded-xl border border-slate-700 bg-slate-950/90 px-5 py-4 text-white placeholder-slate-500 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/40"
          />
        </div>
      </div>

      <div>
        <label htmlFor="bodyTypeSelection" className="mb-2 block text-sm font-medium text-slate-400">
          Current Body Type (Self-Assessed)
        </label>
        <select
          id="bodyTypeSelection"
          name="bodyTypeSelection"
          required
          value={formState.bodyTypeSelection}
          onChange={handleChange}
          className="w-full rounded-xl border border-slate-700 bg-slate-950/90 px-5 py-4 text-white outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/40"
        >
          <option value="" disabled>
            Select body type
          </option>
          <option value="Ectomorph">Ectomorph</option>
          <option value="Mesomorph">Mesomorph</option>
          <option value="Endomorph">Endomorph</option>
        </select>
        <p className="mt-2 text-xs text-slate-400">
          Choose based on your current build (ectomorph, mesomorph, or endomorph).
        </p>
        <div className="mt-3 grid gap-2 rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-xs text-slate-300 md:grid-cols-3">
          <div>
            <p className="font-semibold text-brand-300">Ectomorph</p>
            <p>Lean frame, narrower shoulders and hips, finds it harder to gain weight and muscle.</p>
          </div>
          <div>
            <p className="font-semibold text-brand-300">Mesomorph</p>
            <p>Athletic build, naturally more muscular, gains muscle and loses fat relatively easily.</p>
          </div>
          <div>
            <p className="font-semibold text-brand-300">Endomorph</p>
            <p>Softer/wider build, tends to store fat more easily, usually benefits from higher activity and structure.</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div>
          <label htmlFor="age" className="mb-2 block text-sm font-medium text-slate-400">
            Age
          </label>
          <input
            id="age"
            name="age"
            type="number"
            required
            min={10}
            max={100}
            step={1}
            value={formState.age}
            onChange={handleChange}
            placeholder="25"
            className="w-full rounded-xl border border-slate-700 bg-slate-950/90 px-5 py-4 text-white placeholder-slate-500 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/40"
          />
        </div>

        <div>
          <label htmlFor="heightCm" className="mb-2 block text-sm font-medium text-slate-400">
            Height (cm)
          </label>
          <input
            id="heightCm"
            name="heightCm"
            type="number"
            required
            min={100}
            max={250}
            step={0.1}
            value={formState.heightCm}
            onChange={handleChange}
            placeholder="170"
            className="w-full rounded-xl border border-slate-700 bg-slate-950/90 px-5 py-4 text-white placeholder-slate-500 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/40"
          />
        </div>

        <div>
          <label htmlFor="weightKg" className="mb-2 block text-sm font-medium text-slate-400">
            Weight (kg)
          </label>
          <input
            id="weightKg"
            name="weightKg"
            type="number"
            required
            min={25}
            max={300}
            step={0.1}
            value={formState.weightKg}
            onChange={handleChange}
            placeholder="70"
            className="w-full rounded-xl border border-slate-700 bg-slate-950/90 px-5 py-4 text-white placeholder-slate-500 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/40"
          />
        </div>
      </div>

      <div className="rounded-2xl border border-brand-500/30 bg-brand-500/10 p-5">
        <h4 className="text-sm font-semibold uppercase tracking-wide text-brand-300">BMI and Body Type Estimate</h4>
        {bmiResult ? (
          <div className="mt-3 space-y-1 text-sm text-slate-200">
            <p>
              BMI: <span className="font-bold text-white">{bmiResult.value.toFixed(1)}</span>
            </p>
            <p>
              BMI Class: <span className="font-bold text-white">{bmiResult.bmiClass}</span>
            </p>
            <p>
              Body Type: <span className="font-bold text-white">{bmiResult.bodyTypeEstimate} (estimate)</span>
            </p>
            <p className="pt-1 text-xs text-slate-300">
              Somatotype shown is a BMI-based estimate and not a medical or complete body-composition assessment.
            </p>
          </div>
        ) : (
          <p className="mt-2 text-sm text-slate-300">Enter valid height and weight to calculate BMI and estimated body type.</p>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-400">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formState.email}
            onChange={handleChange}
            placeholder="john@example.com"
            className="w-full rounded-xl border border-slate-700 bg-slate-950/90 px-5 py-4 text-white placeholder-slate-500 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/40"
          />
        </div>

        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-medium text-slate-400">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={formState.phone}
            onChange={handleChange}
            placeholder="+63 998 000 0000"
            className="w-full rounded-xl border border-slate-700 bg-slate-950/90 px-5 py-4 text-white placeholder-slate-500 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/40"
          />
        </div>
      </div>

      <div>
        <label htmlFor="preferredSchedule" className="mb-2 block text-sm font-medium text-slate-400">
          Preferred Schedule
        </label>
        <input
          id="preferredSchedule"
          name="preferredSchedule"
          type="text"
          required
          value={formState.preferredSchedule}
          onChange={handleChange}
          placeholder="Weekdays 6pm to 8pm"
          className="w-full rounded-xl border border-slate-700 bg-slate-950/90 px-5 py-4 text-white placeholder-slate-500 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/40"
        />
      </div>

      <div>
        <label htmlFor="fitnessGoal" className="mb-2 block text-sm font-medium text-slate-400">
          Fitness Goal
        </label>
        <textarea
          id="fitnessGoal"
          name="fitnessGoal"
          rows={4}
          required
          value={formState.fitnessGoal}
          onChange={handleChange}
          placeholder="Fat loss, strength improvement, conditioning..."
          className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950/90 px-5 py-4 text-white placeholder-slate-500 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/40"
        />
      </div>

      <div>
        <label htmlFor="healthInjuryNotes" className="mb-2 block text-sm font-medium text-slate-400">
          Health or Injury Notes
        </label>
        <textarea
          id="healthInjuryNotes"
          name="healthInjuryNotes"
          rows={4}
          required
          value={formState.healthInjuryNotes}
          onChange={handleChange}
          placeholder="List any medical concerns or type 'None'"
          className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950/90 px-5 py-4 text-white placeholder-slate-500 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/40"
        />
      </div>

      <Button type="submit" fullWidth disabled={status === "submitting"} className={status === "submitting" ? "opacity-70" : ""}>
        {status === "submitting" ? (
          "Submitting..."
        ) : (
          <span className="inline-flex items-center">
            Submit Booking <Send className="ml-2 h-4 w-4" />
          </span>
        )}
      </Button>

      {status === "error" && (
        <div className="flex items-center gap-2 text-sm text-red-400">
          <AlertCircle className="h-4 w-4" />
          <span>{errorMessage || "Something went wrong. Please try again."}</span>
        </div>
      )}
    </form>
  );
}


