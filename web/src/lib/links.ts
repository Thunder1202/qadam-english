import type { StepId, Todo } from "./progress";
import type { LevelId } from "./level";
export const stepHref = (lv: LevelId, unit: number, step: StepId) => `/${lv}/${unit}/${step}`;
export function todoHref(t: Todo, lv: LevelId = "b1"): string {
  if (t.kind === "step") return stepHref(lv, t.unit, t.step);
  if (t.kind === "review") return `/${lv}/review/${t.n}`;
  if (t.kind === "checkpoint") return t.n === 1 ? `/${lv}/checkpoint` : `/${lv}/checkpoint/${t.n}`;
  return `/${lv}`;
}
