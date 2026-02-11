"use client";

import { useState } from "react";
import { WindowManagerProvider } from "@/contexts/WindowManagerContext";
import type { CaseStudy } from "@/lib/case-studies";
import { Desktop } from "@/components/win95/Desktop";
import { React95Provider } from "./React95Provider";
import { Win95BootScreen } from "@/components/win95/Win95BootScreen";

interface DesktopWithWindowsProps {
  caseStudies: CaseStudy[];
}

export function DesktopWithWindows({ caseStudies }: DesktopWithWindowsProps) {
  const [isBooting, setIsBooting] = useState(true);

  if (isBooting) {
    return <Win95BootScreen onComplete={() => setIsBooting(false)} />;
  }

  return (
    <React95Provider>
      <WindowManagerProvider>
        <Desktop caseStudies={caseStudies} />
      </WindowManagerProvider>
    </React95Provider>
  );
}
