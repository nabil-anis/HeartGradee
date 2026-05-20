
export enum SmokingStatus {
  NON_SMOKER = 'non-smoker',
  EX_SMOKER = 'ex-smoker',
  LIGHT = 'light (1-9/day)',
  MODERATE = 'moderate (10-19/day)',
  HEAVY = 'heavy (20+/day)'
}

export enum Ethnicity {
  WHITE = 'White',
  INDIAN = 'Indian',
  PAKISTANI = 'Pakistani',
  BANGLADESHI = 'Bangladeshi',
  OTHER_ASIAN = 'Other Asian',
  CARIBBEAN = 'Black Caribbean',
  AFRICAN = 'Black African',
  CHINESE = 'Chinese',
  OTHER = 'Other'
}

export enum AlcoholUsage {
  NONE = 'None',
  MODERATE = 'Moderate',
  HEAVY = 'Heavy'
}

export enum StressLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export enum SleepQuality {
  GOOD = 'Good',
  POOR = 'Poor'
}

export interface QRISK3Data {
  age: number | null;
  sex: 'male' | 'female';
  ethnicity: Ethnicity;
  smoking: SmokingStatus;
  diabetes: 'none' | 'type1' | 'type2';
  prediabetes: boolean;
  familyHistory: boolean;
  ckd: number; // CKD stage 3, 4 or 5
  af: boolean; // Atrial Fibrillation
  bpTreatment: boolean;
  ra: boolean; // Rheumatoid Arthritis
  cholesterolRatio: number | null; // Total / HDL
  ldlCholesterol: number | null; // LDL Cholesterol in mmol/L
  systolicBP: number | null;
  diastolicBP: number | null;
  stdBP: number | null; // Standard deviation of systolic BP
  bmi: number | null;
  height: number | null;
  weight: number | null;
  postcode: string;
  townsend: number; // Townsend Deprivation Score (-6 to 11)
  hiv: boolean;
  sle: boolean; // Systemic Lupus Erythematosus
  antipsychotics: boolean; // Atypical antipsychotics
  migraine: boolean;
  erectileDysfunction: boolean; // For men
  menopause: boolean; // For women
  steroids: boolean; // Regular steroid use
  alcoholUsage: AlcoholUsage;
  diet: {
    highTransfat: boolean;
    highSaturatedFats: boolean;
    highSugar: boolean;
    highSodium: boolean;
  };
  stressLevel: StressLevel;
  sleepQuality: SleepQuality;
  sedentaryLifestyle: boolean;
  depression: boolean;
}

export interface RiskResult {
  score: number;
  heartAge: number;
  interpretation: string;
  recommendations: string[];
  factors: { name: string; impact: number; color: string }[];
}
