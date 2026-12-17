"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { RoadSketch } from "./RoadSketch";

const DrivingScene = dynamic(() => import("@/components/canvas/DrivingScene"), {
  ssr: false,
  loading: () => <RoadSketch />,
});

/** Waits for the page to finish loading before fetching three.js, so text and layout come first. */
export const HeroScene = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const start = () => setReady(true);
    if (document.readyState === "complete") {
      const timer = setTimeout(start, 120);
      return () => clearTimeout(timer);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  return ready ? <DrivingScene /> : <RoadSketch />;
};
