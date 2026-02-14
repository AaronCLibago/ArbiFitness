import { NextResponse } from "next/server";
import { Resend } from "resend";
import { BmiClass, BodyTypeEstimate, BookSessionLeadPayload } from "@/types";

const RECIPIENT_EMAIL = "aaroncarllibago@gmail.com";
const DEFAULT_FROM_EMAIL = "onboarding@resend.dev";

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function calculateBmi(heightCm: number, weightKg: number): number {
  const heightM = heightCm / 100;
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

function isBodyTypeEstimate(value: unknown): value is BodyTypeEstimate {
  return value === "Ectomorph" || value === "Mesomorph" || value === "Endomorph";
}

function validateAndNormalizePayload(input: unknown): BookSessionLeadPayload | null {
  if (!input || typeof input !== "object") return null;
  const data = input as Record<string, unknown>;

  if (
    !isNonEmptyString(data.fullName) ||
    !isNonEmptyString(data.address) ||
    !isNonEmptyString(data.email) ||
    !isNonEmptyString(data.phone) ||
    !isNonEmptyString(data.fitnessGoal) ||
    !isNonEmptyString(data.preferredSchedule) ||
    !isNonEmptyString(data.healthInjuryNotes) ||
    !isBodyTypeEstimate(data.bodyTypeSelection)
  ) {
    return null;
  }

  const age = Number(data.age);
  const heightCm = Number(data.heightCm);
  const weightKg = Number(data.weightKg);

  if (
    !Number.isInteger(age) ||
    age < 10 ||
    age > 100 ||
    !Number.isFinite(heightCm) ||
    heightCm < 100 ||
    heightCm > 250 ||
    !Number.isFinite(weightKg) ||
    weightKg < 25 ||
    weightKg > 300
  ) {
    return null;
  }

  const bmi = calculateBmi(heightCm, weightKg);
  if (!Number.isFinite(bmi)) return null;

  const bmiClass = getBmiClass(bmi);
  const bodyTypeEstimate = getBodyTypeEstimate(bmiClass);

  return {
    fullName: data.fullName.trim(),
    address: data.address.trim(),
    bodyTypeSelection: data.bodyTypeSelection,
    age,
    heightCm,
    weightKg,
    bmi: Number(bmi.toFixed(1)),
    bmiClass,
    bodyTypeEstimate,
    email: data.email.trim(),
    phone: data.phone.trim(),
    fitnessGoal: data.fitnessGoal.trim(),
    preferredSchedule: data.preferredSchedule.trim(),
    healthInjuryNotes: data.healthInjuryNotes.trim()
  };
}

function renderHtmlEmail(lead: BookSessionLeadPayload, submittedAt: string): string {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; line-height: 1.5;">
      <h2 style="margin-bottom: 12px;">New Book Session Lead</h2>
      <p style="margin: 0 0 18px;"><strong>Submitted:</strong> ${submittedAt}</p>
      <table style="width: 100%; border-collapse: collapse;">
        <tbody>
          <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Full Name</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${lead.fullName}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Address</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${lead.address}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Age</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${lead.age}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Selected Body Type</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${lead.bodyTypeSelection}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Height</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${lead.heightCm} cm</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Weight</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${lead.weightKg} kg</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>BMI</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${lead.bmi}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>BMI Class</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${lead.bmiClass}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Body Type Estimate</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${lead.bodyTypeEstimate}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Email</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${lead.email}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Phone</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${lead.phone}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Preferred Schedule</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${lead.preferredSchedule}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Fitness Goal</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${lead.fitnessGoal}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Health/Injury Notes</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${lead.healthInjuryNotes}</td></tr>
        </tbody>
      </table>
      <p style="margin-top: 16px; font-size: 12px; color: #666;">
        Somatotype shown is a BMI-based estimate and not a medical or complete body-composition assessment.
      </p>
    </div>
  `;
}

function renderTextEmail(lead: BookSessionLeadPayload, submittedAt: string): string {
  return [
    "New Book Session Lead",
    `Submitted: ${submittedAt}`,
    "",
    `Full Name: ${lead.fullName}`,
    `Address: ${lead.address}`,
    `Age: ${lead.age}`,
    `Selected Body Type: ${lead.bodyTypeSelection}`,
    `Height: ${lead.heightCm} cm`,
    `Weight: ${lead.weightKg} kg`,
    `BMI: ${lead.bmi}`,
    `BMI Class: ${lead.bmiClass}`,
    `Body Type Estimate: ${lead.bodyTypeEstimate}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone}`,
    `Preferred Schedule: ${lead.preferredSchedule}`,
    `Fitness Goal: ${lead.fitnessGoal}`,
    `Health/Injury Notes: ${lead.healthInjuryNotes}`,
    "",
    "Somatotype shown is a BMI-based estimate and not a medical or complete body-composition assessment."
  ].join("\n");
}

export async function POST(request: Request) {
  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    return NextResponse.json({ ok: false, error: "Failed to send lead email" }, { status: 500 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid form data" }, { status: 400 });
  }

  const lead = validateAndNormalizePayload(body);
  if (!lead) {
    return NextResponse.json({ ok: false, error: "Invalid form data" }, { status: 400 });
  }

  const submittedAt = new Date().toISOString();
  const resend = new Resend(resendApiKey);

  try {
    await resend.emails.send({
      from: process.env.LEADS_FROM_EMAIL || DEFAULT_FROM_EMAIL,
      to: RECIPIENT_EMAIL,
      subject: `New Book Session Lead - ${lead.fullName}`,
      text: renderTextEmail(lead, submittedAt),
      html: renderHtmlEmail(lead, submittedAt),
      replyTo: lead.email
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ ok: false, error: "Failed to send lead email" }, { status: 500 });
  }
}
