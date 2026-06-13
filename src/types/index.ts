/**
 * Shared domain types for Quercus.
 *
 * These intentionally mirror the data model planned for the future Supabase
 * integration (user profiles, journaling data, numerology, natal chart data),
 * so feature work can adopt them incrementally.
 */

export interface UserProfile {
  id: string;
  email: string;
  fullName: string | null;
  birthDate: string | null; // ISO date — used by numerology + natal chart
  birthTime: string | null; // HH:mm — required for accurate natal charts
  birthPlace: string | null;
  avatarUrl: string | null;
  createdAt: string;
}

export type Mood = "calm" | "grateful" | "reflective" | "anxious" | "joyful" | "tired";

export interface JournalEntry {
  id: string;
  userId: string;
  date: string; // ISO date
  title: string;
  body: string;
  mood: Mood | null;
  createdAt: string;
  updatedAt: string;
}

export interface NumerologyProfile {
  lifePathNumber: number;
  expressionNumber: number;
  soulUrgeNumber: number;
  personalityNumber: number;
  birthdayNumber: number;
}

export interface NatalPlacement {
  body: string; // e.g. "Sun", "Moon", "Rising"
  sign: string; // e.g. "Taurus"
  house: number;
  degree: number;
}

export interface NatalChart {
  sun: string;
  moon: string;
  rising: string;
  placements: NatalPlacement[];
}

export interface DailyGuidance {
  date: string;
  reflection: string;
  numerologyInsight: string;
  natalInsight: string;
}
