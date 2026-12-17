import type { StepId, Todo } from "./progress";
export const stepHref = (unit: number, step: StepId) => `/b1/${unit}/${step}`;
export function todoHref(t: Todo): string {
  if (t.kind === "step") return t.step === "grammar" ? `/b1/${t.unit}/grammar` : stepHref(t.unit, t.step);
  if (t.kind === "review") return `/b1/review/${t.n}`;
  return "/b1/checkpoint";
}
