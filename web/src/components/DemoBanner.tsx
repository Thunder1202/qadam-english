import { DEMO } from "@/lib/config";
import { ThemeToggle } from "./ThemeToggle";

export function DemoBanner() {
  if (!DEMO) return null;
  return (
    <div className="mock" role="note">
      <span className="msg">Demo: sample content, nothing is sent</span>
      <span style={{ flex: 1 }} />
      <ThemeToggle />
    </div>
  );
}
