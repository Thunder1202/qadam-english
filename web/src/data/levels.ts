export interface Level { code: string; name: string; nameUz: string; status: "open" | "after-b1" | "soon" }

export const LEVELS: Level[] = [
  { code: "A1", name: "Beginner", nameUz: "Boshlangʻich", status: "soon" },
  { code: "A2", name: "Elementary", nameUz: "Elementar", status: "soon" },
  { code: "B1", name: "Intermediate", nameUz: "Oʻrta", status: "open" },
  { code: "B2", name: "Upper-intermediate", nameUz: "Oʻrtadan yuqori", status: "after-b1" },
  { code: "C1", name: "Advanced", nameUz: "Yuqori", status: "soon" },
  { code: "C2", name: "Proficient", nameUz: "Mukammal", status: "soon" },
  { code: "Pre-IELTS", name: "Pre-IELTS", nameUz: "IELTSga tayyorgarlik", status: "soon" },
  { code: "IELTS", name: "IELTS", nameUz: "IELTS", status: "soon" },
];
