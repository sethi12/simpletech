"use client";

import { usePathname } from "next/navigation";
import ContinuousTerminalLayer from "./ContinuousTerminalLayer";

/**
 * Renders the continuous 3D terminal on all non-homepage routes.
 * (The homepage renders ContinuousTerminalLayer inside FilmExperience with hero handoff.)
 */
export default function GlobalTerminalOverlay() {
  const pathname = usePathname();

  if (pathname === "/") {
    return null;
  }

  return <ContinuousTerminalLayer visible sceneKey="inner" />;
}
