"use client";
import { use } from "react";
import { Shell } from "@/components/Shell";
import { ReviewFlow } from "@/components/review/ReviewFlow";
import { REVIEW_AFTER } from "@/lib/progress";

export default function Page({ params }: { params: Promise<{ n: string }> }) {
  const n = Number(use(params).n);
  return <Shell>{Number.isInteger(n) && n >= 1 && n <= REVIEW_AFTER.length ? <ReviewFlow kind="review" n={n} /> : <p>No such review test.</p>}</Shell>;
}
