export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  image: string;
}

export interface ServicePackage {
  title: string;
  price: string;
  features: string[];
  isPopular?: boolean;
}

export type BmiClass = "Underweight" | "Normal" | "Overweight" | "Obesity";

export type BodyTypeEstimate = "Ectomorph" | "Mesomorph" | "Endomorph";

export interface BookingFormState {
  fullName: string;
  address: string;
  bodyTypeSelection: BodyTypeEstimate | "";
  age: string;
  heightCm: string;
  weightKg: string;
  email: string;
  phone: string;
  fitnessGoal: string;
  preferredSchedule: string;
  healthInjuryNotes: string;
}

export interface BookSessionLeadPayload {
  fullName: string;
  address: string;
  bodyTypeSelection: BodyTypeEstimate;
  age: number;
  heightCm: number;
  weightKg: number;
  bmi: number;
  bmiClass: BmiClass;
  bodyTypeEstimate: BodyTypeEstimate;
  email: string;
  phone: string;
  fitnessGoal: string;
  preferredSchedule: string;
  healthInjuryNotes: string;
}
