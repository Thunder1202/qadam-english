import { DEMO } from "@/lib/config";

/** The demo build only: a strip saying nothing is sent. The live site shows nothing here. */
export function DemoBanner() {
  if (!DEMO) return null;
  return (
    <div className="mock" role="note">
      <span className="msg">Demo: sample content, nothing is sent</span>
    </div>
  );
}
