export type BmiCategory = {
  id: "under" | "healthy" | "over" | "obesity";
  label: string;
  range: string;
  explanation: string;
  nextStep: string;
};

const categories: Record<BmiCategory["id"], BmiCategory> = {
  under: {
    id: "under",
    label: "Underweight",
    range: "Below 18.5",
    explanation:
      "Your weight is low for your height on the standard adult scale.",
    nextStep:
      "If you did not expect this, or your weight has dropped recently, speak to your GP before you start a new programme.",
  },
  healthy: {
    id: "healthy",
    label: "Healthy weight range",
    range: "18.5 to 24.9",
    explanation:
      "Your weight sits in the healthy range for your height on the standard adult scale.",
    nextStep:
      "From here the useful questions are strength, fitness and body composition, which BMI cannot answer.",
  },
  over: {
    id: "over",
    label: "Overweight",
    range: "25 to 29.9",
    explanation:
      "Your weight is above the healthy range for your height. Muscular people often land here too.",
    nextStep:
      "A waist measurement and a look at your training and food habits will tell you more than this number.",
  },
  obesity: {
    id: "obesity",
    label: "Obesity range",
    range: "30 or above",
    explanation:
      "Your weight is well above the healthy range for your height on the standard adult scale.",
    nextStep:
      "Small, steady changes count. Check with your GP first if you have a health condition or have been inactive for a while.",
  },
};

/** BMI to one decimal place. The category uses the same rounded figure. */
export function calculateBmi(weightKg: number, heightM: number): number {
  return Math.round((weightKg / (heightM * heightM)) * 10) / 10;
}

export function categoriseBmi(bmi: number): BmiCategory {
  if (bmi < 18.5) return categories.under;
  if (bmi < 25) return categories.healthy;
  if (bmi < 30) return categories.over;
  return categories.obesity;
}

export const LIMITS = {
  heightCm: { min: 120, max: 230 },
  weightKg: { min: 30, max: 300 },
};

const CM_PER_INCH = 2.54;
const KG_PER_LB = 0.45359237;
const LB_PER_STONE = 14;

export const feetInchesToCm = (feet: number, inches: number) =>
  (feet * 12 + inches) * CM_PER_INCH;

export const stonePoundsToKg = (stone: number, pounds: number) =>
  (stone * LB_PER_STONE + pounds) * KG_PER_LB;

export function cmToFeetInches(cm: number) {
  const total = Math.round((cm / CM_PER_INCH) * 2) / 2;
  return { feet: Math.floor(total / 12), inches: total % 12 };
}

export function kgToStonePounds(kg: number) {
  const total = Math.round(kg / KG_PER_LB);
  return {
    stone: Math.floor(total / LB_PER_STONE),
    pounds: total % LB_PER_STONE,
  };
}
