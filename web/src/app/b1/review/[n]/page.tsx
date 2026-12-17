"use client";
import { use } from "react";
import { Shell } from "@/components/Shell";
import { ReviewFlow } from "@/components/review/ReviewFlow";

export default function Page({ params }: { params: Promise<{ n: string }> }) {
  const n = Number(use(params).n);
  return <Shell>{[1, 2, 3, 4].includes(n) ? <ReviewFlow kind="review" n={n} /> : <p>No such review test.</p>}</Shell>;
}
