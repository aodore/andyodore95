"use client";

import { useWindowManager } from "@/contexts/WindowManagerContext";

export function MyComputerWindow() {
  const { openWindow } = useWindowManager();

  const items = [
    { label: "3½ Floppy (A:)", icon: "💾" },
    { label: "Local Disk (C:)", icon: "💿" },
    { label: "CD-ROM (D:)", icon: "📀" },
    { label: "Control Panel", icon: "⚙️" },
    { label: "Printers", icon: "🖨️" },
  ];

  return (
    <div style={{ height: "100%", padding: 8 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {items.map((item) => (
          <button
            key={item.label}
            type="button"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              padding: 8,
              background: "transparent",
              border: "none",
              cursor: "pointer",
            }}
            className="hover:bg-[#000080] hover:text-white"
            onDoubleClick={() => {
              if (item.label.includes("(C:)")) {
                openWindow({ type: "portfolio", title: "Portfolio" });
              }
            }}
          >
            <span style={{ fontSize: 32 }}>{item.icon}</span>
            <span style={{ fontSize: 11, textAlign: "center" }}>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
