"use client";
import { use } from "react";
import { Shell } from "@/components/Shell";
import { ReviewFlow } from "@/components/review/ReviewFlow";

export default function Page({ params }: { params: Promise<{ n: string }> }) {
  const n = Number(use(params).n);
  return <Shell>{n === 1 || n === 2 ? <ReviewFlow kind="checkpoint" n={n} /> : <p>No such checkpoint.</p>}</Shell>;
}
