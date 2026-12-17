"use client";
import { Shell } from "@/components/Shell";
import { ReviewFlow } from "@/components/review/ReviewFlow";

export default function Page() { return <Shell><ReviewFlow kind="checkpoint" n={1} /></Shell>; }
