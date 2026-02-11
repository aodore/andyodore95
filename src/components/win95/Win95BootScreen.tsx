"use client";

import { useEffect } from "react";
import Image from "next/image";

interface Win95BootScreenProps {
  onComplete: () => void;
}

export function Win95BootScreen({ onComplete }: Win95BootScreenProps) {
  useEffect(() => {
    // Show boot screen for 4 seconds, then transition
    const timer = setTimeout(() => {
      onComplete();
    }, 4000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#000",
        zIndex: 99999,
      }}
    >
      <Image
        src="/images/win95-boot.png"
        alt="Windows 95 Starting"
        fill
        style={{ objectFit: "cover" }}
        priority
      />
    </div>
  );
}
