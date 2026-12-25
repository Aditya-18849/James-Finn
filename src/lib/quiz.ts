import {
  challenges,
  coachingTypes,
  experienceLevels,
  goals,
  trainingDays,
  type Challenge,
  type CoachingType,
  type Experience,
  type Goal,
  type TrainingDays,
} from "@/config/site";

export type QuizAnswers = {
  goal?: Goal;
  experience?: Experience;
  format?: CoachingType;
  days?: TrainingDays;
  challenge?: Challenge;
};

export type QuizKey = keyof QuizAnswers;

export const quizSteps: {
  key: QuizKey;
  question: string;
  options: readonly string[];
}[] = [
  { key: "goal", question: "What is your primary fitness goal?", options: goals },
  {
    key: "experience",
    question: "Where are you currently in your fitness journey?",
    options: experienceLevels,
  },
  {
    key: "format",
    question: "How would you prefer to train?",
    options: coachingTypes,
  },
  {
    key: "days",
    question: "How many days can you realistically train each week?",
    options: trainingDays,
  },
  {
    key: "challenge",
    question: "What is currently holding you back?",
    options: challenges,
  },
];

export type QuizResult = {
  goal: Goal;
  format: string;
  formatReason: string;
  frequency: string;
  frequencyReason: string;
  focus: string;
  focusReason: string;
  message: string;
};

const goalEmphasis: Record<Goal, string> = {
  "Build muscle": "progressive resistance work and enough food to grow on",
  "Lose body fat": "strength training alongside a food plan you can keep to",
  "Increase strength": "the big lifts, practised often and loaded in small steps",
  "Improve overall fitness": "a balance of strength work and conditioning",
  "Improve athletic performance":
    "strength, power and conditioning built around your sport",
};

const focusFor: Record<Challenge, { focus: string; reason: string }> = {
  "Lack of structure": {
    focus: "A written plan",
    reason: "Know what you are doing, and why, before you walk into the gym.",
  },
  Nutrition: {
    focus: "Everyday eating habits",
    reason: "Build meals around your goal without cutting out the food you like.",
  },
  Consistency: {
    focus: "A week you can repeat",
    reason: "Plan sessions around your real life, so a busy week does not end the run.",
  },
  "Lack of accountability": {
    focus: "Regular check-ins",
    reason: "Have someone look at your week with you and adjust the plan.",
  },
  "Not seeing progress": {
    focus: "Tracking and progression",
    reason: "Log your lifts and habits, then change one thing at a time.",
  },
};

const formatReasons: Record<CoachingType, string> = {
  "Online coaching":
    "You train on your own schedule, with the plan and check-ins handled remotely.",
  "One-to-one personal training":
    "You get hands-on help with technique at PureGym Hull Clough Road.",
  "A combination of both":
    "Gym sessions sharpen your technique, and online support covers the rest of the week.",
};

function frequencyFor(experience: Experience, days: TrainingDays) {
  const isNew =
    experience === "Complete beginner" || experience === "Less than 1 year";
  if (days === "5+ days" && isNew) {
    return {
      frequency: "Start with 3 or 4 days",
      reason: "Leave room to recover while the habit settles, then add a day.",
    };
  }
  if (days === "4 days" && experience === "Complete beginner") {
    return {
      frequency: "Start with 3 days",
      reason: "Three good sessions come first. The fourth day can follow.",
    };
  }
  if (days === "2 days") {
    return {
      frequency: "2 full-body days",
      reason: "Two well-planned sessions cover every major lift.",
    };
  }
  return {
    frequency: days === "5+ days" ? "5 days" : days,
    reason: "This matches the time you have and the training you have behind you.",
  };
}

export function isComplete(a: QuizAnswers): a is Required<QuizAnswers> {
  return quizSteps.every((s) => Boolean(a[s.key]));
}

export function buildResult(a: Required<QuizAnswers>): QuizResult {
  const { frequency, reason } = frequencyFor(a.experience, a.days);
  const { focus, reason: focusReason } = focusFor[a.challenge];
  const opener =
    a.experience === "Complete beginner"
      ? "Everyone starts with an empty bar."
      : a.experience === "3+ years"
        ? "You have put the years in. Now make them count."
        : "You already have a base. Build on it.";
  return {
    goal: a.goal,
    format: a.format,
    formatReason: formatReasons[a.format],
    frequency,
    frequencyReason: reason,
    focus,
    focusReason,
    message: `${opener} Your direction is ${goalEmphasis[a.goal]}.`,
  };
}

/** Plain-text version for the enquiry form. */
export function summariseQuiz(a: Required<QuizAnswers>): string {
  return `From the quiz: I can train ${a.days} a week. My biggest challenge is ${a.challenge.toLowerCase()}.`;
}
