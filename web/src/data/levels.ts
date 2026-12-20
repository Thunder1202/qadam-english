export interface Level { code: string; name: string; nameUz: string; status: "course" | "soon" } // "course": built into the site (A1–C1); the menu works out locks from the student's starting level

export const LEVELS: Level[] = [
  { code: "A1", name: "Beginner", nameUz: "Boshlangʻich", status: "course" },
  { code: "A2", name: "Elementary", nameUz: "Elementar", status: "course" },
  { code: "B1", name: "Intermediate", nameUz: "Oʻrta", status: "course" },
  { code: "B2", name: "Upper-intermediate", nameUz: "Oʻrtadan yuqori", status: "course" },
  { code: "C1", name: "Advanced", nameUz: "Yuqori", status: "course" },
  { code: "C2", name: "Proficient", nameUz: "Mukammal", status: "soon" },
  { code: "Pre-IELTS", name: "Pre-IELTS", nameUz: "IELTSga tayyorgarlik", status: "soon" },
  { code: "IELTS", name: "IELTS", nameUz: "IELTS", status: "soon" },
];
