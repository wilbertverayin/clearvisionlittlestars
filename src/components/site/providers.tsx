"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { ReactLenis } from "lenis/react";
import type { ClinicId } from "@/content/clinic";

type ClinicState = { clinic: ClinicId; setClinic: (id: ClinicId) => void };

const ClinicContext = createContext<ClinicState | null>(null);

export function useClinic() {
  const value = useContext(ClinicContext);
  if (!value) throw new Error("useClinic must be used inside Providers");
  return value;
}

export function Providers({ children }: { children: ReactNode }) {
  const [clinic, setClinic] = useState<ClinicId>("eye");
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ anchors: { offset: -24 }, lerp: 0.12 }} />
      <ClinicContext.Provider value={{ clinic, setClinic }}>{children}</ClinicContext.Provider>
    </MotionConfig>
  );
}
