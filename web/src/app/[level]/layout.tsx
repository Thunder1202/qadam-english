import { notFound } from "next/navigation";
import { isLevelId } from "@/lib/level";

/** Only real levels have pages: /b1/… and /b2/…. Anything else (say /c1) is a 404. */
export default async function LevelLayout({ children, params }: { children: React.ReactNode; params: Promise<{ level: string }> }) {
  const { level } = await params;
  if (!isLevelId(level)) notFound();
  return children;
}
