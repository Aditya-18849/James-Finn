/** Page order, used by the header, the side bar and active states. */
export const pageSections = [
  { id: "home", label: "Home" },
  { id: "transformations", label: "Transformations" },
  { id: "bmi", label: "BMI calculator" },
  { id: "quiz", label: "Fitness quiz" },
  { id: "contact", label: "Consultation" },
  { id: "coaching", label: "Coaching" },
  { id: "about", label: "About" },
] as const;

export const sectionIds = pageSections.map((s) => s.id);
