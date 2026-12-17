/** "live" (set on the real website): sign-in is checked by the server and progress is saved online.
    Anything else: the demo, where everything stays in this browser (used for local work and tests). */
export const LIVE = process.env.NEXT_PUBLIC_MODE === "live";
export const DEMO = !LIVE;
