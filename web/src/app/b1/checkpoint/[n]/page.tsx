"use client";
import { use } from "react";
import { Shell } from "@/components/Shell";
import { ReviewFlow } from "@/components/review/ReviewFlow";
import { CHECKPOINT_AFTER } from "@/lib/progress";

export default function Page({ params }: { params: Promise<{ n: string }> }) {
  const n = Number(use(params).n);
  return <Shell>{Number.isInteger(n) && n >= 1 && n <= CHECKPOINT_AFTER.length ? <ReviewFlow kind="checkpoint" n={n} /> : <p>No such checkpoint.</p>}</Shell>;
}
