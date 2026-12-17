import { DEMO } from "@/lib/config";
import { ThemeToggle } from "./ThemeToggle";

export function DemoBanner() {
  return (
    <div className="mock" role="note">
      {DEMO && <span className="msg">Demo: sample content, nothing is sent</span>}
      <span style={{ flex: 1 }} />
      <ThemeToggle />
    </div>
  );
}
