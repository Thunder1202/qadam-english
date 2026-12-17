import type { NextConfig } from "next";

/* NEXT_DIST_DIR lets the live-mode test build sit beside the demo build (see playwright.live.config.ts). */
const nextConfig: NextConfig = { distDir: process.env.NEXT_DIST_DIR || ".next" };

export default nextConfig;
